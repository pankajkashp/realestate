"use client";

import { useState } from "react";
import { FrameSection } from "@/components/frames/FrameSection";
import { getSequence, type SequenceId } from "@/lib/media";

export function LabSequence({ id, priority = false }: { id: SequenceId; priority?: boolean }) {
  const [p, setP] = useState(0);
  const s = getSequence(id);
  const mb = (b?: number) => ((b ?? 0) / 1048576).toFixed(2);

  return (
    <FrameSection id={id} label={`Test sequence ${id}`} priority={priority} onProgress={setP}>
      <div className="theme-night absolute bottom-5 left-5 flex flex-col gap-1 rounded-base border border-rule p-4">
        <p className="label">{id} · placeholder frames</p>
        <p className="label text-muted">desktop {s.desktop?.count} f · {mb(s.desktop?.bytes)} MB</p>
        <p className="label text-muted">mobile {s.mobile?.count} f · {mb(s.mobile?.bytes)} MB</p>
        <p className="label" data-testid={`progress-${id}`}>progress {Math.round(p * 100)}%</p>
      </div>
    </FrameSection>
  );
}
