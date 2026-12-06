import type { Unit } from "@/lib/types";

type Props = { floors: number; units: Unit[]; focusFloor?: number; onPick?: (floor: number) => void };

export function TowerElevation({ floors, units, focusFloor, onPick }: Props) {
  const rows = Array.from({ length: floors }, (_, i) => floors - i);
  const avail = new Set(units.filter((u) => u.status === "available").map((u) => Number(u.floor)));
  return (
    <figure className="flex flex-col gap-3">
      <div className="mx-auto flex w-full max-w-[220px] flex-col gap-[3px] rounded-base border border-rule p-3" role="list" aria-label="Tower floors">
        {rows.map((f) => {
          const glow = f === focusFloor;
          const has = avail.has(f);
          return (
            <button
              key={f}
              type="button"
              role="listitem"
              disabled={!has}
              onClick={() => onPick?.(f)}
              aria-label={`Floor ${f}${has ? ", sample units available" : ""}${glow ? ", selected" : ""}`}
              className={`flex h-[14px] items-center justify-end rounded-[1px] px-1 transition-[background-color,box-shadow] duration-500 ${glow ? "bg-amber shadow-[0_0_24px_var(--color-amber)]" : has ? "bg-[var(--muted)]/40 hover:bg-[var(--muted)]/70" : "bg-[var(--line)]"}`}
            >
              <span className={`label text-[0.5625rem] ${glow ? "text-ink" : "text-muted"}`}>{f}</span>
            </button>
          );
        })}
        <div className="mt-1 h-2 rounded-[1px] bg-[var(--muted)]/60" aria-hidden="true" />
      </div>
      <figcaption className="label text-center text-muted">Floors with sample units are lit</figcaption>
    </figure>
  );
}
