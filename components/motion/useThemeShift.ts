"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { themes, type ThemeName } from "@/lib/themes";

gsap.registerPlugin(ScrollTrigger);

type Pos = string | (() => string);

export function useThemeShift(ref: RefObject<HTMLElement | null>, from: ThemeName, to: ThemeName, start: Pos = "top 60%", end: Pos = "top top") {
  useEffect(() => {
    const el = ref.current;
    if (!el || from === to) return;
    const root = document.documentElement;
    const tween = gsap.fromTo(root, { ...themes[from] }, {
      ...themes[to],
      ease: "none",
      immediateRender: false,
      scrollTrigger: { trigger: el, start, end, scrub: true },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [ref, from, to, start, end]);
}
