"use client";

import { useRef, type ReactNode, type RefObject } from "react";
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
  children?: ReactNode;
};

export function FrameSection({ id, label, length = "300svh", priority = false, onProgress, portion, sectionRef, className = "", children }: Props) {
  const own = useRef<HTMLElement>(null);
  const ref = sectionRef ?? own;
  const seq = getSequence(id);
  const desktop = seq.desktop;
  const mobile = seq.mobile ?? desktop;

  return (
    <section ref={ref} id={id} aria-label={label} className={`relative ${className}`} style={{ height: length }}>
      <div className="sticky top-0 h-svh w-full overflow-hidden">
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
