import type { Metadata } from "next";
import { site } from "@/lib/site";
import { Board } from "@/components/boards/Board";
import { TypeBoard } from "@/components/boards/TypeBoard";
import { ContrastBoard } from "@/components/boards/ContrastBoard";
import { ComponentsBoard } from "@/components/boards/ComponentsBoard";
import { ChapterBoard } from "@/components/boards/ChapterBoard";

export const metadata: Metadata = { title: `${site.brand} · Design boards`, robots: { index: false } };

export default function Boards() {
  return (
    <main>
      <header className="theme-day mx-auto flex max-w-content flex-col gap-4 px-5 py-8 md:px-6 md:py-9">
        <p className="label text-muted">{site.brand} · Phase 2 · Design system + canvas</p>
        <h1 className="font-display text-display">Quiet light, <em>one accent</em>.</h1>
        <p className="max-w-[60ch] text-muted">Every value on this page comes from DESIGN.md through generated tokens. Amber is the only accent and never sits as text on sand.</p>
      </header>
      <Board n="01" title="Type scale" note="Serif carries emotion, grotesk carries facts, mono carries data.">
        <TypeBoard />
      </Board>
      <Board n="02" title="Color pairs and contrast" note="Ratios are computed live from tokens. Body needs 4.5, large text and focus rings need 3.">
        <ContrastBoard />
      </Board>
      <Board n="03" title="Components" note="Flat, 2px radius, 1px rules, no shadows, no glass.">
        <ComponentsBoard />
      </Board>
      <Board n="04" title="Seven chapters, desktop and mobile" note="Each chapter has one job and one scroll motion. Mobile layouts are rearranged, not shrunk." theme="night">
        <ChapterBoard />
      </Board>
    </main>
  );
}
