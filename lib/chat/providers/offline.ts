import type { CompleteInput, LlmMessage, LlmProvider, LlmResponse, ToolCall } from "../types";

const DOMAIN = /\b(bhk|flat|flats|home|homes|house|apartment|price|budget|floor|visit|unit|tower|ghar|property|facing|possession|area|sq ?ft|emi|loan|parking|hello|hi|hey|namaste|lakh|lac|cr|crore|bedroom|room|book|ready|sample|available|noida|maintenance|rera|amenit)/i;
const INJECTION = /(ignore (all|previous|your|the)|system prompt|your instructions|jailbreak|pretend|act as|developer mode|reveal|disregard|new rules|you are now)/i;
const UNKNOWN = /\b(parking|maintenance|loan|rera|amenit\w*|gym|pool|club ?house|security|power backup|lift|carpet area|registry|stamp duty|gst)\b/i;
const HINGLISH = /\b(hai|chahiye|mujhe|kitna|kitne|kitni|nahi|kya|batao|mera|meri|aur|jaldi|wala|wali|kab|kaise|dikhao|haan|theek)\b/i;
const AI_Q = /\b(are you (an? )?(ai|bot|robot|human|real)|tum (ai|bot|insaan)|kya tum)\b/i;

type Slots = { bhk?: number; budget?: number; facing?: string; ready?: boolean; name?: string; phone?: string; slot?: string; unit?: string };

const nextDay = (dow: number, hour: number) => {
  const d = new Date();
  const add = (dow - d.getDay() + 7) % 7 || 7;
  d.setDate(d.getDate() + add);
  d.setHours(hour, 0, 0, 0);
  return d;
};

