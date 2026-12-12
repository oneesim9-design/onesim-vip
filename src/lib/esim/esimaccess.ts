import "server-only";
import { createHmac, randomUUID } from "node:crypto";
import { DESTINATIONS } from "@/lib/catalog/destinations";
import type { Plan } from "@/lib/catalog/types";
import { retailPriceCents } from "@/lib/pricing";
import { parseLpa, type EsimProfile, type EsimProvider } from "./types";

/**
 * eSIM Access wholesale REST API client.
 * Docs: https://docs.esimaccess.com
 * Auth: HMAC-SHA256 KEY_PAIR (RT-AccessCode + RT-Timestamp + RT-RequestID + RT-Signature).
 * Prices are in 1/10 000 USD, volumes in bytes.
 */

const DEFAULT_BASE = "https://api.esimaccess.com/api/v1/open";
const BYTES_PER_GB = 1024 ** 3;
const MAX_PLANS_PER_DESTINATION = 8;

interface ApiEnvelope<T> {
  success: boolean | string;
  errorCode?: string | null;
  errorMsg?: string | null;
  obj?: T;
}

interface RawPackage {
  packageCode: string;
  name: string;
  /** 1/10 000 USD */
  price: number;
  /** bytes */
  volume: number;
  duration: number;
  durationUnit: string;
  /** "FR" for a country, "EU-42" / "GL-120" for regional bundles */
  location: string;
  /** 1 = total data allowance, 2–4 = daily-capped variants */
  dataType?: number;
  locationNetworkList?: Array<{
    locationName?: string;
    operatorList?: Array<{ operatorName: string; networkType?: string }>;
  }>;
}

interface RawEsim {
  iccid?: string;
  /** Activation code, i.e. the full LPA string */
  ac?: string;
  qrCodeUrl?: string;
}

class EsimAccessError extends Error {
  constructor(
    message: string,
    readonly code?: string | null,
  ) {
    super(message);
    this.name = "EsimAccessError";
  }
}

function signedHeaders(accessCode: string, secretKey: string, body: string): Record<string, string> {
  const timestamp = Date.now().toString();
  const requestId = randomUUID().replace(/-/g, "");
  const signature = createHmac("sha256", secretKey)
    .update(`${timestamp}${requestId}${accessCode}${body}`)
    .digest("hex")
    .toLowerCase();

  return {
    "Content-Type": "application/json",
    "RT-AccessCode": accessCode,
    "RT-Timestamp": timestamp,
    "RT-RequestID": requestId,
    "RT-Signature": signature,
  };
}

