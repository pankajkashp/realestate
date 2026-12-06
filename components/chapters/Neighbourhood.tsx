"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { area } from "@/lib/story";
import { useThemeShift } from "@/components/motion/useThemeShift";
import { AreaMap } from "./AreaMap";

export function Neighbourhood() {
  const section = useRef<HTMLElement>(null);
  const map = useRef<SVGSVGElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useThemeShift(section, "night", "dusk", "top 70%", "top 20%");

  useEffect(() => {
    const svg = map.current;
    if (!svg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      tlRef.current = tl;
      tl.fromTo("[data-home]", { scale: 0.4, opacity: 0, transformOrigin: "50% 50%" }, { scale: 1, opacity: 1, duration: 0.5, ease: "power3.out" });
      area.places.forEach((p, i) => {
        const at = 0.3 + i * 0.22;
        tl.fromTo(`[data-route="${p.id}"]`, { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "power2.inOut", duration: 0.9 }, at);
        tl.fromTo(`[data-pin="${p.id}"]`, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, ease: "power3.out", duration: 0.4 }, at + 0.7);
      });
    }, svg);
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          tlRef.current?.play();
        }
      },
      { rootMargin: "0px 0px -25% 0px" },
    );
    io.observe(svg);
    return () => {
      io.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section id="area" ref={section} aria-label="Neighbourhood" className="mx-auto grid max-w-content gap-7 px-5 py-8 md:grid-cols-12 md:px-6 md:py-9">
      <div className="flex flex-col gap-5 md:order-2 md:col-span-5">
        <div>
          <p className="label text-muted">{area.eyebrow}</p>
          <h2 className="font-display text-h2">{area.title} <em>{area.titleEm}</em></h2>
        </div>
        <ol className="flex flex-col">
          {area.places.map((p, i) => (
            <li key={p.id}>
              <button
                onMouseEnter={() => setActive(p.id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(p.id)}
                onBlur={() => setActive(null)}
                onClick={() => setActive(p.id)}
                aria-pressed={active === p.id}
                className={`flex w-full items-baseline justify-between gap-4 border-t border-rule py-4 text-left transition-colors duration-300 ${active === p.id ? "text-fg" : ""}`}
              >
                <span className="flex items-baseline gap-4">
                  <span className="label text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <span className={active === p.id ? "underline decoration-amber decoration-2 underline-offset-8" : ""}>{p.kind}</span>
                </span>
                <span className="label text-muted">{p.distance}</span>
              </button>
            </li>
          ))}
        </ol>
        <p className="label text-muted">{area.note}</p>
      </div>
      <div className="md:order-1 md:col-span-7">
        <AreaMap ref={map} active={active} onPick={setActive} />
      </div>
    </section>
  );
}
