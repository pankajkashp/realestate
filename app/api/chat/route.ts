import { getProvider, fallbackProvider } from "@/lib/chat/llm";
import { systemPrompt } from "@/lib/chat/prompt";
import { tools, runTool } from "@/lib/chat/tools";
import { checkLimits, clientIp } from "@/lib/chat/rateLimit";
import { findInventedNumbers, SAFE_LINE } from "@/lib/chat/guard";
import { scopeReply } from "@/lib/chat/scope";
import type { ChatTurn, LlmMessage, StreamLine, LlmProvider } from "@/lib/chat/types";

const MAX_TURNS = 16;
const MAX_CHARS = 600;
const MAX_STEPS = 4;
const MAX_TOKENS = 300;

const clean = (body: unknown): ChatTurn[] | null => {
  const list = (body as { messages?: unknown })?.messages;
  if (!Array.isArray(list) || list.length === 0) return null;
  const turns = list
    .slice(-MAX_TURNS)
    .filter((m): m is ChatTurn => !!m && (m.role === "user" || m.role === "assistant") && typeof m.text === "string")
    .map((m) => ({ role: m.role, text: m.text.slice(0, MAX_CHARS) }));
  return turns.length && turns[turns.length - 1].role === "user" ? turns : null;
};

export async function POST(req: Request) {
  const limit = checkLimits(clientIp(req.headers));
  if (!limit.ok) {
    const message = limit.reason === "ip" ? "Too many messages. Please try again in a few minutes, or call us." : "MVP AI is resting for today. Please call or book a visit below.";
    return Response.json({ error: message }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Bad request" }, { status: 400 });
  }
  const turns = clean(body);
  if (!turns) return Response.json({ error: "Bad request" }, { status: 400 });
  const sessionId = String((body as { sessionId?: unknown }).sessionId ?? "").slice(0, 64) || "anon";

  const scoped = scopeReply(turns[turns.length - 1].text);
  if (scoped) {
    const lines: StreamLine[] = [{ type: "text", text: scoped }, { type: "done" }];
    return new Response(lines.map((l) => JSON.stringify(l)).join("\n") + "\n", { headers: { "content-type": "application/x-ndjson; charset=utf-8", "cache-control": "no-store" } });
  }

  const userText = turns.filter((t) => t.role === "user").map((t) => t.text).join(" ");
  const history: LlmMessage[] = turns.map((t) => (t.role === "user" ? { role: "user", text: t.text } : { role: "assistant", text: t.text }));
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      const send = (line: StreamLine) => controller.enqueue(encoder.encode(JSON.stringify(line) + "\n"));
      let provider: LlmProvider = getProvider();
      if (process.env.NODE_ENV !== "production") console.info(`chat: provider ${provider.name}`);
      const transcript: ChatTurn[] = [...turns];
      try {
        for (let step = 0; step < MAX_STEPS; step++) {
          let res;
          try {
            res = await provider.complete({ system: systemPrompt(), messages: history, tools, maxTokens: MAX_TOKENS });
          } catch (err) {
            if (provider.name === "offline-rules") throw new Error("offline failed");
            console.warn(`chat: ${provider.name} failed, using offline`, err instanceof Error ? err.message.slice(0, 200) : "");
            provider = fallbackProvider();
            res = await provider.complete({ system: systemPrompt(), messages: history, tools, maxTokens: MAX_TOKENS });
          }
          if (res.text) {
            const text = findInventedNumbers(res.text, userText).length ? SAFE_LINE : res.text;
            send({ type: "text", text });
            transcript.push({ role: "assistant", text });
          }
          history.push({ role: "assistant", text: res.text, toolCalls: res.toolCalls, raw: res.raw });
          if (!res.toolCalls.length) break;
          for (const c of res.toolCalls.slice(0, 3)) {
            const out = await runTool(c.name, c.args, { transcript, sessionId });
            if (out.units?.length) send({ type: "units", units: out.units });
            out.events.forEach((event) => send({ type: "ui", event }));
            history.push({ role: "tool", callId: c.id, name: c.name, result: out.result });
          }
        }
      } catch {
        send({ type: "error", message: "MVP AI is unavailable right now. Please call or book a visit below." });
      }
      send({ type: "done" });
      controller.close();
    },
  });

  return new Response(stream, { headers: { "content-type": "application/x-ndjson; charset=utf-8", "cache-control": "no-store" } });
}
