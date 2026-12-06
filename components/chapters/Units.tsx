"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { units, totalFloors } from "@/lib/units";
import { onUi, emitUi } from "@/lib/events";
import { UnitCard } from "@/components/ui/UnitCard";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { TowerElevation } from "./TowerElevation";
import { Emi } from "./Emi";

const available = units.filter((u) => u.status === "available");
const tabs = [
  { key: "all", label: "All" },
  { key: "2", label: "2 BHK" },
  { key: "3", label: "3 BHK" },
] as const;

export function Units() {
  const section = useRef<HTMLElement>(null);
  const [tab, setTab] = useState<(typeof tabs)[number]["key"]>("all");
  const [picks, setPicks] = useState<string[] | null>(null);
  const [focus, setFocus] = useState<string | null>(null);
  const [more, setMore] = useState(false);

  useEffect(
    () =>
      onUi((e) => {
        if (e.type === "show_units" && e.unit_ids.length) {
          setPicks(e.unit_ids);
          setTab("all");
        }
        if (e.type === "focus_unit") {
          setFocus(e.unit_id);
          requestAnimationFrame(() => {
            section.current?.scrollIntoView({ behavior: "smooth", block: "start" });
            section.current?.querySelector(`[data-unit="${e.unit_id}"]`)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
          });
        }
      }),
    [],
  );

  const list = useMemo(() => {
    if (picks) return picks.map((id) => units.find((u) => u.id === id)!).filter(Boolean);
    return available.filter((u) => tab === "all" || String(u.bhk) === tab);
  }, [picks, tab]);

  const shown = picks || more ? list : list.slice(0, 6);
  const focused = units.find((u) => u.id === focus);

  const select = (id: string, floor: number) => emitUi({ type: "focus_unit", unit_id: id, floor });

  return (
    <section id="units" ref={section} aria-label="Homes and Concierge" className="mx-auto flex max-w-content scroll-mt-16 flex-col gap-7 px-5 py-8 md:px-6 md:py-9">
      <header className="grid gap-5 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <p className="label text-muted">Homes · sample listings</p>
          <h2 className="font-display text-h2">Tell me what you need. <em>I will find it and show you.</em></h2>
        </div>
        <div className="md:col-span-4 md:justify-self-end">
          <Button type="button" onClick={() => window.dispatchEvent(new Event("concierge:open"))}>Ask Concierge</Button>
        </div>
      </header>

      <div className="flex gap-3 overflow-x-auto pb-1" role="group" aria-label="Filter homes">
        {picks ? (
          <>
            <Chip active>Concierge picks · {picks.length}</Chip>
            <Chip onClick={() => setPicks(null)}>Show all</Chip>
          </>
        ) : (
          tabs.map((t) => (
            <Chip key={t.key} active={tab === t.key} onClick={() => setTab(t.key)}>
              {t.label}
            </Chip>
          ))
        )}
      </div>

      <div className="grid gap-7 md:grid-cols-12">
        <div className="flex flex-col gap-5 md:col-span-9">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((u) => (
              <UnitCard key={u.id} unit={u} active={u.id === focus} onSelect={() => select(u.id, Number(u.floor))} />
            ))}
          </div>
          {!picks && list.length > 6 && (
            <Button type="button" variant="secondary" className="self-start" onClick={() => setMore((v) => !v)}>
              {more ? "Show fewer" : `Show all ${list.length}`}
            </Button>
          )}
        </div>
        <aside className="md:col-span-3">
          <TowerElevation
            floors={totalFloors}
            units={units}
            focusFloor={focused ? Number(focused.floor) : undefined}
            onPick={(f) => {
              const u = available.find((x) => Number(x.floor) === f);
              if (u) select(u.id, f);
            }}
          />
        </aside>
      </div>

      <Emi key={focused?.id ?? "none"} price={focused ? Number(focused.price_inr) : undefined} />
    </section>
  );
}
