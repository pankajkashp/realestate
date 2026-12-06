"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { ChatMessage } from "@/lib/types";
import { Icon } from "./Icon";

type Props = {
  messages: (ChatMessage & { extra?: ReactNode })[];
  busy?: boolean;
  onSend?: (text: string) => void;
  onClose?: () => void;
  className?: string;
};

export function ConciergePanel({ messages, busy = false, onSend, onClose, className = "" }: Props) {
  const [value, setValue] = useState("");
  const list = useRef<HTMLOListElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  useEffect(() => {
    if (onSend) input.current?.focus();
  }, [onSend]);

  return (
    <section role={onSend ? "dialog" : undefined} aria-label="Concierge" className={`theme-dusk flex flex-col rounded-base border border-rule ${className}`}>
      <header className="flex items-center justify-between border-b border-rule px-5 py-4">
        <div>
          <p className="label">Concierge</p>
          <p className="label text-muted">AI assistant · sample listings</p>
        </div>
        <button type="button" aria-label="Close Concierge" onClick={onClose} className="p-2 text-muted hover:text-fg">
          <Icon name="close" />
        </button>
      </header>
      <ol ref={list} aria-live="polite" className="flex flex-1 flex-col gap-4 overflow-y-auto px-5 py-5" data-lenis-prevent>
        {messages.map((m, i) => (
          <li key={i} className={m.role === "user" ? "max-w-[85%] self-end rounded-base bg-[var(--color-line)] px-4 py-3" : "flex max-w-[95%] flex-col gap-3"}>
            {m.text && <p className="whitespace-pre-line">{m.text}</p>}
            {m.extra}
          </li>
        ))}
        {busy && <li className="label text-muted">Concierge is typing…</li>}
      </ol>
      <form
        className="flex items-center gap-3 border-t border-rule p-3"
        onSubmit={(e) => {
          e.preventDefault();
          if (!onSend || !value.trim()) return;
          onSend(value);
          setValue("");
        }}
      >
        <label htmlFor="concierge-input" className="sr-only">Message</label>
        <input
          ref={input}
          id="concierge-input"
          value={value}
          maxLength={600}
          autoComplete="off"
          onChange={(e) => setValue(e.target.value)}
          placeholder="2 BHK, under 1 Cr, east facing…"
          className="h-[var(--space-btn-h)] min-w-0 flex-1 rounded-base border border-rule bg-transparent px-4 placeholder:text-muted"
        />
        <button type="submit" aria-label="Send" disabled={busy} className="grid h-[var(--space-btn-h)] w-[var(--space-btn-h)] shrink-0 place-items-center rounded-base bg-amber text-ink disabled:opacity-50">
          <Icon name="send" />
        </button>
      </form>
    </section>
  );
}
