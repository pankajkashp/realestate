import { units } from "@/lib/units";

const money = (n: string, unit?: string) => {
  const v = Number(n.replace(/,/g, ""));
  if (!Number.isFinite(v)) return undefined;
  const u = (unit ?? "").toLowerCase();
  if (u.startsWith("c")) return v * 1e7;
  if (u.startsWith("l")) return v * 1e5;
  return v;
};

const MONEY = /(?:₹|rs\.?|inr)\s?([\d,.]+)\s*(cr|crore|l|lakh|lac)?\b|([\d,.]+)\s*(cr|crore|lakh|lac)\b/gi;
const AREA = /([\d,]{3,6})\s*(?:sq\.?\s?ft|sqft|square feet)/gi;

const prices = units.map((u) => Number(u.price_inr));
const areas = new Set(units.map((u) => Number(u.area_sqft)));

export function findInventedNumbers(text: string, userText: string) {
  const userMoney: number[] = [];
  for (const m of userText.matchAll(MONEY)) {
    const v = money(m[1] ?? m[3], m[2] ?? m[4]);
    if (v) userMoney.push(v);
  }
  const bad: string[] = [];
  for (const m of text.matchAll(MONEY)) {
    const v = money(m[1] ?? m[3], m[2] ?? m[4]);
    if (!v || v < 1e5) continue;
    const ok = [...prices, ...userMoney].some((p) => Math.abs(p - v) / p < 0.011);
    if (!ok) bad.push(m[0]);
  }
  for (const m of text.matchAll(AREA)) {
    if (!areas.has(Number(m[1].replace(/,/g, "")))) bad.push(m[0]);
  }
  return bad;
}

export const SAFE_LINE = "I can share exact prices and sizes only from our listing data. The team will confirm the rest. Can I have your mobile number?";
