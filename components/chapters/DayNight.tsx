"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { daynight } from "@/lib/story";
import { themes } from "@/lib/themes";
import { getImage, MOBILE_QUERY } from "@/lib/media";

gsap.registerPlugin(ScrollTrigger);

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const order = [themes.day, themes.dusk, themes.night];
const keys = ["--bg", "--fg", "--muted", "--line"] as const;

const themeAt = (u: number) => {
  const i = Math.min(1, Math.floor(u));
  const p = clamp(u - i);
  return Object.fromEntries(keys.map((k) => [k, gsap.utils.interpolate(order[i][k], order[i + 1][k], p)])) as CSSProperties;
};

const minutesAt = (u: number) => {
  const [a, b, c] = daynight.stops.map((s) => s.minutes);
  return u <= 1 ? a + (b - a) * u : b + (c - b) * (u - 1);
};

const holds = [0.14, 0.43, 0.57, 0.86];

const stageAt = (t: number) => {
  const [a, b, c, d] = holds;
  if (t <= a) return 0;
  if (t <= b) return (t - a) / (b - a);
  if (t <= c) return 1;
  if (t <= d) return 1 + (t - c) / (d - c);
  return 2;
};

const scrollFor = (u: number) => (u <= 0 ? 0 : u >= 2 ? 1 : u === 1 ? 0.5 : u < 1 ? holds[0] + u * (holds[1] - holds[0]) : holds[2] + (u - 1) * (holds[3] - holds[2]));

const clock = (m: number) => {
  const r = Math.round(m / 5) * 5;
  return `${String(Math.floor(r / 60)).padStart(2, "0")}:${String(r % 60).padStart(2, "0")}`;
};

export function DayNight() {
  const section = useRef<HTMLElement>(null);
  const [t, setT] = useState(0);
  const u = stageAt(t);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const root = document.documentElement;
    const paint = (vars: CSSProperties | Record<string, string>) => Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, String(v)));
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        setT(self.progress);
        if (self.isActive) paint(themeAt(stageAt(self.progress)));
      },
      onLeave: () => paint(themes.night),
      onLeaveBack: () => paint(themes.night),
    });
    return () => st.kill();
  }, []);

  const goTo = (value: number, smooth: boolean) => {
    const el = section.current;
    if (!el) return;
    const top = el.offsetTop + (el.offsetHeight - window.innerHeight) * value;
    window.scrollTo({ top, behavior: smooth ? "smooth" : "auto" });
    setT(value);
  };

  const time = clock(minutesAt(u));
  const stop = daynight.stops[Math.min(2, Math.round(u))];

  return (
    <section id="daynight" ref={section} aria-label="Day and night" className="relative" style={{ height: "420svh" }}>
      <div className="sticky top-0 flex h-svh flex-col gap-5 bg-bg px-5 pt-16 pb-[calc(var(--space-bar-h)+var(--space-4))] text-fg md:px-6 md:pb-6" style={themeAt(u)}>
        <header className="mx-auto flex w-full max-w-content flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label text-muted">{daynight.eyebrow}</p>
            <h2 className="font-display text-h2">{daynight.title} <em>{daynight.titleEm}</em></h2>
          </div>
          <p className="font-display text-h2 tabular-nums md:hidden" aria-hidden="true">{time}</p>
        </header>

        <figure className="relative mx-auto w-full max-w-content flex-1 overflow-hidden rounded-base">
          {daynight.stops.map((s, i) => {
            const d = getImage("daynight", s.image, "desktop");
            const m = getImage("daynight", s.image, "mobile");
            const opacity = i === 0 ? 1 : clamp(u - (i - 1));
            return d ? (
              <picture key={s.image}>
                {m && <source media={MOBILE_QUERY} srcSet={m.src} />}
                <img src={d.src} alt={i === 0 ? "The living room with balcony view" : ""} width={d.width} height={d.height} loading="lazy" className="absolute inset-0 h-full w-full object-cover" style={{ opacity }} />
              </picture>
            ) : null;
          })}
          <div
            aria-hidden="true"
            className="absolute bottom-0 h-1/2 w-2/5 mix-blend-soft-light"
            style={{
              left: `${5 + clamp(u / 1.6) * 50}%`,
              opacity: 1 - clamp((u - 1.2) / 0.6),
              background: "radial-gradient(closest-side, var(--color-amber), transparent)",
            }}
          />
          <figcaption className="label absolute bottom-4 left-4 rounded-base bg-[color-mix(in_srgb,var(--color-ink)_60%,transparent)] px-3 py-2 text-sand">{stop.note}</figcaption>
        </figure>

        <div className="mx-auto flex w-full max-w-content flex-col gap-4 md:flex-row md:items-center md:gap-6">
          <p className="hidden font-display text-h2 tabular-nums md:block md:w-[5ch]" aria-hidden="true">{time}</p>
          <div className="flex gap-2">
            {daynight.stops.map((s, i) => (
              <button
                key={s.image}
                onClick={() => goTo(scrollFor(i), true)}
                aria-pressed={Math.round(u) === i}
                className={`label rounded-pill border px-4 py-2 transition-colors duration-300 ${Math.round(u) === i ? "border-fg" : "border-rule text-muted"}`}
              >
                {clock(s.minutes)}
              </button>
            ))}
          </div>
          <label className="flex flex-1 items-center gap-3">
            <span className="sr-only">Time of day</span>
            <input
              type="range"
              min={0}
              max={1000}
              value={Math.round(t * 1000)}
              aria-valuetext={time}
              onChange={(e) => goTo(Number(e.target.value) / 1000, false)}
              className="time-slider w-full"
            />
          </label>
        </div>
      </div>
    </section>
  );
}
