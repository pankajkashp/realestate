import { runTool } from "@/lib/chat/tools";
import { checkLimits, clientIp } from "@/lib/chat/rateLimit";

export async function POST(req: Request) {
  const limit = checkLimits(clientIp(req.headers));
  if (!limit.ok) return Response.json({ error: "Too many requests. Please call us." }, { status: 429 });
  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return Response.json({ error: "Bad request" }, { status: 400 });
  }
  const pick = (k: string) => (typeof b[k] === "string" ? (b[k] as string).slice(0, 120) : undefined);
  const out = await runTool("book_visit", { name: pick("name"), phone: pick("phone"), slot: pick("slot"), unit_id: pick("unit_id") }, { transcript: [], sessionId: "form" });
  const r = out.result as { error?: string; booked?: boolean; slot?: string };
  if (r.error) return Response.json({ error: r.error }, { status: 422 });
  return Response.json({ ok: r.booked, slot: r.slot });
}
