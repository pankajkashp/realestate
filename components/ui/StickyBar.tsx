import { site } from "@/lib/site";
import { Icon, type IconName } from "./Icon";

const digits = (v: string) => v.replace(/[^\d]/g, "");

const items = (): { label: string; icon: IconName; href: string; primary?: boolean }[] => [
  { label: "Call", icon: "phone", href: site.phone ? `tel:${site.phone}` : "#visit" },
  { label: "WhatsApp", icon: "chat", href: site.whatsapp ? `https://wa.me/${digits(site.whatsapp)}` : "#visit" },
  { label: "Book Visit", icon: "calendar", href: "#visit", primary: true },
];

export function StickyBar({ className = "" }: { className?: string }) {
  return (
    <nav aria-label="Quick actions" className={`theme-night grid grid-cols-3 border-t border-rule pb-[env(safe-area-inset-bottom)] ${className}`}>
      {items().map((it) => (
        <a
          key={it.label}
          href={it.href}
          className={`label flex h-[var(--space-bar-h)] items-center justify-center gap-2 ${it.primary ? "bg-amber text-ink" : "border-r border-rule text-fg"}`}
        >
          <Icon name={it.icon} size={16} />
          {it.label}
        </a>
      ))}
    </nav>
  );
}
