import { appendFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
import type { ChatTurn, LeadScore } from "./types";

export type LeadInput = {
  name?: string;
  phone?: string;
  unit_id?: string;
  budget?: string;
  timeline?: string;
  notes?: string;
  visit_in_days?: number;
};

export const normalizePhone = (v?: string) => {
  const d = (v ?? "").replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
  return /^[6-9]\d{9}$/.test(d) ? d : null;
};

export function scoreLead(l: LeadInput): LeadScore {
  const phone = normalizePhone(l.phone);
  const soon = typeof l.visit_in_days === "number" && l.visit_in_days <= 14;
  if (phone && (l.unit_id || l.budget) && soon) return "HOT";
  if (phone && l.budget) return "WARM";
  return "COLD";
}

export async function sendToWebhook(kind: "lead" | "visit", payload: Record<string, unknown>, transcript: ChatTurn[] = []) {
  const body = { kind, ts: new Date().toISOString(), ...payload, transcript: transcript.map((t) => `${t.role}: ${t.text}`).join("\n") };
  const url = process.env.LEAD_WEBHOOK_URL;
  if (url) {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...body, secret: process.env.LEAD_WEBHOOK_SECRET ?? "" }),
        redirect: "follow",
      });
      return res.ok;
    } catch {
      return false;
    }
  }
  try {
    const dir = join(process.cwd(), ".data");
    await mkdir(dir, { recursive: true });
    await appendFile(join(dir, "leads.jsonl"), JSON.stringify(body) + "\n");
    return true;
  } catch {
    return false;
  }
}

export const daysUntil = (slot: string) => {
  const t = Date.parse(slot);
  if (Number.isNaN(t)) return undefined;
  return Math.ceil((t - Date.now()) / 86400000);
};
