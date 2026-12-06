import type { LlmProvider } from "./types";
import { geminiProvider } from "./providers/gemini";
import { openaiProvider } from "./providers/openai";
import { offlineProvider } from "./providers/offline";

export function getProvider(): LlmProvider {
  const pick = process.env.LLM_PROVIDER ?? (process.env.GEMINI_API_KEY ? "gemini" : process.env.LLM_API_KEY ? "openai" : "offline");
  if (pick === "gemini" && process.env.GEMINI_API_KEY) return geminiProvider(process.env.GEMINI_API_KEY, process.env.LLM_MODEL ?? "gemini-flash-latest");
  if (pick === "openai" && process.env.LLM_API_KEY) {
    return openaiProvider(process.env.LLM_API_KEY, process.env.LLM_MODEL ?? "llama-3.3-70b-versatile", process.env.LLM_BASE_URL ?? "https://api.groq.com/openai/v1");
  }
  return offlineProvider();
}

export const fallbackProvider = offlineProvider;
