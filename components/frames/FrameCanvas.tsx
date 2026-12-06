"use client";

import { useEffect, useRef, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "@/lib/tokens";
import { frameUrl, getSequence, MOBILE_QUERY, type SequenceId } from "@/lib/media";
import { useMediaSet, useReducedMotion } from "./useMediaSet";
import { drawCover, fitCanvas } from "./drawCover";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  id: SequenceId;
  trigger: RefObject<HTMLElement | null>;
  onProgress?: (progress: number) => void;
  portion?: number;
  className?: string;
};

const CONCURRENCY = 6;

const load = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => img.decode().catch(() => undefined).then(() => resolve(img));
    img.onerror = reject;
    img.src = src;
  });

export function FrameCanvas({ id, trigger, onProgress, portion = 1, className = "" }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(onProgress);
  const set = useMediaSet();
  const reduced = useReducedMotion();
  const seq = getSequence(id)[set] ?? getSequence(id).desktop;

  useEffect(() => {
    progressRef.current = onProgress;
  }, [onProgress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = trigger.current;
    if (!canvas || !section || !seq) return;
    const actual = window.matchMedia(MOBILE_QUERY).matches ? "mobile" : "desktop";
    const actualReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (actual !== set || actualReduced !== reduced) return;

    const frames: (HTMLImageElement | undefined)[] = new Array(seq.count);
    const state = { frame: reduced ? seq.count - 1 : 0 };
    let alive = true;

    const nearest = (i: number) => {
      for (let d = 0; d < seq.count; d++) {
        if (frames[i - d]) return frames[i - d];
        if (frames[i + d]) return frames[i + d];
      }
      return undefined;
    };

    const draw = () => {
      const base = Math.floor(state.frame);
      const mix = state.frame - base;
      const a = frames[base];
      const b = frames[base + 1];
      if (a && b && mix > 0.01) {
        drawCover(canvas, a);
        drawCover(canvas, b, mix);
        return;
      }
      const img = nearest(Math.round(state.frame));
      if (img) drawCover(canvas, img);
    };

    const fetchFrame = async (i: number) => {
      if (frames[i]) return;
      try {
        const img = await load(frameUrl(seq, i));
        if (!alive) return;
        frames[i] = img;
        if (Math.abs(Math.round(state.frame) - i) <= 1 || i === 0 || i === seq.count - 1) draw();
      } catch {}
    };

    const loadAll = async () => {
      const queue = Array.from({ length: seq.count }, (_, i) => i);
      const worker = async () => {
        while (alive && queue.length) await fetchFrame(queue.shift()!);
      };
      await Promise.all(Array.from({ length: CONCURRENCY }, worker));
    };

    fitCanvas(canvas);
    fetchFrame(Math.round(state.frame));

    const ro = new ResizeObserver(() => fitCanvas(canvas) && draw());
    ro.observe(canvas);

    if (reduced) {
      progressRef.current?.(1);
      return () => {
        alive = false;
        ro.disconnect();
      };
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          loadAll();
        }
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(section);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: motion.scrub,
        onUpdate: (self) => progressRef.current?.(self.progress),
      },
    });
    tl.to(state, { frame: seq.count - 1, ease: "none", duration: portion, onUpdate: draw });
    if (portion < 1) tl.to({}, { duration: 1 - portion });

    return () => {
      alive = false;
      io.disconnect();
      ro.disconnect();
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [seq, set, reduced, trigger, portion]);

  return <canvas ref={canvasRef} aria-hidden="true" className={`absolute inset-0 h-full w-full ${className}`} />;
}
