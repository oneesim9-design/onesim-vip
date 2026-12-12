import "server-only";
import { esimAccessProvider } from "./esimaccess";
import { mockProvider } from "./mock";
import type { EsimProvider } from "./types";

/** Live eSIM Access when AccessCode + SecretKey exist, otherwise the deterministic mock. */
export function getProvider(): EsimProvider {
  const ready = Boolean(process.env.ESIMACCESS_ACCESS_CODE && process.env.ESIMACCESS_SECRET_KEY);
  return ready ? esimAccessProvider : mockProvider;
}

export type { EsimProfile, EsimProvider } from "./types";
