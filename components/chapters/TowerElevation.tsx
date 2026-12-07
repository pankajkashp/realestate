import type { Unit } from "@/lib/types";

type Props = { floors: number; units: Unit[]; match: Set<string>; selected?: string; onPick: (u: Unit) => void };

const SLOTS = [1, 2, 3, 4];
const slotOf = (u: Unit) => Number(u.id.split("-").pop());

export function TowerElevation({ floors, units, match, selected, onPick }: Props) {
  const rows = Array.from({ length: floors }, (_, i) => floors - i);
  const at = new Map(units.map((u) => [`${u.floor}-${slotOf(u)}`, u]));

  return (
    <figure className="flex flex-col gap-4">
      <div className="mx-auto flex w-full max-w-[300px] flex-col">
        <div aria-hidden="true" className="mx-auto h-3 w-3/4 border-x border-t border-rule" />
        <div className="grid grid-cols-[auto_repeat(4,1fr)] gap-[3px] border border-rule p-3" role="grid" aria-label="Tower, floor by floor">
          <span />
          {SLOTS.map((s) => (
            <span key={s} className="label pb-1 text-center text-muted">{String(s).padStart(2, "0")}</span>
          ))}
          {rows.map((f) => (
            <div key={f} role="row" className="contents">
              <span className="label pr-2 text-right text-muted tabular-nums">{f}</span>
              {SLOTS.map((s) => {
                const u = at.get(`${f}-${s}`);
                if (!u) return <span key={s} role="gridcell" aria-hidden="true" className="h-[14px] bg-[var(--line)] opacity-50" />;
                const on = u.id === selected;
                const open = u.status === "available";
                const hit = open && match.has(u.id);
                const look = on
                  ? "bg-amber shadow-[0_0_18px_var(--color-amber)]"
                  : !open
                    ? "border border-dashed border-muted opacity-60"
                    : hit
                      ? "bg-fg hover:bg-amber"
                      : "bg-muted opacity-40 hover:opacity-70";
                return (
                  <button
                    key={s}
                    type="button"
                    role="gridcell"
                    disabled={!open}
                    onClick={() => onPick(u)}
                    aria-label={`${u.bhk} BHK on floor ${f}, ${u.facing} facing, ${open ? "available" : u.status}${on ? ", selected" : ""}`}
                    aria-selected={on}
                    className={`h-[14px] transition-[background-color,opacity,box-shadow] duration-300 ${look}`}
                  />
                );
              })}
            </div>
          ))}
        </div>
        <div aria-hidden="true" className="h-2 bg-muted opacity-60" />
      </div>
      <figcaption className="flex flex-wrap justify-center gap-4 label text-muted">
        <span className="flex items-center gap-2"><span className="h-3 w-4 bg-fg" />Matches</span>
        <span className="flex items-center gap-2"><span className="h-3 w-4 bg-amber" />Selected</span>
        <span className="flex items-center gap-2"><span className="h-3 w-4 border border-dashed border-muted" />Booked</span>
      </figcaption>
    </figure>
  );
}
