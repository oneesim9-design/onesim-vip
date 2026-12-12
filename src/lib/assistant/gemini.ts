import "server-only";
import { buildAssistantSystemPrompt } from "./system-prompt";

const API = "https://generativelanguage.googleapis.com/v1beta";

export function assistantConfigured(): boolean {
  return Boolean(process.env.GEMINI_API_KEY?.trim());
}

type ChatTurn = { role: "user" | "assistant"; text: string };

interface GeminiResponse {
  candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  error?: { message?: string };
}

function modelId(): string {
  return process.env.GEMINI_MODEL?.trim() || "gemini-2.0-flash";
}

export async function askAssistant(input: {
  message: string;
  history: ChatTurn[];
  locale: string;
}): Promise<string> {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key) {
    throw new Error("GEMINI_API_KEY is not set");
  }

  const contents = [
    ...input.history.slice(-8).map((turn) => ({
      role: turn.role === "assistant" ? "model" : "user",
      parts: [{ text: turn.text }],
    })),
    { role: "user", parts: [{ text: input.message }] },
  ];

  const res = await fetch(`${API}/models/${modelId()}:generateContent`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": key,
    },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: buildAssistantSystemPrompt(input.locale) }] },
      contents,
      generationConfig: {
        temperature: 0.4,
        maxOutputTokens: 512,
      },
    }),
    signal: AbortSignal.timeout(25_000),
    cache: "no-store",
  });

  const json = (await res.json()) as GeminiResponse;
  if (!res.ok) {
    throw new Error(json.error?.message || `Gemini HTTP ${res.status}`);
  }

  const text = json.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("").trim();
  if (!text) throw new Error("Empty assistant reply");
  return text;
}
