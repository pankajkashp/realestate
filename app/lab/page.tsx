import type { Metadata } from "next";
import { LabSequence } from "@/components/lab/LabSequence";

export const metadata: Metadata = { title: "Frame lab", robots: { index: false } };

export default function Lab() {
  return (
    <main>
      <section className="theme-day mx-auto flex max-w-content flex-col gap-4 px-5 py-8 md:px-6 md:py-9">
        <p className="label text-muted">Phase 3 · Frame lab</p>
        <h1 className="font-display text-h2">Scroll to scrub. Poster frame shows first.</h1>
      </section>
      <LabSequence id="sky" priority />
      <LabSequence id="tower" />
      <LabSequence id="inside" />
      <section className="theme-night px-5 py-9">
        <p className="label">End of lab</p>
      </section>
    </main>
  );
}
