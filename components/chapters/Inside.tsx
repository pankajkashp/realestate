"use client";

import { useCallback, useRef, useState } from "react";
import { FrameSection } from "@/components/frames/FrameSection";
import { useThemeShift } from "@/components/motion/useThemeShift";
import { inside } from "@/lib/story";

const WALK = 0.78;
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const range = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const words = inside.statement.split(" ");

export function Inside() {
  const section = useRef<HTMLElement>(null);
  const tag = useRef<HTMLDivElement>(null);
  const statement = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState(0);

  useThemeShift(section, "dusk", "night", "top 50%", "top top");

  const onProgress = useCallback((p: number) => {
    const walk = p / WALK;
    let idx = 0;
    inside.rooms.forEach((r, i) => {
      if (walk >= r.from) idx = i;
    });
    setRoom(idx);
    const show = range(p, WALK - 0.02, WALK + 0.04);
    if (tag.current) tag.current.style.opacity = String(1 - show);
    const s = statement.current;
    if (s) {
      s.style.opacity = String(show);
      s.style.visibility = show > 0 ? "visible" : "hidden";
      const fill = range(p, WALK + 0.03, 0.97);
      s.querySelectorAll<HTMLElement>("[data-word]").forEach((w, i) => {
        if (fill === 0 && w.style.opacity === "0.22") return;
        w.style.opacity = String(0.22 + 0.78 * clamp(fill * words.length - i));
      });
    }
  }, []);

  const current = inside.rooms[room];

  return (
    <FrameSection id="inside" label="Inside the home" length="520svh" portion={WALK} sectionRef={section} onProgress={onProgress} overlap>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(to_top,color-mix(in_srgb,var(--color-ink)_70%,transparent),transparent)]" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1/4 bg-[linear-gradient(to_bottom,color-mix(in_srgb,var(--color-ink)_55%,transparent),transparent)] md:hidden" />
      <div ref={tag} className="mx-auto flex h-full max-w-content flex-col justify-start px-5 pt-16 text-sand md:justify-end md:px-6 md:pt-0 md:pb-9">
        <p className="label text-stone">{inside.eyebrow}</p>
        <p key={current.name} className="tag-in mt-2 font-display text-h2" aria-live="polite">
          {current.name}
        </p>
        <p className="label mt-2 text-stone">
          {String(room + 1).padStart(2, "0")} / {String(inside.rooms.length).padStart(2, "0")}
        </p>
      </div>
      <div ref={statement} className="invisible absolute inset-0 flex items-center bg-[color-mix(in_srgb,var(--color-ink)_62%,transparent)] opacity-0">
        <p className="mx-auto w-full max-w-content px-5 font-display text-h2 text-sand md:px-6" aria-label={inside.statement}>
          <span className="block md:max-w-[22ch]">
            {words.map((w, i) => (
              <span key={i} data-word aria-hidden="true" style={{ opacity: 0.22 }}>{w} </span>
            ))}
          </span>
        </p>
      </div>
    </FrameSection>
  );
}
