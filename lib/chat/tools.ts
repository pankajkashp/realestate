import type { Unit } from "@/lib/types";
import { getUnit, searchUnits, formatInr, type UnitFilters } from "@/lib/units";
import { daysUntil, normalizePhone, scoreLead, sendToWebhook } from "./leads";
import type { ChatTurn, ToolDeclaration, UiEvent } from "./types";

export const tools: ToolDeclaration[] = [
  {
    name: "search_units",
    description: "Search available sample units. Returns up to 3 matches with real price, area, floor and facing.",
    parameters: {
      type: "object",
      properties: {
        bhk: { type: "integer", description: "2 or 3" },
        max_price_inr: { type: "integer", description: "Budget ceiling in rupees, e.g. 10000000 for 1 crore" },
        min_area_sqft: { type: "integer" },
        facing: { type: "string", description: "East, West, North or North-East" },
        possession: { type: "string", enum: ["ready", "under-construction", "any"] },
        min_floor: { type: "integer" },
      },
    },
  },
  {
    name: "focus_unit",
    description: "Move the website to one unit: glow its floor and open its card. Use the best match after a search.",
    parameters: { type: "object", properties: { unit_id: { type: "string" } }, required: ["unit_id"] },
  },
  {
    name: "save_lead",
    description: "Save the buyer as a lead after they share name and a 10-digit mobile number.",
    parameters: {
      type: "object",
      properties: {
        name: { type: "string" },
        phone: { type: "string" },
        unit_id: { type: "string" },
        budget: { type: "string" },
        timeline: { type: "string", description: "When they plan to buy or visit" },
        notes: { type: "string" },
      },
      required: ["name", "phone"],
    },
  },
  {
    name: "book_visit",
    description: "Book a site visit after the buyer agrees to a slot. slot must be an ISO date-time in IST, e.g. 2026-12-12T11:00:00+05:30.",
    parameters: {
      type: "object",
      properties: { name: { type: "string" }, phone: { type: "string" }, slot: { type: "string" }, unit_id: { type: "string" } },
      required: ["name", "phone", "slot"],
    },
  },
];

const view = (u: Unit) => ({
  id: u.id,
  bhk: u.bhk,
  floor: u.floor,
  facing: u.facing,
  area_sqft: u.area_sqft,
  price: formatInr(u.price_inr),
  possession: u.possession,
  sample_listing: u.demo,
});

export type ToolContext = { transcript: ChatTurn[]; sessionId: string };

export type ToolOutcome = { result: unknown; events: UiEvent[]; units?: Unit[] };

const str = (v: unknown) => (typeof v === "string" ? v.trim() : v == null ? undefined : String(v));
const int = (v: unknown) => (v == null || v === "" ? undefined : Number.isFinite(Number(v)) ? Math.round(Number(v)) : undefined);

export async function runTool(name: string, args: Record<string, unknown>, ctx: ToolContext): Promise<ToolOutcome> {
  if (name === "search_units") {
    const f: UnitFilters = {
      bhk: int(args.bhk),
      max_price_inr: int(args.max_price_inr),
      min_area_sqft: int(args.min_area_sqft),
      facing: str(args.facing),
      possession: (str(args.possession) as UnitFilters["possession"]) ?? "any",
      min_floor: int(args.min_floor),
    };
    const { total, units } = searchUnits(f);
    return {
      result: { total_matches: total, shown: units.map(view), note: total === 0 ? "No available sample unit matches. Suggest relaxing one filter." : undefined },
      events: [{ type: "show_units", unit_ids: units.map((u) => u.id), total }],
      units,
    };
  }

  if (name === "focus_unit") {
    const u = getUnit(str(args.unit_id) ?? "");
    if (!u) return { result: { error: "Unknown unit id. Use an id from search_units." }, events: [] };
    return { result: { ok: true, unit: view(u) }, events: [{ type: "focus_unit", unit_id: u.id, floor: Number(u.floor) }] };
  }

  if (name === "save_lead" || name === "book_visit") {
    const phone = normalizePhone(str(args.phone));
    const nameV = str(args.name);
    if (!phone || !nameV) return { result: { error: "Need the buyer's name and a valid 10-digit Indian mobile number." }, events: [] };
    const unit_id = str(args.unit_id);
    if (name === "save_lead") {
      const lead = { name: nameV, phone, unit_id, budget: str(args.budget), timeline: str(args.timeline), notes: str(args.notes) };
      const score = scoreLead(lead);
      const ok = await sendToWebhook("lead", { ...lead, score, sessionId: ctx.sessionId }, ctx.transcript);
      return { result: { saved: ok, score }, events: [{ type: "lead_saved", score }] };
    }
    const slot = str(args.slot) ?? "";
    const days = daysUntil(slot);
    if (days === undefined || days < 0 || days > 30) return { result: { error: "Slot must be a valid future date-time within 30 days, ISO format." }, events: [] };
    const score = scoreLead({ name: nameV, phone, unit_id, budget: str(args.budget), visit_in_days: days });
    const ok = await sendToWebhook("visit", { name: nameV, phone, unit_id, slot, score, sessionId: ctx.sessionId }, ctx.transcript);
    return { result: { booked: ok, slot, score, note: "Team will call to confirm the slot." }, events: [{ type: "visit_booked", slot }, { type: "lead_saved", score }] };
  }

  return { result: { error: `Unknown tool ${name}` }, events: [] };
}
