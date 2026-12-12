import type { Plan } from "@/lib/catalog/types";

export interface ProviderOrder {
  orderNo: string;
}

/** What the customer needs to install an eSIM. */
export interface EsimProfile {
  iccid: string | null;
  /** Full LPA string, e.g. "LPA:1$smdp.example.com$MATCHING-ID". Encode this in the QR code. */
  lpa: string;
  smdpAddress: string;
  activationCode: string;
  /** Provider-hosted QR image, when available. We render our own QR from `lpa` by default. */
  qrCodeUrl: string | null;
  /** iOS 17.4+ one-tap install link (Apple universal link). */
  iosInstallUrl: string;
}

export interface EsimProvider {
  readonly name: "esimaccess" | "mock";
  /** True when orders cost real money on the wholesale account. */
  readonly live: boolean;
  /** Fetch all sellable plans, already converted into our `Plan` shape. */
  listPlans(): Promise<Plan[]>;
  /** Create a wholesale order. `transactionId` must be unique per customer order (we pass the Stripe session id). */
  createOrder(input: { transactionId: string; plan: Plan }): Promise<ProviderOrder>;
  /** Returns null while the provider is still allocating the profile. */
  getProfile(orderNo: string): Promise<EsimProfile | null>;
}

/** Split "LPA:1$smdp.address$matchingId" into its parts and add the iOS install link. */
export function parseLpa(lpa: string): Pick<EsimProfile, "lpa" | "smdpAddress" | "activationCode" | "iosInstallUrl"> {
  const [, smdpAddress = "", activationCode = ""] = lpa.split("$");
  return {
    lpa,
    smdpAddress,
    activationCode,
    iosInstallUrl: `https://esimsetup.apple.com/esim_qrcode_provisioning?carddata=${encodeURIComponent(lpa)}`,
  };
}
