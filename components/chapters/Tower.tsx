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
      const inT = range(p, 0.02, 0.09);
      const outT = range(p, 0.22, 0.29);
      t.style.opacity = String(inT * (1 - outT));
      t.style.transform = `translateY(${(1 - inT) * 24}px)`;
    }
    if (l) {
      l.style.opacity = String(range(p, 0.44, 0.5) * (1 - range(p, 0.94, 0.99)));
      l.style.setProperty("--split", String(range(p, 0.52, 0.62)));
      l.style.visibility = p > 0.43 && p < 0.99 ? "visible" : "hidden";
    }
    setActive(p < 0.62 ? -1 : p < 0.72 ? 0 : p < 0.82 ? 1 : 2);
  }, []);

  return (
    <FrameSection id="tower" label="Tower" length="520svh" portion={0.42} sectionRef={section} onProgress={onProgress} overlap>
      <div ref={title} className="absolute inset-0 opacity-0">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[60svh] bg-[linear-gradient(to_bottom,color-mix(in_srgb,var(--color-sand)_80%,transparent),transparent)] md:inset-y-0 md:right-auto md:h-full md:w-[55%] md:bg-[linear-gradient(to_right,color-mix(in_srgb,var(--color-sand)_80%,transparent),transparent)]" />
        <div className="relative mx-auto flex h-full max-w-content flex-col px-5 pt-[16svh] text-ink md:px-6">
          <p className="label mb-4 text-umber">{tower.eyebrow}</p>
          <h2 className="font-display text-h2 md:max-w-[14ch]">
            {tower.title} <em>{tower.titleEm}</em>
          </h2>
        </div>
      </div>

      <div ref={layers} className="theme-dusk invisible absolute inset-0 opacity-0" style={{ ["--split" as string]: 0 }}>
        <div className="mx-auto grid h-full max-w-content grid-cols-4 content-center gap-5 px-5 md:grid-cols-12 md:px-6">
          <div className="col-span-4 flex flex-col items-center md:col-span-8">
            {tower.layers.map((layer, i) => {
              const d = getImage("layers", layer.image, "desktop");
              const m = getImage("layers", layer.image, "mobile");
              const shift = (i - 1) * 3;
              return (
                <div
                  key={layer.image}
                  className={`w-full max-w-[640px] transition-[filter] duration-500 ${active === i ? "" : "brightness-75"}`}
                  style={{ transform: `translateY(calc(var(--split) * ${shift}svh))` }}
                >
                  {d && (
                    <picture>
                      {m && <source media={MOBILE_QUERY} srcSet={m.src} />}
                      <img src={d.src} alt={`${layer.name} of the tower`} width={d.width} height={d.height} loading="lazy" className="mx-auto block h-[19svh] w-auto max-w-full object-contain [mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)] md:h-[25svh]" />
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
