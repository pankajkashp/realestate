import { SiteHeader } from "@/components/site/SiteHeader";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { MobileBar } from "@/components/site/MobileBar";
import { NextUp } from "@/components/site/NextUp";
import { Sky } from "@/components/chapters/Sky";
import { Tower } from "@/components/chapters/Tower";
import { Inside } from "@/components/chapters/Inside";

export default function Home() {
  return (
    <>
      <a href="#main" className="label sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-base focus:bg-amber focus:px-4 focus:py-3 focus:text-ink">
        Skip to content
      </a>
      <ScrollProgress />
      <SiteHeader />
      <main id="main">
        <Sky />
        <Tower />
        <Inside />
        <NextUp />
      </main>
      <MobileBar />
    </>
  );
}
