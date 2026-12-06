"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FrameSection } from "@/components/frames/FrameSection";
import { useThemeShift } from "@/components/motion/useThemeShift";
import { tower } from "@/lib/story";
import { getImage, MOBILE_QUERY } from "@/lib/media";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const range = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const themeEnd = () => `+=${window.innerHeight * 1.6}`;

export function Tower() {
  const section = useRef<HTMLElement>(null);
  const title = useRef<HTMLDivElement>(null);
  const layers = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const ol = list.current;
    const li = active >= 0 ? (ol?.children[active] as HTMLElement | undefined) : undefined;
    if (ol && li && ol.scrollWidth > ol.clientWidth) ol.scrollTo({ left: li.offsetLeft - 20, behavior: "smooth" });
  }, [active]);

  useThemeShift(section, "day", "dusk", "top top", themeEnd);

  const onProgress = useCallback((p: number) => {
    const t = title.current;
    const l = layers.current;
    if (t) {
      const inT = range(p, 0.02, 0.12);
      const outT = range(p, 0.42, 0.52);
      t.style.opacity = String(inT * (1 - outT));
      t.style.transform = `translateY(${(1 - inT) * 24}px)`;
    }
    if (l) {
      l.style.opacity = String(range(p, 0.56, 0.66));
      l.style.setProperty("--split", String(range(p, 0.64, 0.9)));
      l.style.visibility = p > 0.55 ? "visible" : "hidden";
    }
    setActive(p < 0.68 ? -1 : p < 0.76 ? 0 : p < 0.84 ? 1 : 2);
  }, []);

  return (
    <FrameSection id="tower" label="Tower" length="360svh" portion={0.6} sectionRef={section} onProgress={onProgress}>
      <div ref={title} className="mx-auto flex h-full max-w-content flex-col px-5 pt-[16svh] text-ink opacity-0 md:px-6">
        <p className="label mb-4 text-umber">{tower.eyebrow}</p>
        <h2 className="font-display text-h2 md:max-w-[14ch]">
          {tower.title} <em>{tower.titleEm}</em>
        </h2>
      </div>

      <div ref={layers} className="theme-dusk invisible absolute inset-0 opacity-0" style={{ ["--split" as string]: 0 }}>
        <div className="mx-auto grid h-full max-w-content grid-cols-4 content-center gap-5 px-5 md:grid-cols-12 md:px-6">
          <div className="col-span-4 flex flex-col items-center md:col-span-8">
            {tower.layers.map((layer, i) => {
              const d = getImage("layers", layer.image, "desktop");
              const m = getImage("layers", layer.image, "mobile");
              const shift = (i - 1) * 4;
              return (
                <div
                  key={layer.image}
                  className={`w-full max-w-[640px] transition-[filter] duration-500 ${active === i ? "" : "brightness-75"}`}
                  style={{ transform: `translateY(calc(var(--split) * ${shift}svh))` }}
                >
                  {d && (
                    <picture>
                      {m && <source media={MOBILE_QUERY} srcSet={m.src} />}
                      <img src={d.src} alt={`${layer.name} of the tower`} width={d.width} height={d.height} loading="lazy" className="h-[18svh] w-full rounded-base object-cover md:h-[22svh]" />
                    </picture>
                  )}
                </div>
              );
            })}
          </div>
          <ol ref={list} className="col-span-4 flex gap-3 overflow-x-auto md:flex-col md:gap-0">
            {tower.layers.map((layer, i) => (
              <li
                key={layer.name}
                className={`shrink-0 rounded-pill border px-4 py-2 transition-[opacity,border-color] duration-500 md:rounded-none md:border-0 md:border-t md:px-0 md:py-5 ${active >= i ? "opacity-100" : "opacity-30"} ${active === i ? "border-amber" : "border-rule"}`}
              >
                <p className="label">{String(i + 1).padStart(2, "0")} · {layer.name}</p>
                <p className="label mt-2 hidden text-muted md:block">{layer.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </FrameSection>
  );
}
