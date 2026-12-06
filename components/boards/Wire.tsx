import type { Block } from "./wires";

const kinds = {
  media: "items-end justify-end bg-[var(--line)] text-muted",
  text: "items-start border border-dashed border-rule text-fg",
  ui: "items-start border border-rule bg-[var(--bg)] text-fg",
  accent: "items-start bg-amber text-ink",
};

type Props = { blocks: Block[]; cols: number; rows: number; aspect: string; label: string };

export function Wire({ blocks, cols, rows, aspect, label }: Props) {
  return (
    <figure className="flex flex-col gap-2">
      <div
        className="grid gap-1 rounded-base border border-rule p-1"
        style={{ aspectRatio: aspect, gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)` }}
      >
        {blocks.map((b, i) => (
          <div key={i} className={`label flex overflow-hidden rounded-base p-2 text-[0.625rem] ${kinds[b.kind ?? "ui"]}`} style={{ gridArea: b.area }}>
            {b.label}
          </div>
        ))}
      </div>
      <figcaption className="label text-muted">{label}</figcaption>
    </figure>
  );
}
