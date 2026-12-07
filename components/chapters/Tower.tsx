"use client";

import { useCallback, useRef } from "react";
import { FrameSection } from "@/components/frames/FrameSection";
import { useThemeShift } from "@/components/motion/useThemeShift";
import { tower } from "@/lib/story";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const range = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const themeEnd = () => `+=${window.innerHeight * 1.6}`;

export function Tower() {
  const section = useRef<HTMLElement>(null);
  const title = useRef<HTMLDivElement>(null);

  useThemeShift(section, "day", "dusk", "top top", themeEnd);

  const onProgress = useCallback((p: number) => {
    const t = title.current;
    if (!t) return;
    const inT = range(p, 0.03, 0.15);
    const outT = range(p, 0.4, 0.55);
    t.style.opacity = String(inT * (1 - outT));
    t.style.transform = `translateY(${(1 - inT) * 24}px)`;
  }, []);

  return (
    <FrameSection id="tower" label="Tower" length="280svh" sectionRef={section} onProgress={onProgress} overlap>
      <div ref={title} className="absolute inset-0 opacity-0">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[60svh] bg-[linear-gradient(to_bottom,color-mix(in_srgb,var(--color-sand)_80%,transparent),transparent)] md:inset-y-0 md:right-auto md:h-full md:w-[55%] md:bg-[linear-gradient(to_right,color-mix(in_srgb,var(--color-sand)_80%,transparent),transparent)]" />
        <div className="relative mx-auto flex h-full max-w-content flex-col px-5 pt-[16svh] text-ink md:px-6">
          <p className="label mb-4 text-umber">{tower.eyebrow}</p>
          <h2 className="font-display text-h2 md:max-w-[14ch]">
            {tower.title} <em>{tower.titleEm}</em>
          </h2>
        </div>
      </div>
    </FrameSection>
  );
}
