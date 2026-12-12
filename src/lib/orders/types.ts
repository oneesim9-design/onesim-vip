import type { EsimProfile } from "@/lib/esim/types";

export interface DeliverySummary {
  destinationSlug: string;
  destinationCode: string;
  dataGB: number;
  validityDays: number;
  /** Retail price in EUR cents. */
  priceCents: number;
  /** Unix ms when the order was recorded (or payment confirmed). */
  paidAt: number;
}

export type Delivery =
  | { status: "invalid" }
  | { status: "unpaid" }
  | { status: "processing"; summary: DeliverySummary }
  | { status: "ready"; summary: DeliverySummary; profile: EsimProfile; demo: boolean };
