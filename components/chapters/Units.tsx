"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { units, totalFloors, formatInr } from "@/lib/units";
import { onUi, emitUi } from "@/lib/events";
import type { Unit } from "@/lib/types";
import { Chip, Tag } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { TowerElevation } from "./TowerElevation";
import { Emi, emi } from "./Emi";

const STEP = 500000;
const available = units.filter((u) => u.status === "available");
const prices = available.map((u) => Number(u.price_inr));
const MIN = Math.floor(Math.min(...prices) / STEP) * STEP;
const MAX = Math.ceil(Math.max(...prices) / STEP) * STEP;
const facings = ["Any", ...Array.from(new Set(available.map((u) => u.facing)))];
const bhks = ["Any", ...Array.from(new Set(available.map((u) => String(u.bhk)))).sort()];
const sorts = {
  low: { label: "Price: low to high", fn: (a: Unit, b: Unit) => Number(a.price_inr) - Number(b.price_inr) },
  high: { label: "Price: high to low", fn: (a: Unit, b: Unit) => Number(b.price_inr) - Number(a.price_inr) },
  floor: { label: "Floor: highest first", fn: (a: Unit, b: Unit) => Number(b.floor) - Number(a.floor) },
};
type SortKey = keyof typeof sorts;

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: [string, string][] }) {
  const id = useId();
  return (
    <label htmlFor={id} className="flex flex-col gap-2">
      <span className="label text-muted">{label}</span>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className="h-[var(--space-btn-h)] rounded-base border border-rule bg-transparent px-3 focus:outline-2 focus:outline-[var(--focus)]">
        {options.map(([v, t]) => (
          <option key={v} value={v}>{t}</option>
        ))}
      </select>
    </label>
  );
}

