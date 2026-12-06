import type { ComponentProps, ReactNode } from "react";

type Props = ComponentProps<"button"> & { active?: boolean };

export function Chip({ active = false, className = "", ...rest }: Props) {
  const state = active ? "border-amber bg-amber text-ink" : "border-rule text-fg hover:border-fg";
  return <button aria-pressed={active} className={`label rounded-pill border px-4 py-2 transition-colors duration-300 ease-out-soft ${state} ${className}`} {...rest} />;
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="label inline-block whitespace-nowrap rounded-pill border border-rule px-3 py-1 text-muted">{children}</span>;
}