async function call<T>(
  path: string,
  body: Record<string, unknown>,
  timeoutMs = 20_000,
): Promise<T> {
  const accessCode = process.env.ESIMACCESS_ACCESS_CODE;
  const secretKey = process.env.ESIMACCESS_SECRET_KEY;
  if (!accessCode || !secretKey) {
    throw new EsimAccessError("ESIMACCESS_ACCESS_CODE and ESIMACCESS_SECRET_KEY are required");
  }

  const base = (process.env.ESIMACCESS_API_BASE || DEFAULT_BASE).replace(/\/$/, "");
  const payload = JSON.stringify(body);
  let res: Response;
  try {
    res = await fetch(`${base}${path}`, {
      method: "POST",
      headers: signedHeaders(accessCode, secretKey, payload),
      body: payload,
      cache: "no-store",
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch (error) {
    const reason = error instanceof Error ? error.name : "network";
    throw new EsimAccessError(
      reason === "TimeoutError" || reason === "AbortError"
        ? `eSIM Access timed out on ${path}`
        : `eSIM Access network error on ${path}`,
    );
  }
  if (!res.ok) throw new EsimAccessError(`eSIM Access HTTP ${res.status} on ${path}`);

  const json = (await res.json()) as ApiEnvelope<T>;
  const ok = json.success === true || json.success === "true";
  if (!ok || json.obj === undefined) {
    throw new EsimAccessError(json.errorMsg || `eSIM Access error on ${path}`, json.errorCode);
  }
  return json.obj;
}

/** Map a provider location to one of our curated destination slugs. */
function slugForLocation(location: string): string | null {
  const loc = location.toUpperCase();
  if (/^[A-Z]{2}$/.test(loc)) return DESTINATIONS.find((d) => d.kind === "country" && d.code === loc)?.slug ?? null;
  if (loc.startsWith("EU")) return "europe";
  if (loc.startsWith("GL")) return "global";
  return null;
}

function toPlan(pkg: RawPackage): Plan | null {
  if (pkg.dataType !== undefined && pkg.dataType !== 1) return null; // skip daily-capped plans
  if (pkg.durationUnit && pkg.durationUnit.toUpperCase() !== "DAY") return null;
  const slug = slugForLocation(pkg.location);
  if (!slug) return null;
  const dataGB = Math.round((pkg.volume / BYTES_PER_GB) * 10) / 10;
  if (!(dataGB >= 0.5) || !(pkg.duration > 0)) return null;

  const operators = new Map<string, string>();
  for (const loc of pkg.locationNetworkList ?? []) {
    for (const op of loc.operatorList ?? []) operators.set(op.operatorName, op.networkType ?? "");
  }
  const types = [...operators.values()].filter(Boolean);

  return {
    id: pkg.packageCode,
    destinationSlug: slug,
    dataGB,
    validityDays: pkg.duration,
    priceCents: retailPriceCents(pkg.price),
    providerPrice: pkg.price,
    networks: [...operators.keys()].slice(0, 4),
    networkType: types[0] || "4G / 5G",
    hotspot: true,
  };
}

export const esimAccessProvider: EsimProvider = {
  name: "esimaccess",
  live: true,

  async listPlans() {
    // Full catalogue is large (~3k packages); allow a longer window than order calls.
    const obj = await call<{ packageList: RawPackage[] }>(
      "/package/list",
      {
        locationCode: "",
        type: "",
        slug: "",
        packageCode: "",
        iccid: "",
      },
      60_000,
    );

    // Cheapest plan per destination × (data, validity), then cap the list per destination.
    const best = new Map<string, Plan>();
    for (const pkg of obj.packageList ?? []) {
      const plan = toPlan(pkg);
      if (!plan) continue;
      const key = `${plan.destinationSlug}|${plan.dataGB}|${plan.validityDays}`;
      const current = best.get(key);
      if (!current || plan.providerPrice < current.providerPrice) best.set(key, plan);
    }
    const perDestination = new Map<string, Plan[]>();
    for (const plan of best.values()) {
      const list = perDestination.get(plan.destinationSlug) ?? [];
      list.push(plan);
      perDestination.set(plan.destinationSlug, list);
    }
    return [...perDestination.values()].flatMap((list) =>
      list
        .sort((a, b) => a.priceCents - b.priceCents || a.validityDays - b.validityDays)
        .slice(0, MAX_PLANS_PER_DESTINATION),
    );
  },

  async createOrder({ transactionId, plan }) {
    const obj = await call<{ orderNo: string }>("/esim/order", {
      transactionId,
      amount: plan.providerPrice,
      packageInfoList: [{ packageCode: plan.id, count: 1, price: plan.providerPrice }],
    });
    return { orderNo: obj.orderNo };
  },

  async getProfile(orderNo) {
    const obj = await call<{ esimList?: RawEsim[] }>("/esim/query", {
      orderNo,
      iccid: "",
      pager: { pageNum: 1, pageSize: 10 },
    });
    const esim = obj.esimList?.[0];
    // Profiles are allocated asynchronously; no `ac` yet means "still processing".
    if (!esim?.ac) return null;
    return {
      ...parseLpa(esim.ac),
      iccid: esim.iccid ?? null,
      qrCodeUrl: esim.qrCodeUrl ?? null,
    } satisfies EsimProfile;
  },
};
