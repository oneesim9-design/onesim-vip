/**
 * One-shot probe: loads .env.local and hits eSIM Access /package/list + /balance/query.
 * Usage: node scripts/probe-esimaccess.mjs
 */
import { createHmac, randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

function loadEnv(path) {
  const env = {};
  for (const line of readFileSync(path, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)$/);
    if (m) env[m[1]] = m[2].trim();
  }
  return env;
}

const env = loadEnv(resolve(process.cwd(), ".env.local"));
const accessCode = env.ESIMACCESS_ACCESS_CODE;
const secretKey = env.ESIMACCESS_SECRET_KEY;
const base = (env.ESIMACCESS_API_BASE || "https://api.esimaccess.com/api/v1/open").replace(/\/$/, "");

if (!accessCode || !secretKey) {
  console.error("Missing ESIMACCESS_ACCESS_CODE / ESIMACCESS_SECRET_KEY in .env.local");
  process.exit(1);
}

async function call(path, body) {
  const payload = JSON.stringify(body);
  const timestamp = Date.now().toString();
  const requestId = randomUUID().replace(/-/g, "");
  const signature = createHmac("sha256", secretKey)
    .update(`${timestamp}${requestId}${accessCode}${payload}`)
    .digest("hex")
    .toLowerCase();

  const res = await fetch(`${base}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "RT-AccessCode": accessCode,
      "RT-Timestamp": timestamp,
      "RT-RequestID": requestId,
      "RT-Signature": signature,
    },
    body: payload,
  });
  const text = await res.text();
  let json;
  try {
    json = JSON.parse(text);
  } catch {
    json = { raw: text };
  }
  return { status: res.status, json };
}

const balance = await call("/balance/query", {});
console.log("balance", balance.status, JSON.stringify(balance.json).slice(0, 400));

const packs = await call("/package/list", {
  locationCode: "",
  type: "",
  slug: "",
  packageCode: "",
  iccid: "",
});
const list = packs.json?.obj?.packageList;
console.log(
  "packages",
  packs.status,
  "success=",
  packs.json?.success,
  "error=",
  packs.json?.errorCode,
  packs.json?.errorMsg,
  "count=",
  Array.isArray(list) ? list.length : "n/a",
);
if (Array.isArray(list) && list[0]) {
  console.log("sample", JSON.stringify(list[0]).slice(0, 500));
}
