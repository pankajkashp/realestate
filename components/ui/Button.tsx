import type { ComponentProps } from "react";

type Props = ComponentProps<"button"> & { variant?: "primary" | "secondary" };

const base = "label inline-flex h-[var(--space-btn-h)] items-center justify-center gap-3 rounded-base px-6 transition-[background-color,border-color] duration-300 ease-out-soft disabled:opacity-50";

const variants = {
  primary: "bg-amber text-ink hover:bg-[color-mix(in_srgb,var(--color-amber),var(--color-sand)_12%)]",
  secondary: "border border-rule text-fg hover:border-fg",
};

export function Button({ variant = "primary", className = "", ...rest }: Props) {
  return <button className={`${base} ${variants[variant]} ${className}`} {...rest} />;
}
