"use client";

import { useEffect, useState } from "react";
import { ConciergePanel } from "@/components/ui/ConciergePanel";
import { Icon } from "@/components/ui/Icon";
import { useConcierge } from "./useConcierge";
import { MiniUnit } from "./MiniUnit";

const suggestions = ["2 BHK under 1.6 Cr", "3 BHK, ready to move", "Show me east facing homes", "Book a site visit"];

export function Concierge() {
  const [open, setOpen] = useState(false);
  const { messages, busy, send } = useConcierge();

  useEffect(() => {
    const openIt = () => setOpen(true);
    window.addEventListener("concierge:open", openIt);
    const ask = (e: Event) => {
      const text = (e as CustomEvent<string>).detail;
      setOpen(true);
      if (typeof text === "string" && text) send(text);
    };
    window.addEventListener("concierge:ask", ask);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("concierge:open", openIt);
      window.removeEventListener("concierge:ask", ask);
      window.removeEventListener("keydown", esc);
    };
  }, [send]);

  const view = messages.map((m) => ({
    role: m.role,
    text: m.text,
    extra: m.units?.length ? <div className="flex flex-col gap-2">{m.units.map((u) => <MiniUnit key={u.id} unit={u} />)}</div> : undefined,
  }));

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="concierge"
        onClick={() => setOpen(true)}
        className={`label fixed right-4 z-40 flex h-[var(--space-btn-h)] items-center gap-3 rounded-pill border border-rule bg-dusk pr-5 pl-4 text-sand transition-opacity duration-300 bottom-[calc(var(--space-bar-h)+env(safe-area-inset-bottom)+var(--space-4))] md:right-6 md:bottom-6 ${open ? "pointer-events-none opacity-0" : "opacity-100"}`}
      >
        <span aria-hidden="true" className="grid h-5 w-5 place-items-center rounded-pill bg-amber text-ink">
          <Icon name="spark" size={12} />
        </span>
        Ask MVP AI
      </button>
      <div id="concierge" hidden={!open} className="fixed inset-0 z-50 md:inset-auto md:right-6 md:bottom-6">
        <ConciergePanel
          messages={view}
          busy={busy}
          onSend={open ? send : undefined}
          suggestions={messages.length === 1 ? suggestions : undefined}
          onClose={() => setOpen(false)}
          className="h-[100svh] w-full rounded-none md:h-[var(--space-panel-h)] md:w-[var(--space-panel-w)] md:rounded-base"
        />
      </div>
    </>
  );
}
