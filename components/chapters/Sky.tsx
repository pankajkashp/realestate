"use client";

import { useCallback, useRef } from "react";
import { FrameSection } from "@/components/frames/FrameSection";
import { useReveal } from "@/components/motion/useReveal";
import { sky } from "@/lib/story";

const clamp = (v: number) => Math.min(1, Math.max(0, v));

export function Sky() {
  const copy = useRef<HTMLDivElement>(null);
  useReveal(copy, false);

  const onProgress = useCallback((p: number) => {
    const el = copy.current;
    if (!el) return;
    const out = clamp((p - 0.45) / 0.35);
    el.style.opacity = String(1 - out);
    el.style.transform = `translateY(${-out * 48}px)`;
  }, []);

  return (
    <FrameSection id="sky" label="Sky" length="260svh" priority onProgress={onProgress}>
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1/2 bg-[linear-gradient(to_bottom,color-mix(in_srgb,var(--color-sand)_70%,transparent),transparent)] md:hidden" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden h-1/2 bg-[linear-gradient(to_top,color-mix(in_srgb,var(--color-sand)_75%,transparent),transparent)] md:block" />
      <div ref={copy} className="relative mx-auto flex h-full max-w-content flex-col px-5 pt-[18svh] pb-8 text-ink md:justify-end md:px-6 md:pt-0 md:pb-9">
        <p data-reveal className="label mb-5 text-umber">{sky.eyebrow}</p>
        <h1 className="font-display text-display">
          {sky.lines.map((l, i) => (
            <span key={l} className="block overflow-hidden pb-[0.08em]">
              <span data-reveal className="block">{i === 1 ? <em>{l}</em> : l}</span>
            </span>
          ))}
        </h1>
        <p data-reveal className="mt-5 max-w-[40ch] text-umber">{sky.sub}</p>
        <p data-reveal className="label mt-auto self-center text-umber md:hidden">Scroll</p>
      </div>
    </FrameSection>
  );
}
