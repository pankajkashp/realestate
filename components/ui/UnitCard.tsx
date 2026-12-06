import type { Unit } from "@/lib/types";
import { Tag } from "./Chip";
import { formatInr } from "@/lib/units";

const rows = (u: Unit) => [
  ["Area", `${u.area_sqft} sq ft`],
  ["Facing", u.facing],
  ["Floor", String(u.floor)],
  ["Possession", u.possession],
];

export function UnitCard({ unit, active = false, onSelect }: { unit: Unit; active?: boolean; onSelect?: () => void }) {
  return (
    <article data-unit={unit.id} className={`relative flex flex-col gap-5 rounded-base border p-5 transition-colors duration-300 ease-out-soft ${active ? "border-amber" : "border-rule"}`}>
      {onSelect && <button type="button" onClick={onSelect} aria-label={`Select ${unit.bhk} BHK ${unit.id}`} aria-pressed={active} className="absolute inset-0 z-10 rounded-base" />}
      <header className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="label whitespace-nowrap text-muted">{unit.tower} · {unit.id}</p>
          {unit.demo && <Tag>Sample listing</Tag>}
        </div>
        <h3 className="font-display text-h3">{unit.bhk} BHK</h3>
      </header>
      <dl className="grid grid-cols-2 gap-x-5 gap-y-3">
        {rows(unit).map(([k, v]) => (
          <div key={k}>
            <dt className="label text-muted">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <footer className="flex items-baseline justify-between border-t border-rule pt-4">
        <span className="label text-muted">Price</span>
        <span className="font-display text-h3">{typeof unit.price_inr === "number" ? formatInr(unit.price_inr) : `₹ ${unit.price_inr}`}</span>
      </footer>
    </article>
  );
}
