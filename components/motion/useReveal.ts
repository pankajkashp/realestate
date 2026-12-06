"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "@/lib/tokens";

gsap.registerPlugin(ScrollTrigger);

export function useReveal(ref: RefObject<HTMLElement | null>, onScroll = true) {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-reveal]", {
        y: motion.revealY,
        opacity: 0,
        duration: motion.revealDuration,
        stagger: motion.revealStagger,
        ease: motion.ease,
        scrollTrigger: onScroll ? { trigger: el, start: "top 75%", once: true } : undefined,
      });
    }, el);
    return () => ctx.revert();
  }, [ref, onScroll]);
}
