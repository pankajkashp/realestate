"use client";

import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getSequence, frameUrl, MOBILE_QUERY, type SequenceId } from "@/lib/media";
import { FrameCanvas } from "./FrameCanvas";

type Props = {
  id: SequenceId;
  label: string;
  length?: string;
  priority?: boolean;
  onProgress?: (p: number) => void;
  portion?: number;
  sectionRef?: RefObject<HTMLElement | null>;
  className?: string;
  overlap?: boolean;
  children?: ReactNode;
};

export function FrameSection({ id, label, length = "300svh", priority = false, onProgress, portion, sectionRef, className = "", overlap = false, children }: Props) {
  const own = useRef<HTMLElement>(null);
  const ref = sectionRef ?? own;
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    if (!overlap || !el || !ref.current) return;
    const st = ScrollTrigger.create({
      trigger: ref.current,
      start: "top top",
      end: "max",
      onToggle: (self) => (el.style.visibility = self.isActive ? "visible" : "hidden"),
    });
    el.style.visibility = st.isActive ? "visible" : "hidden";
    return () => st.kill();
  }, [overlap, ref]);
  const seq = getSequence(id);
  const desktop = seq.desktop;
  const mobile = seq.mobile ?? desktop;

  return (
    <section ref={ref} id={id} aria-label={label} className={`relative ${overlap ? "-mt-[100svh]" : ""} ${className}`} style={{ height: length }}>
      <div ref={stage} className={`sticky top-0 h-svh w-full overflow-hidden ${overlap ? "invisible" : ""}`}>
        {desktop && mobile && (
          <picture>
            <source media={MOBILE_QUERY} srcSet={frameUrl(mobile, 0)} />
            <img
              src={frameUrl(desktop, 0)}
              alt=""
              fetchPriority={priority ? "high" : "auto"}
              loading={priority ? "eager" : "lazy"}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </picture>
        )}
        <FrameCanvas id={id} trigger={ref} onProgress={onProgress} portion={portion} />
        <div className="relative h-full">{children}</div>
      </div>
    </section>
  );
}
