"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { floors } from "@/lib/story";
import { getImage, MOBILE_QUERY } from "@/lib/media";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Chip";
import { Icon } from "@/components/ui/Icon";

gsap.registerPlugin(ScrollTrigger);

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const range = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const STEPS = [0.3, 0.52, 0.74];
const pad = (n: number) => String(n).padStart(2, "0");

export function Floors() {
  const section = useRef<HTMLElement>(null);
  const stack = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      onUpdate: ({ progress: p }) => {
        stack.current?.style.setProperty("--split", String(reduced ? 1 : range(p, 0.08, 0.26)));
        let idx = 0;
        STEPS.forEach((s, i) => {
          if (p >= s) idx = i;
        });
        setActive(idx);
      },
    });
    return () => st.kill();
  }, []);

  const goTo = (i: number) => {
    const el = section.current;
    if (!el) return;
    window.scrollTo({ top: el.offsetTop + (el.offsetHeight - window.innerHeight) * (STEPS[i] + 0.04), behavior: "smooth" });
  };

  const layer = floors.layers[active];

  return (
    <section ref={section} id="floors" aria-label="The building, floor by floor" className="theme-dusk relative" style={{ height: "360svh" }}>
      <div className="sticky top-0 h-svh overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] bg-[size:var(--space-8)_var(--space-8)] opacity-40 [mask-image:radial-gradient(ellipse_at_30%_50%,black,transparent_70%)]" />

        <div className="relative mx-auto grid h-full max-w-content grid-cols-4 content-center gap-5 px-5 pt-8 pb-[calc(var(--space-bar-h)+var(--space-4))] md:grid-cols-12 md:gap-6 md:px-6 md:pt-8 md:pb-5">
          <div ref={stack} className="col-span-4 flex items-center justify-center gap-4 md:col-span-6" style={{ ["--split" as string]: 0 }}>
            <ol aria-hidden="true" className="flex flex-col justify-center">
              {floors.layers.map((l, i) => (
                <li key={l.image} style={{ marginTop: i ? "calc(var(--split) * var(--space-5))" : 0 }} className={`label flex h-[15svh] items-center gap-2 transition-colors duration-500 md:h-[24svh] ${active === i ? "text-amber" : "text-muted"}`}>
                  {pad(i + 1)}
                  <span className={`block h-px transition-[width,background-color] duration-500 ${active === i ? "w-6 bg-amber" : "w-3 bg-[var(--line)]"}`} />
                </li>
              ))}
            </ol>

            <div className="flex flex-col">
              {floors.layers.map((l, i) => {
                const d = getImage("layers", l.image, "desktop");
                const m = getImage("layers", l.image, "mobile");
                const on = active === i;
                return (
                  <button
                    key={l.image}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Show ${l.name}`}
                    aria-pressed={on}
                    className="relative block transition-[transform,filter] duration-500 ease-out-soft"
                    style={{
                      marginTop: i ? `calc(var(--split) * var(--space-5))` : 0,
                      transform: `translateX(${on ? "var(--space-3)" : "0px"})`,
                      filter: on ? "none" : "brightness(0.55) saturate(0.7)",
                    }}
                  >
                    {d && (
                      <picture>
                        {m && <source media={MOBILE_QUERY} srcSet={m.src} />}
                        <img
                          src={d.src}
                          alt={`${l.name} of the tower`}
                          width={d.width}
                          height={d.height}
                          loading="lazy"
                          className="block h-[15svh] w-[24svh] object-cover [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] md:h-[24svh] md:w-[34svh]"
                        />
                      </picture>
                    )}
                    <span aria-hidden="true" className={`absolute top-1/2 left-full hidden h-px bg-amber transition-[width,opacity] duration-500 md:block ${on ? "w-[6vw] opacity-100" : "w-0 opacity-0"}`} />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="col-span-4 flex flex-col gap-4 md:col-span-6 md:border-l md:border-rule md:pl-7">
            <div>
              <p className="label text-muted">{floors.eyebrow}</p>
              <h2 className="hidden font-display text-h3 md:block">
                {floors.title} <em>{floors.titleEm}</em>
              </h2>
            </div>

            <div key={active} className="tag-in flex flex-col gap-2 md:gap-3">
              <p className="flex items-baseline gap-4">
                <span className="font-display text-h2 text-amber tabular-nums">{pad(active + 1)}</span>
                <span className="label text-muted">/ {pad(floors.layers.length)}</span>
              </p>
              <h3 className="font-display text-h3 md:text-h2">{layer.name}</h3>
              <p className="max-w-[44ch] text-muted">{layer.body}</p>
              <ul className="flex flex-wrap gap-2">
                {layer.facts.map((f) => (
                  <li key={f}><Tag>{f}</Tag></li>
                ))}
              </ul>
            </div>

            <div className="flex gap-2" role="tablist" aria-label="Floors">
              {floors.layers.map((l, i) => (
                <button
                  key={l.name}
                  type="button"
                  role="tab"
                  aria-selected={active === i}
                  aria-label={l.name}
                  onClick={() => goTo(i)}
                  className="group flex h-6 flex-1 items-center"
                >
                  <span className={`block h-[2px] w-full transition-colors duration-500 ${active === i ? "bg-amber" : active > i ? "bg-fg" : "bg-[var(--line)] group-hover:bg-muted"}`} />
                </button>
              ))}
            </div>

            <div className="hidden flex-wrap gap-3 md:flex">
              <Button type="button" onClick={() => document.getElementById("units")?.scrollIntoView({ behavior: "smooth" })}>
                {floors.cta} <Icon name="send" size={16} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
