"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { motion } from "@/lib/tokens";

export function useReveal(ref: RefObject<HTMLElement | null>, onScroll = true) {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = el.querySelectorAll("[data-reveal]");
    if (!targets.length) return;
    const tween = gsap.from(targets, {
      y: motion.revealY,
      opacity: 0,
      duration: motion.revealDuration,
      stagger: motion.revealStagger,
      ease: motion.ease,
      paused: onScroll,
    });
    if (!onScroll) return () => void tween.revert();
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          tween.play();
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      tween.revert();
    };
  }, [ref, onScroll]);
}