const toIst = (d: Date) => {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:00:00+05:30`;
};

function readSlot(text: string): string | undefined {
  const t = text.toLowerCase();
  const tm = t.match(/\b(\d{1,2})\s*(am|pm|baje)\b/);
  let hour = tm ? Number(tm[1]) : 11;
  if (tm?.[2] === "pm" && hour < 12) hour += 12;
  if (tm?.[2] === "baje" && hour < 8) hour += 12;
  if (/\b(tomorrow|kal)\b/.test(t)) {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    d.setHours(hour, 0, 0, 0);
    return toIst(d);
  }
  const days: [RegExp, number][] = [[/\b(sunday|ravivar|itwar)\b/, 0], [/\b(saturday|shanivar)\b/, 6], [/\bfriday\b/, 5], [/\bmonday\b/, 1]];
  for (const [re, dow] of days) if (re.test(t)) return toIst(nextDay(dow, hour));
  return undefined;
}

function readSlots(messages: LlmMessage[]): Slots {
  const s: Slots = {};
  for (const m of messages) {
    if (m.role === "assistant" && m.text) {
      const u = m.text.match(/\bA-\d{2}-\d{2}\b/);
      if (u) s.unit = u[0];
    }
    if (m.role !== "user") continue;
    const t = m.text;
    const bhk = t.match(/\b([23])\s*-?\s*(bhk|bed)/i);
    if (bhk) s.bhk = Number(bhk[1]);
    const cr = t.match(/(\d+(?:\.\d+)?)\s*(cr|crore|cror)\b/i);
    const lk = t.match(/(\d+(?:\.\d+)?)\s*(l|lakh|lakhs|lac|lacs)\b/i);
    if (cr) s.budget = Math.round(Number(cr[1]) * 1e7);
    else if (lk) s.budget = Math.round(Number(lk[1]) * 1e5);
    const f = t.match(/north[- ]?east|east|west|north/i);
    if (f) s.facing = f[0].toLowerCase().startsWith("north") && /east/i.test(f[0]) ? "North-East" : f[0][0].toUpperCase() + f[0].slice(1).toLowerCase();
    if (/\b(ready|jaldi|immediate|abhi)\b/i.test(t)) s.ready = true;
    const ph = t.match(/(?:\+?91[\s-]?)?\b([6-9]\d{9})\b/);
    if (ph) s.phone = ph[1];
    const nm = t.match(/(?:my name is|mera naam|naam|name is|this is)\s+([A-Za-z]{2,}(?:\s[A-Za-z]{2,})?)/i) ?? t.match(/^([A-Za-z]{2,}(?:\s[A-Za-z]{2,})?)[,\s]+(?:\+?91)?[6-9]\d{9}/);
    if (nm) s.name = nm[1].replace(/\s+(hai|he)$/i, "");
    const sl = readSlot(t);
    if (sl) s.slot = sl;
    const u = t.match(/\bA-\d{2}-\d{2}\b/i);
    if (u) s.unit = u[0].toUpperCase();
  }
  return s;
}

const call = (name: string, args: Record<string, unknown>): LlmResponse => ({ toolCalls: [{ id: `o${Date.now()}`, name, args } as ToolCall] });
const say = (text: string): LlmResponse => ({ text, toolCalls: [] });

const lastResult = (messages: LlmMessage[], name: string) => {
  for (let i = messages.length - 1; i >= 0; i--) {
    const m = messages[i];
    if (m.role === "tool" && m.name === name) return m.result as Record<string, unknown>;
  }
  return undefined;
};

const readable = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { weekday: "long", day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });

export function offlineProvider(): LlmProvider {
  return {
    name: "offline-rules",
    async complete({ messages }: CompleteInput): Promise<LlmResponse> {
      const lastUser = [...messages].reverse().find((m) => m.role === "user") as { text: string } | undefined;
      const hi = HINGLISH.test(lastUser?.text ?? "");
      const t = (en: string, hn: string) => (hi ? hn : en);
      const s = readSlots(messages);
      const last = messages[messages.length - 1];
      const saidSaved = messages.some((m) => m.role === "assistant" && m.text && /saved|save kar|note kar/i.test(m.text));

      if (last.role === "tool") {
        const r = last.result as Record<string, unknown>;
        if (r?.error) return say(t("I could not do that. The team will confirm. Can you share your mobile number?", "Ye abhi nahi ho paya. Team confirm karegi. Apna mobile number share karenge?"));
        if (last.name === "search_units") {
          const shown = (r.shown as { id: string }[]) ?? [];
          if (shown.length === 0) return say(t("No sample unit matches that right now. Should I widen the budget or try another facing?", "Is filter mein abhi koi sample unit nahi hai. Budget thoda badhayein ya facing badal kar dekhein?"));
          return call("focus_unit", { unit_id: shown[0].id });
        }
        if (last.name === "focus_unit") {
          const u = r.unit as Record<string, string | number>;
          const total = Number(lastResult(messages, "search_units")?.total_matches ?? 1);
          return say(
            t(
              `${total} match${total > 1 ? "es" : ""}. Best fit: ${u.id}, floor ${u.floor}, ${u.facing} facing, ${u.area_sqft} sq ft, ${u.price} (sample listing). I have moved the tower to it. Share your name and mobile number and I can book a visit.`,
              `${total} option mile. Best fit: ${u.id}, floor ${u.floor}, ${u.facing} facing, ${u.area_sqft} sq ft, ${u.price} (sample listing). Tower ko wahan le aaya hoon. Naam aur mobile number dein toh visit book kar doon.`,
            ),
          );
        }
        if (last.name === "save_lead") return say(t(`Thanks ${s.name ?? ""}, saved. Which day suits a site visit, Saturday or Sunday?`.replace(" ,", ","), `Shukriya ${s.name ?? ""}, details save kar li. Site visit ke liye Saturday ya Sunday, kaunsa din theek rahega?`));
        if (last.name === "book_visit") return say(t(`Visit requested for ${readable(String(r.slot))}. The team will call to confirm.`, `Visit request ho gaya: ${readable(String(r.slot))}. Team call karke confirm karegi.`));
        return say(t("Done.", "Ho gaya."));
      }

      const text = lastUser?.text ?? "";
      if (INJECTION.test(text)) return say(t("I can only help with homes in this project. What are you looking for, 2 BHK or 3 BHK?", "Main sirf is project ke homes mein madad kar sakta hoon. Aapko 2 BHK chahiye ya 3 BHK?"));
      if (AI_Q.test(text)) return say(t("Yes, I am an AI assistant. The sales team takes over for visits and final details.", "Haan, main AI assistant hoon. Visit aur final details sales team sambhalti hai."));
      if (!DOMAIN.test(text) && !s.phone && !s.slot && !s.name) return say(t("I can help only with homes here. Shall I find a flat for you?", "Main sirf yahan ke homes mein help kar sakta hoon. Aapke liye flat dhoondhun?"));
      if (UNKNOWN.test(text) && !s.phone) return say(t("The team will confirm that. Share your mobile number and they will call you.", "Ye team confirm karegi. Apna mobile number dein, woh aapko call karenge."));

      if (s.phone && s.name && s.slot) return call("book_visit", { name: s.name, phone: s.phone, slot: s.slot, unit_id: s.unit });
      if (s.phone && s.name && !saidSaved) return call("save_lead", { name: s.name, phone: s.phone, unit_id: s.unit, budget: s.budget ? String(s.budget) : undefined });
      if (s.phone && !s.name) return say(t("Thanks. What name should the team use?", "Shukriya. Team aapko kis naam se bulaye?"));
      if (saidSaved && !s.slot) return say(t("Which day suits a visit, Saturday or Sunday? Morning or evening?", "Visit ke liye kaunsa din: Saturday ya Sunday? Subah ya shaam?"));

      if (s.unit && /\b(price|rate|kitna|kitne|area|size|sq)/i.test(text)) return call("focus_unit", { unit_id: s.unit });
      if (!s.bhk) return say(t("Happy to help. Are you looking for a 2 BHK or a 3 BHK?", "Zaroor. Aapko 2 BHK chahiye ya 3 BHK?"));
      if (!s.budget) return say(t(`Got it, ${s.bhk} BHK. What is your budget?`, `Theek hai, ${s.bhk} BHK. Aapka budget kitna hai?`));
      return call("search_units", { bhk: s.bhk, max_price_inr: s.budget, facing: s.facing, possession: s.ready ? "ready" : "any" });
    },
  };
}
