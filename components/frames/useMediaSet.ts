"use client";

import { useSyncExternalStore } from "react";
import { MOBILE_QUERY, type MediaSet } from "@/lib/media";

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

const subscribe = (query: string) => (cb: () => void) => {
  const mq = window.matchMedia(query);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

export function useMediaSet(): MediaSet {
  const mobile = useSyncExternalStore(subscribe(MOBILE_QUERY), () => window.matchMedia(MOBILE_QUERY).matches, () => false);
  return mobile ? "mobile" : "desktop";
}

export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribe(REDUCED_QUERY), () => window.matchMedia(REDUCED_QUERY).matches, () => false);
}
