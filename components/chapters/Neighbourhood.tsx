"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { area } from "@/lib/story";
import { site } from "@/lib/site";
import { Icon, paths, type IconName } from "@/components/ui/Icon";
import { useThemeShift } from "@/components/motion/useThemeShift";

gsap.registerPlugin(ScrollTrigger);

const C = 300;
const RINGS = [100, 180, 260];
const START = 0.12;
const iconPath = (name: IconName) => paths[name];
const pad = (n: number) => String(n).padStart(2, "0");
const spot = (angle: number, ring: number) => {
  const a = (angle * Math.PI) / 180;
  const r = RINGS[ring - 1];
  return { x: C + Math.cos(a) * r, y: C + Math.sin(a) * r };
};
const places = area.places.map((p) => ({ ...p, ...spot(p.angle, p.ring) }));

export function Neighbourhood() {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(-1);
  const [reveal, setReveal] = useState(0);

  useThemeShift(section, "night", "dusk", "top 70%", "top 20%");

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      onUpdate: ({ progress: p }) => {
        setReveal(reduced ? 1 : Math.min(1, p / START));
        setActive(p < START ? -1 : Math.min(places.length - 1, Math.floor(((p - START) / (1 - START)) * places.length)));
      },
    });
    return () => st.kill();
  }, []);

  const goTo = (i: number) => {
    const el = section.current;
    if (!el) return;
    const p = START + ((i + 0.5) / places.length) * (1 - START);
    window.scrollTo({ top: el.offsetTop + (el.offsetHeight - window.innerHeight) * p, behavior: "smooth" });
  };

  const current = places[active];

  return (
    <section ref={section} id="area" aria-label="Neighbourhood" className="relative" style={{ height: "380svh" }}>
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="mx-auto grid h-full max-w-content grid-cols-4 content-center gap-5 px-5 pt-8 pb-[calc(var(--space-bar-h)+var(--space-4))] md:grid-cols-12 md:gap-7 md:px-6 md:pb-5">
          <div className="col-span-4 flex items-center justify-center md:col-span-6">
            <svg viewBox="0 0 600 600" role="img" aria-label={`${site.brand} at the centre with ${places.length} nearby places`} className="h-auto max-h-[44svh] w-full md:max-h-[78svh]">
              {RINGS.map((r, i) => (
                <g key={r} style={{ opacity: Math.min(1, Math.max(0, reveal * 3 - i)), transition: "opacity 300ms" }}>
                  <circle cx={C} cy={C} r={r} fill="none" stroke="var(--line)" strokeWidth="1.5" strokeDasharray="3 7" />
                  <text x={C} y={C - r - 8} textAnchor="middle" fontSize="12" letterSpacing="2" fill="var(--muted)" fontFamily="var(--font-mono)">{area.rings[i]}</text>
                </g>
              ))}

              {places.map((p, i) => (
                <line
                  key={p.id}
                  x1={C}
                  y1={C}
                  x2={p.x}
                  y2={p.y}
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset={active === i ? 0 : 1}
                  stroke="var(--color-amber)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className="transition-[stroke-dashoffset] duration-700 ease-out"
                />
              ))}

              {places.map((p, i) => {
                const on = active === i;
                const seen = active >= i;
                const below = p.y > C;
                return (
                  <g
                    key={p.id}
                    onClick={() => goTo(i)}
                    className="cursor-pointer"
                    style={{ opacity: reveal >= 1 ? 1 : 0, transition: `opacity 400ms ${i * 80}ms` }}
                  >
                    <circle cx={p.x} cy={p.y} r={on ? 32 : 26} fill={on ? "var(--color-amber)" : "var(--bg)"} stroke={seen ? "var(--color-amber)" : "var(--muted)"} strokeWidth="2" className="transition-all duration-500" />
                    <g transform={`translate(${p.x - 12} ${p.y - 12})`} color={on ? "var(--color-ink)" : "var(--fg)"}>
                      <path d={iconPath(p.icon)} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
                    </g>
                    <text
                      x={p.x}
                      y={below ? p.y + 52 : p.y - 42}
                      textAnchor="middle"
                      fontSize="14"
                      letterSpacing="1.5"
                      fill={on ? "var(--color-amber)" : "var(--fg)"}
                      fontFamily="var(--font-mono)"
                    >
                      {p.short.toUpperCase()}
                    </text>
                  </g>
                );
              })}

              <g>
                <rect x={C - 30} y={C - 30} width="60" height="60" rx="6" fill="var(--color-amber)" />
                <g transform={`translate(${C - 18} ${C - 18}) scale(1.5)`} color="var(--color-ink)">
                  <path d={iconPath("building")} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" />
                </g>
                <text x={C} y={C + 52} textAnchor="middle" fontSize="16" letterSpacing="3" fill="var(--color-amber)" fontFamily="var(--font-mono)">{site.brand}</text>
              </g>
            </svg>
          </div>

          <div className="col-span-4 flex flex-col gap-4 md:col-span-6">
            <div>
              <p className="label text-muted">{area.eyebrow}</p>
              <h2 className="font-display text-h3 xl:text-h2">{area.title} <em>{area.titleEm}</em></h2>
            </div>

            <ol className="hidden flex-col md:flex">
              {places.map((p, i) => {
                const on = active === i;
                return (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      aria-pressed={on}
                      className={`grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 border-t border-rule py-2 text-left transition-colors duration-300 ${on ? "text-fg" : active > i ? "text-fg/80" : "text-muted"}`}
                    >
                      <span className={`grid h-6 w-6 place-items-center rounded-pill border transition-colors duration-300 ${on ? "border-amber bg-amber text-ink" : "border-rule"}`}>
                        <Icon name={p.icon} size={16} />
                      </span>
                      <span className="flex flex-col">
                        <span className={`transition-colors ${on ? "text-amber" : ""}`}>{p.kind}</span>
                        {on && <span className="tag-in text-muted">{p.note}</span>}
                      </span>
                      <span className="label whitespace-nowrap text-muted">{p.distance} · {p.time}</span>
                    </button>
                  </li>
                );
              })}
            </ol>

            {current ? (
              <div key={current.id} className="tag-in flex items-start gap-4 border-t border-rule pt-4 md:hidden">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-pill bg-amber text-ink">
                  <Icon name={current.icon} size={16} />
                </span>
                <div className="flex flex-col gap-1">
                  <p className="label text-muted">{pad(active + 1)} / {pad(places.length)}</p>
                  <p className="font-display text-h3">{current.kind}</p>
                  <p className="text-muted">{current.note}</p>
                  <p className="label text-muted">{current.distance} · {current.time}</p>
                </div>
              </div>
            ) : (
              <p className="label text-muted md:hidden">Scroll to explore</p>
            )}

            <p className="label text-muted">{area.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
