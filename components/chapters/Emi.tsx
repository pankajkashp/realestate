"use client";

import { useId, useState } from "react";
import { formatInr } from "@/lib/units";

export const emi = (p: number, ratePa: number, years: number) => {
  const r = ratePa / 1200;
  const n = years * 12;
  if (p <= 0 || n <= 0) return 0;
  if (r === 0) return p / n;
  return (p * r * (1 + r) ** n) / ((1 + r) ** n - 1);
};

function Field({ label, value, onChange, step, suffix }: { label: string; value: number; onChange: (v: number) => void; step: number; suffix: string }) {
  const id = useId();
  return (
    <label htmlFor={id} className="flex flex-col gap-2">
      <span className="label text-muted">{label}</span>
      <span className="flex items-center rounded-base border border-rule focus-within:outline-2 focus-within:outline-[var(--focus)]">
        <input id={id} type="number" inputMode="decimal" min={0} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="h-[var(--space-btn-h)] w-full min-w-0 bg-transparent px-3 outline-none" />
        <span className="label pr-3 text-muted">{suffix}</span>
      </span>
    </label>
  );
}

export function Emi({ price }: { price?: number }) {
  const [custom, setCustom] = useState<number | null>(null);
  const [down, setDown] = useState(20);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);
  const value = custom ?? price ?? 10000000;
  const loan = value * (1 - down / 100);
  const monthly = emi(loan, rate, years);

  return (
    <section aria-label="EMI calculator" className="flex flex-col gap-5 rounded-base border border-rule p-5">
      <header className="flex items-baseline justify-between gap-4">
        <h3 className="font-display text-h3">EMI estimate</h3>
        <p className="label text-muted">Indicative only</p>
      </header>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <Field label="Price" value={Math.round(value)} onChange={setCustom} step={100000} suffix="₹" />
        <Field label="Down payment" value={down} onChange={setDown} step={5} suffix="%" />
        <Field label="Interest" value={rate} onChange={setRate} step={0.1} suffix="% pa" />
        <Field label="Tenure" value={years} onChange={setYears} step={1} suffix="yrs" />
      </div>
      <p className="flex flex-wrap items-baseline justify-between gap-3 border-t border-rule pt-4">
        <span className="label text-muted">Loan {formatInr(loan)} · edit rate to your bank&apos;s offer</span>
        <span className="font-display text-h2 tabular-nums" aria-live="polite">₹{Math.round(monthly).toLocaleString("en-IN")}<span className="label text-muted"> / month</span></span>
      </p>
    </section>
  );
}
