"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { ChatMessage } from "@/lib/types";
import { Icon } from "./Icon";

type Props = {
  messages: (ChatMessage & { extra?: ReactNode })[];
  busy?: boolean;
  onSend?: (text: string) => void;
  onClose?: () => void;
  suggestions?: string[];
  className?: string;
};

export function ConciergePanel({ messages, busy = false, onSend, onClose, suggestions, className = "" }: Props) {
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
    <section role={onSend ? "dialog" : undefined} aria-label="MVP AI assistant" className={`theme-dusk flex flex-col rounded-base border border-rule ${className}`}>
      <header className="flex items-center justify-between gap-3 border-b border-rule px-5 py-4">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="grid h-6 w-6 shrink-0 place-items-center rounded-pill bg-amber text-ink">
            <Icon name="spark" size={16} />
          </span>
          <div>
            <p className="label">MVP AI</p>
            <p className="label flex items-center gap-2 whitespace-nowrap text-muted">
              <span aria-hidden="true" className="h-[6px] w-[6px] rounded-pill bg-amber" />
              Online · project data
            </p>
          </div>
        </div>
        <button type="button" aria-label="Close MVP AI" onClick={onClose} className="p-2 text-muted hover:text-fg">
          <Icon name="close" />
        </button>
      </header>
      <ol ref={list} aria-live="polite" className="flex flex-1 flex-col gap-4 overflow-y-auto px-5 py-5" data-lenis-prevent>
        {messages.map((m, i) => (
          <li key={i} className={m.role === "user" ? "max-w-[85%] self-end rounded-base bg-[var(--color-line)] px-4 py-3" : "flex max-w-[95%] gap-3"}>
            {m.role === "assistant" && (
              <span aria-hidden="true" className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-pill border border-rule text-amber">
                <Icon name="spark" size={12} />
              </span>
            )}
            <div className="flex min-w-0 flex-col gap-3">
              {m.text && <p className="whitespace-pre-line">{m.text}</p>}
              {m.extra}
            </div>
          </li>
        ))}
        {suggestions && onSend && !busy && (
          <li className="flex flex-wrap gap-2 pl-[calc(var(--space-5)+var(--space-3))]">
            {suggestions.map((s) => (
              <button key={s} type="button" onClick={() => onSend(s)} className="label rounded-pill border border-rule px-3 py-2 text-left hover:border-amber">
                {s}
              </button>
            ))}
          </li>
        )}
        {busy && (
          <li className="flex items-center gap-3">
            <span aria-hidden="true" className="grid h-5 w-5 place-items-center rounded-pill border border-rule text-amber">
              <Icon name="spark" size={12} />
            </span>
            <span className="typing flex gap-1" role="status" aria-label="MVP AI is typing">
              <span /><span /><span />
            </span>
          </li>
        )}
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
          placeholder="Ask about flats, prices, visits…"
          className="h-[var(--space-btn-h)] min-w-0 flex-1 rounded-base border border-rule bg-transparent px-4 placeholder:text-muted"
        />
        <button type="submit" aria-label="Send" disabled={busy} className="grid h-[var(--space-btn-h)] w-[var(--space-btn-h)] shrink-0 place-items-center rounded-base bg-amber text-ink disabled:opacity-50">
          <Icon name="send" />
        </button>
      </form>
    </section>
  );
}
