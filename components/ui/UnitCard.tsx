import type { Unit } from "@/lib/types";
import { Tag } from "./Chip";

const rows = (u: Unit) => [
  ["Area", `${u.area_sqft} sq ft`],
  ["Facing", u.facing],
  ["Floor", String(u.floor)],
  ["Possession", u.possession],
];

export function UnitCard({ unit, active = false }: { unit: Unit; active?: boolean }) {
  return (
    <article className={`flex flex-col gap-5 rounded-base border p-5 transition-colors duration-300 ease-out-soft ${active ? "border-amber" : "border-rule"}`}>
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
        <span className="font-display text-h3">₹ {unit.price_inr}</span>
      </footer>
    </article>
  );
}
