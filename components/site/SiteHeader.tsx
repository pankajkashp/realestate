import { site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-[linear-gradient(to_bottom,var(--bg)_35%,transparent)] text-fg">
      <div className="mx-auto flex max-w-content items-center justify-between px-5 py-4 md:px-6">
        <a href="#sky" className="flex items-center gap-3" aria-label={`${site.brand}, ${site.fullName}`}>
          <span className="font-display text-h3 leading-none">{site.brand}</span>
          <span className="label hidden text-muted sm:inline">{site.fullName}</span>
        </a>
        <span className="label hidden text-muted md:inline">{site.locality} · Demo project</span>
        <a href="#visit" className="label hidden h-10 items-center rounded-base bg-amber px-5 text-ink md:inline-flex">
          Book a site visit
        </a>
      </div>
    </header>
  );
}
