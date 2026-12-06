import type { CompleteInput, LlmMessage, LlmProvider, LlmResponse } from "../types";

type OaMsg =
  | { role: "system" | "user"; content: string }
  | { role: "assistant"; content: string | null; tool_calls?: { id: string; type: "function"; function: { name: string; arguments: string } }[] }
  | { role: "tool"; tool_call_id: string; content: string };

const toMessages = (system: string, messages: LlmMessage[]): OaMsg[] => [
  { role: "system", content: system },
  ...messages.map((m): OaMsg => {
    if (m.role === "user") return { role: "user", content: m.text };
    if (m.role === "tool") return { role: "tool", tool_call_id: m.callId, content: JSON.stringify(m.result) };
    return {
      role: "assistant",
      content: m.text ?? null,
      tool_calls: m.toolCalls?.length ? m.toolCalls.map((c) => ({ id: c.id, type: "function", function: { name: c.name, arguments: JSON.stringify(c.args) } })) : undefined,
    };
  }),
];

export function openaiProvider(apiKey: string, model: string, baseUrl: string): LlmProvider {
  return {
    name: `openai-compatible:${model}`,
    async complete(input: CompleteInput): Promise<LlmResponse> {
      const res = await fetch(`${baseUrl.replace(/\/$/, "")}/chat/completions`, {
        method: "POST",
        headers: { "content-type": "application/json", authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({
          model,
          messages: toMessages(input.system, input.messages),
          tools: input.tools.map((t) => ({ type: "function", function: t })),
          max_tokens: input.maxTokens,
          temperature: 0.3,
        }),
      });
      if (!res.ok) throw new Error(`llm ${res.status}`);
      const data = await res.json();
      const msg = data.choices?.[0]?.message ?? {};
      const toolCalls = (msg.tool_calls ?? []).map((c: { id: string; function: { name: string; arguments: string } }) => {
        let args = {};
        try {
          args = JSON.parse(c.function.arguments || "{}");
        } catch {}
        return { id: c.id, name: c.function.name, args };
      });
      return { text: msg.content?.trim() || undefined, toolCalls };
    },
  };
}
