import { SiteHeader } from "@/components/site/SiteHeader";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { MobileBar } from "@/components/site/MobileBar";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Preloader } from "@/components/site/Preloader";
import { Units } from "@/components/chapters/Units";
import { Visit } from "@/components/chapters/Visit";
import { Concierge } from "@/components/concierge/Concierge";
import { Sky } from "@/components/chapters/Sky";
import { Tower } from "@/components/chapters/Tower";
import { Inside } from "@/components/chapters/Inside";
import { Floors } from "@/components/chapters/Floors";
import { DayNight } from "@/components/chapters/DayNight";
import { Neighbourhood } from "@/components/chapters/Neighbourhood";

export default function Home() {
  return (
    <>
      <a href="#main" className="label sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-base focus:bg-amber focus:px-4 focus:py-3 focus:text-ink">
        Skip to content
      </a>
      <Preloader />
      <ScrollProgress />
      <SiteHeader />
      <main id="main">
        <Sky />
        <Tower />
        <Inside />
        <Floors />
        <DayNight />
        <Neighbourhood />
        <Units />
        <Visit />
      </main>
      <SiteFooter />
      <MobileBar />
      <Concierge />
    </>
  );
}
