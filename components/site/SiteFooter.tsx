import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="theme-night">
      <div className="mx-auto flex max-w-content flex-col gap-2 border-t border-rule px-5 pt-6 pb-[calc(var(--space-bar-h)+var(--space-9))] md:flex-row md:justify-between md:px-6 md:pb-6">
        <p className="label">{site.brand} · {site.fullName} · Demo project · Sample listings</p>
        <p className="label text-muted">{site.locality} · {site.builder} · RERA details shared at site visit</p>
      </div>
    </footer>
  );
}
