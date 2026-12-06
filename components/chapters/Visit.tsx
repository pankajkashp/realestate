"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { onUi } from "@/lib/events";
import { useReveal } from "@/components/motion/useReveal";
import { Button } from "@/components/ui/Button";

const slots = ["11:00", "13:00", "16:00", "18:00"];

const dateIn = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString("en-CA");
};

const input = "h-[var(--space-btn-h)] w-full rounded-base border border-rule bg-transparent px-4 placeholder:text-muted";

export function Visit() {
  const ref = useRef<HTMLElement>(null);
  const [unit, setUnit] = useState("");
  const [dates, setDates] = useState<{ min: string; max: string; def: string } | null>(null);
  const [state, setState] = useState<{ kind: "idle" | "busy" | "done" | "error"; text?: string }>({ kind: "idle" });
  useReveal(ref);

  useEffect(() => onUi((e) => e.type === "focus_unit" && setUnit(e.unit_id)), []);
  useEffect(() => {
    const id = requestAnimationFrame(() => setDates({ min: dateIn(1), max: dateIn(30), def: dateIn(2) }));
    return () => cancelAnimationFrame(id);
  }, []);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const slot = `${f.get("date")}T${f.get("time")}:00+05:30`;
    setState({ kind: "busy" });
    try {
      const res = await fetch("/api/visit", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: f.get("name"), phone: f.get("phone"), slot, unit_id: unit || undefined }),
      });
      const data = await res.json();
      if (!res.ok) return setState({ kind: "error", text: data.error ?? "Please check the details." });
      setState({ kind: "done", text: new Date(slot).toLocaleString("en-IN", { weekday: "long", day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" }) });
    } catch {
      setState({ kind: "error", text: "Network issue. Please try again or call us." });
    }
  };

  return (
    <section id="visit" ref={ref} aria-label="Book a site visit" className="theme-night border-t border-rule">
      <div className="mx-auto grid max-w-content scroll-mt-16 gap-7 px-5 py-8 md:grid-cols-12 md:px-6 md:py-9">
        <div className="md:col-span-5">
          <p data-reveal className="label text-muted">Visit</p>
          <h2 data-reveal className="font-display text-h2">See it in person. <em>Bring your questions.</em></h2>
          <p data-reveal className="mt-4 max-w-[40ch] text-muted">Pick a slot. The team calls to confirm within a working day. No spam, no brokers.</p>
        </div>
        {state.kind === "done" ? (
          <p className="font-display text-h3 md:col-span-7" role="status">
            Visit requested for {state.text}. The team will call to confirm.
          </p>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-4 md:col-span-7" noValidate={false}>
            <label data-reveal className="flex flex-col gap-2">
              <span className="label text-muted">Name</span>
              <input name="name" required minLength={2} maxLength={60} autoComplete="name" className={input} />
            </label>
            <label data-reveal className="flex flex-col gap-2">
              <span className="label text-muted">Mobile number</span>
              <input name="phone" required inputMode="tel" pattern="(\+?91[\s-]?)?[6-9]\d{9}" autoComplete="tel" placeholder="10-digit mobile" className={input} />
            </label>
            <div data-reveal className="grid grid-cols-2 gap-4">
              <label className="flex flex-col gap-2">
                <span className="label text-muted">Date</span>
                <input key={dates?.def ?? "pending"} name="date" type="date" required min={dates?.min} max={dates?.max} defaultValue={dates?.def} className={input} />
              </label>
              <label className="flex flex-col gap-2">
                <span className="label text-muted">Time</span>
                <select name="time" defaultValue={slots[0]} className={`${input} bg-ink`}>
                  {slots.map((s) => <option key={s}>{s}</option>)}
                </select>
              </label>
            </div>
            {unit && <p className="label text-muted">For unit {unit} · sample listing</p>}
            <div data-reveal className="flex flex-wrap items-center gap-4">
              <Button type="submit" disabled={state.kind === "busy"}>{state.kind === "busy" ? "Booking…" : "Book a site visit"}</Button>
              {state.kind === "error" && <p role="alert" className="text-sand">{state.text}</p>}
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
