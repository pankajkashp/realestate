"use client";

import { useEffect, useState } from "react";
import { frameUrl, getSequence, MOBILE_QUERY } from "@/lib/media";
import { site } from "@/lib/site";

const WARM = 12;
const MIN_MS = 1200;
const MAX_MS = 3500;
const LIGHTS_MS = 900;
const FLOORS = 14;
const TOP = 34;
const STEP = 10;

const floorY = (i: number) => TOP + i * STEP;

const lines = [
  "M6 186 H134",
  "M16 186 V172 H124 V186",
  "M22 172 V164 M118 172 V164",
  `M40 172 V${TOP} H100 V172`,
  `M66 ${TOP} V172 M70 ${TOP} V172 M74 ${TOP} V172`,
  ...Array.from({ length: FLOORS - 1 }, (_, i) => `M34 ${floorY(i + 1)} H106`),
  `M40 ${TOP} V26 H100 V${TOP}`,
  "M46 26 a4 4 0 0 1 8 0 M58 26 a5 5 0 0 1 10 0 M84 26 a4 4 0 0 1 8 0",
  "M58 172 V156 H82 V172",
];

export function Preloader() {
  const [count, setCount] = useState(0);
  const [lit, setLit] = useState(false);
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const seq = getSequence("sky");
    const set = (window.matchMedia(MOBILE_QUERY).matches ? seq.mobile : seq.desktop) ?? seq.desktop;
    const start = performance.now();
    let loaded = 0;
    let closed = false;
    const timers: number[] = [];
    const total = set ? Math.min(WARM, set.count) : 0;
    const finish = () => {
      if (closed) return;
      closed = true;
      const wait = Math.max(0, MIN_MS - (performance.now() - start));
      timers.push(window.setTimeout(() => {
        setCount(WARM);
        setLit(true);
      }, wait));
      timers.push(window.setTimeout(() => setDone(true), wait + LIGHTS_MS));
    };
    if (!set || total === 0) finish();
    else
      Array.from({ length: total }, (_, i) => {
        const img = new Image();
        img.onload = img.onerror = () => {
          loaded += 1;
          setCount(Math.round((loaded / total) * WARM));
          if (loaded >= total) finish();
        };
        img.src = frameUrl(set, Math.round((i * (set.count - 1)) / Math.max(1, total - 1)));
      });
    timers.push(window.setTimeout(finish, MAX_MS));
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, []);

  if (gone) return null;

  const progress = count / WARM;
  const sky = getSequence("sky");
  const d = sky.desktop;
  const m = sky.mobile ?? d;

  return (
    <div
      aria-hidden="true"
      onTransitionEnd={(e) => e.target === e.currentTarget && done && setGone(true)}
      className={`preloader fixed inset-0 z-[60] flex flex-col items-center justify-center gap-5 bg-sand transition-opacity duration-700 ${done ? "pointer-events-none opacity-0" : "opacity-100"}`}
    >
      {d && m && (
        <picture>
          <source media={MOBILE_QUERY} srcSet={frameUrl(m, 0)} />
          <img src={frameUrl(d, 0)} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        </picture>
      )}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--color-sand)_70%,transparent),transparent_75%)]" />
      <svg viewBox="0 0 140 192" className={`relative h-[30svh] w-auto transition-transform duration-700 ease-out ${done ? "scale-105" : "scale-100"}`}>
        {Array.from({ length: FLOORS }, (_, i) => {
          const row = FLOORS - 1 - i;
          return [44, 78].map((x) => (
            <rect
              key={`${i}-${x}`}
              x={x}
              y={floorY(i) + 2}
              width="18"
              height={STEP - 4}
              fill="var(--color-amber)"
              opacity={lit ? 0.9 : 0}
              className="transition-opacity duration-300"
              style={{ transitionDelay: `${row * 45}ms` }}
            />
          ));
        })}
        {lines.map((d, k) => {
          const from = (k / lines.length) * 0.75;
          const t = Math.min(1, Math.max(0, (progress - from) / 0.25));
          return (
            <path
              key={k}
              d={d}
              pathLength={1}
              fill="none"
              stroke="var(--color-ink)"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeDasharray="1"
              strokeDashoffset={1 - t}
              opacity={0.85}
              className="transition-[stroke-dashoffset] duration-500 ease-out"
            />
          );
        })}
      </svg>
      <div className="relative flex flex-col items-center gap-2">
        <p className="font-display text-h2 leading-none text-ink">{site.brand}</p>
        <p className="label tracking-[0.3em] text-umber">{site.fullName}</p>
      </div>
    </div>
  );
}
