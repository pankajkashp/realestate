"use client";

import { useCallback, useRef, useState } from "react";
import { FrameSection } from "@/components/frames/FrameSection";
import { WordFill } from "@/components/motion/WordFill";
import { useThemeShift } from "@/components/motion/useThemeShift";
import { inside } from "@/lib/story";

export function Inside() {
  const section = useRef<HTMLElement>(null);
  const after = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState(0);

  useThemeShift(section, "dusk", "night", "top 50%", "top top");

  const onProgress = useCallback((p: number) => {
    let idx = 0;
    inside.rooms.forEach((r, i) => {
      if (p >= r.from) idx = i;
    });
    setRoom(idx);
  }, []);

  const current = inside.rooms[room];

  return (
    <>
      <FrameSection id="inside" label="Inside the home" length="420svh" sectionRef={section} onProgress={onProgress}>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(to_top,color-mix(in_srgb,var(--color-ink)_70%,transparent),transparent)]" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1/4 bg-[linear-gradient(to_bottom,color-mix(in_srgb,var(--color-ink)_55%,transparent),transparent)] md:hidden" />
        <div className="mx-auto flex h-full max-w-content flex-col justify-start px-5 pt-16 text-sand md:justify-end md:px-6 md:pt-0 md:pb-9">
          <p className="label text-stone">{inside.eyebrow}</p>
          <p key={current.name} className="tag-in mt-2 font-display text-h2" aria-live="polite">
            {current.name}
          </p>
          <p className="label mt-2 text-stone">
            {String(room + 1).padStart(2, "0")} / {String(inside.rooms.length).padStart(2, "0")}
          </p>
        </div>
      </FrameSection>
      <section ref={after} aria-label="Walk in before you visit" className="mx-auto max-w-content px-5 py-8 md:px-6 md:py-9">
        <WordFill text={inside.statement} className="font-display text-h2 md:max-w-[22ch]" />
      </section>
    </>
  );
}
