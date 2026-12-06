import { chapters } from "@/lib/chapters";
import { desktopWires, mobileWires } from "./wires";
import { Wire } from "./Wire";

const themeOf = (t: string) => (t.startsWith("sand") ? "day" : t.startsWith("ink") ? "night" : "dusk");

export function ChapterBoard() {
  return (
    <ol className="flex flex-col gap-5">
      {chapters.map((c) => (
        <li key={c.id} className={`theme-${themeOf(c.theme)} grid gap-6 rounded-base border border-rule p-5 md:grid-cols-12`}>
          <div className="flex flex-col gap-3 md:col-span-3">
            <p className="label text-muted">Chapter {String(c.n).padStart(2, "0")} · {c.theme}</p>
            <h3 className="font-display text-h2">{c.name}</h3>
            <dl className="flex flex-col gap-3">
              <div><dt className="label text-muted">Job</dt><dd>{c.job}</dd></div>
              <div><dt className="label text-muted">Scroll motion</dt><dd>{c.motion}</dd></div>
              <div><dt className="label text-muted">Asset</dt><dd>{c.asset}</dd></div>
            </dl>
          </div>
          <div className="flex flex-col gap-3 md:col-span-6">
            <Wire blocks={desktopWires[c.id]} cols={12} rows={6} aspect="16 / 9" label="Desktop 1440" />
            <p className="text-muted">{c.desktop}</p>
          </div>
          <div className="flex flex-col gap-3 md:col-span-3">
            <div className="w-full max-w-[200px]"><Wire blocks={mobileWires[c.id]} cols={4} rows={12} aspect="9 / 19.5" label="Mobile 390" /></div>
            <p className="text-muted">{c.mobile}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
