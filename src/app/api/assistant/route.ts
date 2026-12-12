import { NextResponse } from "next/server";
import { askAssistant, assistantConfigured } from "@/lib/assistant/gemini";
import { isLocale } from "@/i18n/config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const hits = new Map<string, { count: number; reset: number }>();

function rateLimit(ip: string, limit = 20, windowMs = 60_000): boolean {
  const now = Date.now();
  const row = hits.get(ip);
  if (!row || now > row.reset) {
    hits.set(ip, { count: 1, reset: now + windowMs });
    return true;
  }
  if (row.count >= limit) return false;
  row.count += 1;
  return true;
}

export async function POST(request: Request) {
  if (!assistantConfigured()) {
    return NextResponse.json(
      {
        error: "offline",
        reply:
          "The assistant is temporarily offline. Email partners@onesim.vip and we will help you.",
      },
      { status: 503 },
    );
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!rateLimit(ip)) {
    return NextResponse.json({ error: "rate_limit", reply: "Too many messages. Please wait a moment." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const message = typeof (body as { message?: unknown }).message === "string" ? (body as { message: string }).message.trim() : "";
  const localeRaw = typeof (body as { locale?: unknown }).locale === "string" ? (body as { locale: string }).locale : "en";
  const locale = isLocale(localeRaw) ? localeRaw : "en";
  const historyIn = Array.isArray((body as { history?: unknown }).history) ? (body as { history: unknown[] }).history : [];

  if (!message || message.length > 1000) {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const history = historyIn
    .slice(-8)
    .map((item) => {
      if (!item || typeof item !== "object") return null;
      const role = (item as { role?: unknown }).role;
      const text = (item as { text?: unknown }).text;
      if ((role !== "user" && role !== "assistant") || typeof text !== "string") return null;
      return { role, text: text.slice(0, 2000) };
    })
    .filter((x): x is { role: "user" | "assistant"; text: string } => Boolean(x));

  try {
    const reply = await askAssistant({ message, history, locale });
    return NextResponse.json({ reply });
  } catch (error) {
    console.error("[assistant]", error);
    return NextResponse.json(
      {
        error: "upstream",
        reply: "I could not answer just now. Please try again, or email partners@onesim.vip.",
      },
      { status: 502 },
    );
  }
}
