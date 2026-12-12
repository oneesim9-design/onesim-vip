/**
 * Wholesale → retail conversion.
 * Provider units: eSIM Access quotes prices in 1/10 000 USD (18 000 = $1.80).
 */
const UNITS_PER_USD = 10_000;

function num(value: string | undefined, fallback: number): number {
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : fallback;
}

export function retailPriceCents(providerUnits: number): number {
  const markup = num(process.env.PRICING_MARKUP_PERCENT, 70) / 100;
  const usdEur = num(process.env.USD_EUR_RATE, 0.92);
  const eurCents = (providerUnits / UNITS_PER_USD) * usdEur * (1 + markup) * 100;
  // Round up to the next x.49 / x.99, never below €1.99.
  const stepped = Math.ceil(eurCents / 50) * 50 - 1;
  return Math.max(199, stepped);
}
