import type { LlmProvider } from "./types";
import { geminiProvider } from "./providers/gemini";
import { openaiProvider } from "./providers/openai";
import { offlineProvider } from "./providers/offline";

const env = (...names: string[]) => names.map((n) => process.env[n]?.trim()).find(Boolean);

const compatible = {
  xai: { url: "https://api.x.ai/v1", model: "grok-3-mini" },
  groq: { url: "https://api.groq.com/openai/v1", model: "llama-3.3-70b-versatile" },
};

export function getProvider(): LlmProvider {
  const wanted = (process.env.LLM_PROVIDER ?? "").trim().toLowerCase();
  const gemini = env("GEMINI_API_KEY");
  const key = env("LLM_API_KEY", "XAI_API_KEY", "GROK_API_KEY", "GROQ_API_KEY");
  if ((wanted === "gemini" || (!wanted && !key)) && gemini) return geminiProvider(gemini, env("LLM_MODEL") ?? "gemini-flash-latest");
  if (key) {
    const xai = key.startsWith("xai-") || ["xai", "grok"].includes(wanted) || (!!env("XAI_API_KEY", "GROK_API_KEY") && !env("LLM_API_KEY"));
    const base = xai ? compatible.xai : compatible.groq;
    return openaiProvider(key, env("LLM_MODEL") ?? base.model, env("LLM_BASE_URL") ?? base.url);
  }
  return offlineProvider();
}

export const fallbackProvider = offlineProvider;
