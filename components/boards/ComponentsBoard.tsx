import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { UnitCard } from "@/components/ui/UnitCard";
import { StickyBar } from "@/components/ui/StickyBar";
import { ConciergePanel } from "@/components/ui/ConciergePanel";
import type { Unit } from "@/lib/types";

const unit = (id: string, bhk: number, floor: number, facing: string): Unit => ({
  id, tower: "Tower A", floor, bhk, facing,
  area_sqft: "[AREA]", price_inr: "[PRICE]", possession: "[DATE]", status: "available", demo: true,
});

const units = [unit("A-12-03", 2, 12, "East"), unit("A-08-01", 3, 8, "North-East"), unit("A-15-04", 2, 15, "East")];

const messages = [
  { role: "user" as const, text: "2 BHK chahiye, east facing, possession jaldi ho." },
  { role: "assistant" as const, text: "Mil gaye 2 homes. Budget bata dijiye, toh main exact match dikha doon." },
  { role: "user" as const, text: "[BUDGET] tak." },
  { role: "assistant" as const, text: "Tower A, floor 12 best fit hai. Main aapko wahan le chalta hoon." },
];

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-4 border-t border-rule py-5 md:grid-cols-12">
      <p className="label text-muted md:col-span-3">{label}</p>
      <div className="flex flex-wrap items-center gap-4 md:col-span-9">{children}</div>
    </div>
  );
}

export function ComponentsBoard() {
  return (
    <div className="flex flex-col">
      <Row label="Buttons · day">
        <Button>Book a site visit</Button>
        <Button variant="secondary">Talk to Concierge</Button>
      </Row>
      <div className="theme-night -mx-5 px-5 md:-mx-6 md:px-6">
        <Row label="Buttons + chips · night">
          <Button>Book a site visit</Button>
          <Button variant="secondary">Talk to Concierge</Button>
          <Chip active>2 BHK</Chip>
          <Chip>3 BHK</Chip>
          <Chip>East facing</Chip>
        </Row>
      </div>
      <div className="theme-dusk -mx-5 grid gap-5 px-5 py-7 md:-mx-6 md:grid-cols-12 md:px-6">
        <div className="flex flex-col gap-5 md:col-span-7">
          <p className="label text-muted">Unit cards · dusk · active = amber border</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {units.slice(0, 2).map((u, i) => <UnitCard key={u.id} unit={u} active={i === 0} />)}
          </div>
          <p className="label text-muted">Sticky mobile bar · 56 + safe area</p>
          <div className="max-w-[375px] overflow-hidden rounded-base border border-rule">
            <StickyBar />
          </div>
        </div>
        <div className="flex flex-col gap-5 md:col-span-5">
          <p className="label text-muted">Concierge panel · 380 × 560 desktop · full sheet mobile</p>
          <ConciergePanel messages={messages} className="h-[var(--space-panel-h)] w-full max-w-[var(--space-panel-w)]" />
        </div>
      </div>
    </div>
  );
}
