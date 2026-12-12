import "server-only";

export interface OrderRecord {
  /** Stripe Checkout Session id (or demo session id). Also the provider `transactionId`. */
  sessionId: string;
  planId: string;
  /** Provider order number. */
  orderNo: string;
  createdAt: number;
}

/**
 * Persistence seam for "which provider order belongs to which payment".
 *
 * ⚠ The default store is in-memory: fine for local dev and a single long-lived Node
 * process, NOT for serverless/multi-instance deployments. Before going live, implement
 * this interface on Postgres / Redis / KV (a unique key on `sessionId` gives you
 * idempotency across webhook retries and the success-page poller).
 */
export interface OrderStore {
  get(sessionId: string): Promise<OrderRecord | null>;
  put(record: OrderRecord): Promise<void>;
}

const globalForStore = globalThis as unknown as { __onesimOrders?: Map<string, OrderRecord> };
const records = (globalForStore.__onesimOrders ??= new Map<string, OrderRecord>());

export const orderStore: OrderStore = {
  async get(sessionId) {
    return records.get(sessionId) ?? null;
  },
  async put(record) {
    records.set(record.sessionId, record);
  },
};
