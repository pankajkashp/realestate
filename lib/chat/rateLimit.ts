const WINDOW_MS = 10 * 60 * 1000;
const PER_IP = 20;

const hits = new Map<string, number[]>();
let day = new Date().toDateString();
let dayCount = 0;

export function checkLimits(ip: string): { ok: true } | { ok: false; reason: "ip" | "daily" } {
  const now = Date.now();
  const today = new Date().toDateString();
  if (today !== day) {
    day = today;
    dayCount = 0;
  }
  const cap = Number(process.env.CHAT_DAILY_CAP ?? 500);
  if (dayCount >= cap) return { ok: false, reason: "daily" };
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= PER_IP) {
    hits.set(ip, list);
    return { ok: false, reason: "ip" };
  }
  list.push(now);
  hits.set(ip, list);
  dayCount++;
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  return { ok: true };
}

export const clientIp = (h: Headers) => h.get("x-forwarded-for")?.split(",")[0].trim() || h.get("x-real-ip") || "local";
