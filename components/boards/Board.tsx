import type { ReactNode } from "react";

type Props = { n: string; title: string; note?: string; theme?: "day" | "dusk" | "night"; children: ReactNode };

export function Board({ n, title, note, theme = "day", children }: Props) {
  return (
    <section className={`theme-${theme} border-t border-rule`}>
      <div className="mx-auto flex max-w-content flex-col gap-7 px-5 py-8 md:px-6 md:py-9">
        <header className="grid gap-3 md:grid-cols-12">
          <p className="label text-muted md:col-span-2">Board {n}</p>
          <div className="md:col-span-10">
            <h2 className="font-display text-h2">{title}</h2>
            {note && <p className="mt-3 max-w-[60ch] text-muted">{note}</p>}
          </div>
        </header>
        {children}
      </div>
    </section>
  );
}
