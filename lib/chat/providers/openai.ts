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

const PREFER = ["openai/gpt-oss-120b", "llama-3.3-70b-versatile", "moonshotai/kimi-k2-instruct", "qwen/qwen3-32b", "grok-3-mini", "grok-4", "llama-3.1-8b-instant"];
const picked = new Map<string, string>();

async function pickModel(apiKey: string, root: string) {
  const res = await fetch(`${root}/models`, { headers: { authorization: `Bearer ${apiKey}` } });
  if (!res.ok) return undefined;
  const ids: string[] = ((await res.json()).data ?? []).map((m: { id: string }) => m.id);
  return PREFER.find((m) => ids.includes(m)) ?? ids.find((id) => !/whisper|tts|guard|embed|image|vision/i.test(id));
}

export function openaiProvider(apiKey: string, wanted: string, baseUrl: string): LlmProvider {
  const root = baseUrl.replace(/\/$/, "");
  return {
    name: `openai-compatible:${picked.get(root) ?? wanted}`,
    async complete(input: CompleteInput): Promise<LlmResponse> {
      let model = picked.get(root) ?? wanted;
      const call = () => fetch(`${root}/chat/completions`, {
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
      let res = await call();
      if (res.status === 404 && !picked.has(root)) {
        const next = await pickModel(apiKey, root);
        if (next && next !== model) {
          picked.set(root, next);
          model = next;
          res = await call();
        }
      }
      if (!res.ok) throw new Error(`llm ${res.status} ${new URL(root).host} ${(await res.text()).slice(0, 160)}`);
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
