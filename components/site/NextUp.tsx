import { site } from "@/lib/site";

export function NextUp() {
  return (
    <>
      <section id="visit" aria-label="Coming next" className="mx-auto flex max-w-content flex-col gap-4 border-t border-rule px-5 py-8 md:px-6 md:py-9">
        <p className="label text-muted">Next chapters</p>
        <p className="font-display text-h3">Day / Night · Neighbourhood · Concierge · Visit</p>
        <p className="text-muted">Built in Phases 5 to 7.</p>
      </section>
      <footer className="mx-auto flex max-w-content flex-col gap-2 border-t border-rule px-5 pt-6 pb-[calc(var(--space-bar-h)+var(--space-6))] md:flex-row md:justify-between md:px-6 md:pb-6">
        <p className="label">{site.brand} · Demo project</p>
        <p className="label text-muted">RERA [RERA NUMBER] · [BUILDER NAME]</p>
      </footer>
    </>
  );
}
