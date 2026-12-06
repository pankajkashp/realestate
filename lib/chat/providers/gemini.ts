import type { CompleteInput, LlmMessage, LlmProvider, LlmResponse, ToolCall } from "../types";

type Part = { text?: string; functionCall?: { name: string; args?: Record<string, unknown> }; functionResponse?: unknown; thought?: boolean };
type Content = { role: "user" | "model"; parts: Part[] };

const toContents = (messages: LlmMessage[]): Content[] => {
  const out: Content[] = [];
  for (const m of messages) {
    if (m.role === "user") out.push({ role: "user", parts: [{ text: m.text }] });
    else if (m.role === "assistant") {
      if (m.raw) out.push(m.raw as Content);
      else out.push({ role: "model", parts: [{ text: m.text ?? "" }] });
    } else {
      const part = { functionResponse: { name: m.name, response: { result: m.result } } };
      const last = out[out.length - 1];
      if (last?.role === "user" && last.parts.every((p) => p.functionResponse)) last.parts.push(part);
      else out.push({ role: "user", parts: [part] });
    }
  }
  return out;
};

export function geminiProvider(apiKey: string, model: string): LlmProvider {
  const call = async (input: CompleteInput, thinking: boolean) => {
    const body = {
      systemInstruction: { parts: [{ text: input.system }] },
      contents: toContents(input.messages),
      tools: [{ functionDeclarations: input.tools }],
      generationConfig: { maxOutputTokens: input.maxTokens, temperature: 0.3, ...(thinking ? { thinkingConfig: { thinkingBudget: 0 } } : {}) },
    };
    return fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify(body),
    });
  };

  return {
    name: `gemini:${model}`,
    async complete(input): Promise<LlmResponse> {
      let res = await call(input, true);
      if (res.status === 400) res = await call(input, false);
      if (!res.ok) throw new Error(`gemini ${res.status}`);
      const data = await res.json();
      const content: Content | undefined = data.candidates?.[0]?.content;
      const parts = content?.parts ?? [];
      const text = parts.filter((p) => p.text && !p.thought).map((p) => p.text).join("").trim();
      const toolCalls: ToolCall[] = parts
        .filter((p) => p.functionCall)
        .map((p, i) => ({ id: `g${Date.now()}${i}`, name: p.functionCall!.name, args: p.functionCall!.args ?? {} }));
      return { text: text || undefined, toolCalls, raw: content ? { role: "model", parts } : undefined };
    },
  };
}
