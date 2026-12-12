import { createHash } from "node:crypto";
import { DESTINATIONS } from "@/lib/catalog/destinations";
import type { Plan } from "@/lib/catalog/types";
import { retailPriceCents } from "@/lib/pricing";
import { parseLpa, type EsimProfile, type EsimProvider } from "./types";

/** [GB, days, wholesale multiplier vs. the 1 GB base price] */
const TIERS: Array<[number, number, number]> = [
  [1, 7, 1],
  [3, 15, 2.2],
  [5, 30, 3.2],
  [10, 30, 5.2],
  [20, 30, 8.4],
];

const UNITS_PER_USD = 10_000;

function mockPlans(): Plan[] {
  return DESTINATIONS.flatMap((d) =>
    TIERS.map(([gb, days, mult]) => {
      const providerPrice = Math.round(d.mockBaseUsd * mult * UNITS_PER_USD);
      return {
        id: `mock_${d.code.toLowerCase()}_${gb}gb_${days}d`,
        destinationSlug: d.slug,
        dataGB: gb,
        validityDays: days,
        priceCents: retailPriceCents(providerPrice),
        providerPrice,
        networks: d.mockNetworks ?? [],
        networkType: "4G / 5G",
        hotspot: true,
      } satisfies Plan;
    }),
  );
}

function hash(input: string): string {
  return createHash("sha256").update(input).digest("hex").toUpperCase();
}

/** Deterministic demo profile: stateless, so it works across serverless instances. */
function mockProfile(orderNo: string): EsimProfile {
  const h = hash(orderNo);
  const matching = `DEMO-${h.slice(0, 4)}-${h.slice(4, 8)}-${h.slice(8, 12)}`;
  const lpa = `LPA:1$demo.smdp.onesim.vip$${matching}`;
  return {
    ...parseLpa(lpa),
    iccid: `8900000000${h.slice(12, 22).replace(/\D/g, "7").padEnd(10, "0")}`,
    qrCodeUrl: null,
  };
}

export const mockProvider: EsimProvider = {
  name: "mock",
  live: false,
  async listPlans() {
    return mockPlans();
  },
  async createOrder({ transactionId }) {
    return { orderNo: `MOCK-${hash(transactionId).slice(0, 12)}` };
  },
  async getProfile(orderNo) {
    return mockProfile(orderNo);
  },
};
