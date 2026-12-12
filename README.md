# OneSIM VIP

High-conversion Next.js eSIM storefront for [onesim.vip](https://onesim.vip) — European travellers, dark-mode aesthetic, multilingual, Stripe + eSIM Access ready.

## Stack

- Next.js 16 (App Router) · TypeScript · Tailwind CSS v4
- Locales: `en` (root), `fr`, `es`, `it`, `de`, `nl` via `src/proxy.ts`
- No Stripe / eSIM / QR SDKs — thin REST clients and a built-in QR encoder

## Quick start

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). With no API keys set, the store runs in **demo mode**: mock European catalogue, simulated checkout, demo eSIM QR on `/order/success`.

## Environment variables

See `.env.example`. Summary:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL (`https://onesim.vip`) |
| `ESIMACCESS_ACCESS_CODE` | eSIM Access AccessCode |
| `ESIMACCESS_SECRET_KEY` | eSIM Access SecretKey (HMAC) |
| `ESIMACCESS_API_BASE` | Optional API base override |
| `STRIPE_SECRET_KEY` | Stripe secret key (`sk_test_…` / `sk_live_…`) |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret |
| `PRICING_MARKUP_PERCENT` | Retail markup over wholesale (default `70`) |
| `USD_EUR_RATE` | USD→EUR conversion (default `0.92`) |

**Go-live checklist**

1. Set `ESIMACCESS_ACCESS_CODE` and verify `/api/plans` returns live packages.
2. Set `STRIPE_SECRET_KEY` + create a webhook for `checkout.session.completed` and `checkout.session.async_payment_succeeded` → `/api/stripe/webhook`.
3. Replace the in-memory `orderStore` (`src/lib/orders/store.ts`) with Postgres / Redis / KV before multi-instance deploy.
4. Confirm eSIM Access field names against your account’s API version in `src/lib/esim/esimaccess.ts`.

## Scripts

```bash
npm run dev        # development
npm run build      # production build
npm run start      # serve .next
npm run typecheck  # tsc --noEmit
```
