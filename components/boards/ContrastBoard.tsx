import { tokens } from "@/lib/tokens";
import { contrast } from "@/lib/contrast";

type C = keyof typeof tokens.color;

const pairs: { fg: C; bg: C; use: string; need: number }[] = [
  { fg: "ink", bg: "sand", use: "Body text, day", need: 4.5 },
  { fg: "umber", bg: "sand", use: "Muted text, day", need: 4.5 },
  { fg: "sand", bg: "ink", use: "Body text, night", need: 4.5 },
  { fg: "stone", bg: "ink", use: "Muted text, night", need: 4.5 },
  { fg: "sand", bg: "dusk", use: "Body text, dusk / Concierge", need: 4.5 },
  { fg: "stone", bg: "dusk", use: "Muted text, dusk", need: 4.5 },
  { fg: "ink", bg: "amber", use: "Button label on amber", need: 4.5 },
  { fg: "amber", bg: "ink", use: "Focus ring + active, night", need: 3 },
  { fg: "amber", bg: "dusk", use: "Focus ring + active, dusk", need: 3 },
  { fg: "ink", bg: "sand", use: "Focus ring, day", need: 3 },
  { fg: "amber", bg: "sand", use: "Banned: amber line or text on sand", need: 3 },
];

export function ContrastBoard() {
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {pairs.map((p) => {
        const ratio = contrast(tokens.color[p.fg], tokens.color[p.bg]);
        const pass = ratio >= p.need;
        return (
          <li key={p.use} className="flex overflow-hidden rounded-base border border-rule">
            <div className="grid w-24 shrink-0 place-items-center font-display text-h3" style={{ background: `var(--color-${p.bg})`, color: `var(--color-${p.fg})` }}>
              Aa
            </div>
            <div className="flex flex-1 flex-col gap-1 p-4">
              <p className="label">{p.fg} on {p.bg}</p>
              <p className="text-muted">{p.use}</p>
              <p className="label">
                {ratio}:1 · needs {p.need} · <span className={pass ? "" : "line-through"}>{pass ? "Pass" : "Fail"}</span>
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
