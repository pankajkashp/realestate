import { tokens } from "@/lib/tokens";

const rows = [
  { role: "Display", spec: `Instrument Serif · ${tokens.type.display} / ${tokens.type["display-lh"]}`, el: <p className="font-display text-display">Your next <em>address</em>.</p> },
  { role: "H2", spec: `Instrument Serif · ${tokens.type.h2} / ${tokens.type["h2-lh"]}`, el: <p className="font-display text-h2">Pick the light you wake up to.</p> },
  { role: "H3", spec: `Instrument Serif · ${tokens.type.h3}`, el: <p className="font-display text-h3">2 BHK · Tower A</p> },
  { role: "Body", spec: `Schibsted Grotesk 400 · ${tokens.type.body} / ${tokens.type["body-lh"]}`, el: <p className="max-w-[60ch]">Tell the Concierge your budget and what matters. It shows matching homes and books the visit.</p> },
  { role: "Label", spec: `DM Mono · ${tokens.type.label} · ${tokens.type["label-tracking"]}`, el: <p className="label">Floor 12 · East facing · Sample listing</p> },
];

export function TypeBoard() {
  return (
    <ul className="flex flex-col">
      {rows.map((r) => (
        <li key={r.role} className="grid gap-3 border-t border-rule py-5 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="label">{r.role}</p>
            <p className="label text-muted">{r.spec}</p>
          </div>
          <div className="min-w-0 md:col-span-9">{r.el}</div>
        </li>
      ))}
    </ul>
  );
}