export function Units() {
  const section = useRef<HTMLElement>(null);
  const budgetId = useId();
  const [bhk, setBhk] = useState("Any");
  const [budget, setBudget] = useState(MAX);
  const [facing, setFacing] = useState("Any");
  const [sort, setSort] = useState<SortKey>("low");
  const [picks, setPicks] = useState<string[] | null>(null);
  const [focus, setFocus] = useState<string | null>(null);

  useEffect(
    () =>
      onUi((e) => {
        if (e.type === "show_units" && e.unit_ids.length) setPicks(e.unit_ids);
        if (e.type === "focus_unit") {
          setFocus(e.unit_id);
          requestAnimationFrame(() => section.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
        }
      }),
    [],
  );

  const list = useMemo(() => {
    const base = picks
      ? picks.map((id) => units.find((u) => u.id === id)).filter((u): u is Unit => !!u)
      : available.filter((u) => (bhk === "Any" || String(u.bhk) === bhk) && Number(u.price_inr) <= budget && (facing === "Any" || u.facing === facing));
    return [...base].sort(sorts[sort].fn);
  }, [picks, bhk, budget, facing, sort]);

  const match = useMemo(() => new Set(list.map((u) => u.id)), [list]);
  const selected = units.find((u) => u.id === focus) ?? list[0];
  const pick = (u: Unit) => emitUi({ type: "focus_unit", unit_id: u.id, floor: Number(u.floor) });
  const reset = () => {
    setPicks(null);
    setBhk("Any");
    setBudget(MAX);
    setFacing("Any");
  };

  return (
    <section id="units" ref={section} aria-label="Homes" className="mx-auto flex max-w-content scroll-mt-16 flex-col gap-7 px-5 py-8 md:px-6 md:py-9">
      <header className="grid gap-5 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <p className="label text-muted">Homes · sample listings</p>
          <h2 className="font-display text-h2">Pick a window. <em>See the home behind it.</em></h2>
          <p className="mt-3 max-w-[52ch] text-muted">Every lit window in the tower is a home you can book. Set your budget, tap a window, and see the price, EMI and next step in one place.</p>
        </div>
        <div className="md:col-span-4 md:justify-self-end">
          <Button type="button" variant="secondary" onClick={() => window.dispatchEvent(new Event("concierge:open"))}>
            <Icon name="spark" size={16} /> Ask MVP AI instead
          </Button>
        </div>
      </header>

      <div className="grid gap-5 border-y border-rule py-5 md:grid-cols-12 md:items-end md:gap-6">
        <div className="flex flex-col gap-2 md:col-span-3">
          <span className="label text-muted">Size</span>
          <div className="flex gap-2" role="group" aria-label="Size">
            {bhks.map((b) => (
              <Chip key={b} active={!picks && bhk === b} onClick={() => { setPicks(null); setBhk(b); }}>
                <span className="whitespace-nowrap">{b === "Any" ? "Any" : `${b} BHK`}</span>
              </Chip>
            ))}
          </div>
        </div>
        <label htmlFor={budgetId} className="flex flex-col gap-1 md:col-span-4">
          <span className="label flex justify-between text-muted">
            <span>Budget up to</span>
            <span className="text-fg tabular-nums">{formatInr(budget)}</span>
          </span>
          <input id={budgetId} type="range" min={MIN} max={MAX} step={STEP} value={budget} onChange={(e) => { setPicks(null); setBudget(Number(e.target.value)); }} className="time-slider w-full" />
        </label>
        <div className="grid grid-cols-2 gap-4 md:col-span-5">
          <Select label="Facing" value={facing} onChange={(v) => { setPicks(null); setFacing(v); }} options={facings.map((f) => [f, f])} />
          <Select label="Sort" value={sort} onChange={(v) => setSort(v as SortKey)} options={Object.entries(sorts).map(([k, s]) => [k, s.label])} />
        </div>
      </div>

      <div className="grid gap-7 md:grid-cols-12">
        <aside className="hidden self-start md:sticky md:top-9 md:col-span-4 md:block">
          <TowerElevation floors={totalFloors} units={units} match={match} selected={selected?.id} onPick={pick} />
        </aside>

        <div className="flex flex-col gap-5 md:col-span-8">
          {selected && <Detail unit={selected} />}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="label text-muted" aria-live="polite">
              {picks ? `MVP AI picked ${list.length}` : `${list.length} of ${available.length} homes match`}
            </p>
            {(picks || bhk !== "Any" || budget !== MAX || facing !== "Any") && (
              <button type="button" onClick={reset} className="label text-muted underline underline-offset-4 hover:text-fg">Clear filters</button>
            )}
          </div>

          {list.length ? (
            <ul className="flex max-h-[420px] flex-col overflow-y-auto border-t border-rule">
              {list.map((u) => {
                const on = u.id === selected?.id;
                return (
                  <li key={u.id} data-unit={u.id}>
                    <button
                      type="button"
                      onClick={() => pick(u)}
                      aria-pressed={on}
                      className={`grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-rule px-2 py-3 text-left transition-colors duration-300 md:grid-cols-[auto_1fr_1fr_auto] ${on ? "bg-[color-mix(in_srgb,var(--color-amber)_16%,transparent)]" : "hover:bg-[color-mix(in_srgb,var(--fg)_5%,transparent)]"}`}
                    >
                      <span className={`label grid h-6 w-6 place-items-center rounded-base tabular-nums ${on ? "bg-amber text-ink" : "border border-rule"}`}>{u.floor}</span>
                      <span className="flex flex-col">
                        <span>{u.bhk} BHK · {u.area_sqft} sq ft</span>
                        <span className="label text-muted md:hidden">{u.facing} · {u.possession}</span>
                      </span>
                      <span className="label hidden text-muted md:block">{u.facing} · {u.possession}</span>
                      <span className="font-display text-h3 whitespace-nowrap tabular-nums">{formatInr(u.price_inr)}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="flex flex-col items-start gap-3 border border-dashed border-rule p-5">
              <p>No sample home matches this budget yet.</p>
              <Button type="button" variant="secondary" onClick={reset}>Clear filters</Button>
            </div>
          )}
        </div>
      </div>

      <Emi key={selected?.id ?? "none"} price={selected ? Number(selected.price_inr) : undefined} />
    </section>
  );
}

function Detail({ unit }: { unit: Unit }) {
  const price = Number(unit.price_inr);
  const monthly = Number.isFinite(price) ? emi(price * 0.8, 8.5, 20) : 0;
  const facts = [
    ["Area", `${unit.area_sqft} sq ft`],
    ["Facing", unit.facing],
    ["Floor", `${unit.floor} of ${totalFloors}`],
    ["Possession", unit.possession],
  ];
  return (
    <article key={unit.id} className="tag-in flex flex-col gap-5 rounded-base border border-amber p-5">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="label text-muted">{unit.tower} · {unit.id}</p>
          <h3 className="font-display text-h2 leading-none">{unit.bhk} BHK <em>on floor {unit.floor}</em></h3>
        </div>
        {unit.demo && <Tag>Sample listing</Tag>}
      </header>
      <dl className="grid grid-cols-2 gap-x-5 gap-y-3 md:grid-cols-4">
        {facts.map(([k, v]) => (
          <div key={k}>
            <dt className="label text-muted">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap items-end justify-between gap-4 border-t border-rule pt-4">
        <p className="flex flex-col">
          <span className="font-display text-h2 leading-none tabular-nums">{formatInr(unit.price_inr)}</span>
          {monthly > 0 && <span className="label text-muted">≈ ₹{Math.round(monthly).toLocaleString("en-IN")} / month · 20% down, 8.5%, 20 yrs</span>}
        </p>
        <div className="flex flex-wrap gap-3">
          <Button type="button" variant="secondary" onClick={() => window.dispatchEvent(new CustomEvent("concierge:ask", { detail: `Tell me about home ${unit.id}` }))}>
            <Icon name="spark" size={16} /> Ask about it
          </Button>
          <Button type="button" onClick={() => document.getElementById("visit")?.scrollIntoView({ behavior: "smooth" })}>
            Book a visit <Icon name="send" size={16} />
          </Button>
        </div>
      </div>
    </article>
  );
}
