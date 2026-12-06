"use client";

import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { StickyBar } from "@/components/ui/StickyBar";

export function MobileBar() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: "#tower",
      start: "top bottom",
      onToggle: (self) => setShown(self.isActive || self.progress > 0),
      onUpdate: (self) => setShown(self.progress > 0),
    });
    return () => st.kill();
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 transition-transform duration-500 ease-out-soft md:hidden ${shown ? "translate-y-0" : "translate-y-full"}`}
      aria-hidden={!shown}
      inert={!shown}
    >
      <StickyBar />
    </div>
  );
}
