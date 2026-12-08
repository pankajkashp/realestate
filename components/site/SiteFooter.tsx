import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="theme-night">
      <div className="mx-auto flex max-w-content flex-col gap-6 border-t border-rule px-5 pt-6 pb-[calc(var(--space-bar-h)+var(--space-9))] md:flex-row md:items-center md:gap-8 md:px-6 md:pb-8">
        <p className="label max-w-[23rem] leading-relaxed">
          {site.brand} · {site.fullName} · Demo project · Sample listings
        </p>
        <span aria-hidden="true" className="hidden h-8 w-px shrink-0 bg-rule md:block" />
        <p className="label max-w-[23rem] leading-relaxed text-muted">
          {site.locality} · {site.builder} · RERA details shared at site visit
        </p>
        <div className="md:ml-auto">
          <p className="label text-muted">Crafted &amp; Developed by</p>
          <p className="mt-1 font-display text-[1.75rem] leading-none italic text-amber">Pankaj.</p>
        </div>
      </div>
    </footer>
  );
}
