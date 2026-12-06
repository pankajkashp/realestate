"use client";

import type { Unit } from "@/lib/types";
import { formatInr } from "@/lib/units";
import { emitUi } from "@/lib/events";

export function MiniUnit({ unit }: { unit: Unit }) {
  return (
    <button
      type="button"
      onClick={() => emitUi({ type: "focus_unit", unit_id: unit.id, floor: Number(unit.floor) })}
      className="flex w-full items-center justify-between gap-3 rounded-base border border-rule px-3 py-3 text-left hover:border-fg"
    >
      <span>
        <span className="label block text-muted">{unit.id} · floor {unit.floor} · sample</span>
        <span>{unit.bhk} BHK · {unit.facing} · {unit.area_sqft} sq ft</span>
      </span>
      <span className="font-display text-h3 whitespace-nowrap">{formatInr(unit.price_inr)}</span>
    </button>
  );
}
