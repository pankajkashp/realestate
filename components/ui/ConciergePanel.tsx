import type { ReactNode } from "react";
import type { ChatMessage } from "@/lib/types";
import { Icon } from "./Icon";

type Props = { messages: ChatMessage[]; children?: ReactNode; className?: string };

export function ConciergePanel({ messages, children, className = "" }: Props) {
  return (
    <section aria-label="Concierge" className={`theme-dusk flex flex-col rounded-base border border-rule ${className}`}>
      <header className="flex items-center justify-between border-b border-rule px-5 py-4">
        <div>
          <p className="label">Concierge</p>
          <p className="label text-muted">AI assistant · replies in seconds</p>
        </div>
        <button aria-label="Close Concierge" className="p-2 text-muted hover:text-fg">
          <Icon name="close" />
        </button>
      </header>
      <ol className="flex flex-1 flex-col gap-4 overflow-y-auto px-5 py-5" data-lenis-prevent>
        {messages.map((m, i) => (
          <li key={i} className={m.role === "user" ? "self-end max-w-[85%] rounded-base bg-[var(--color-line)] px-4 py-3" : "max-w-[90%]"}>
            {m.text}
          </li>
        ))}
        {children}
      </ol>
      <form className="flex items-center gap-3 border-t border-rule p-3">
        <label htmlFor="concierge-input" className="sr-only">Message</label>
        <input id="concierge-input" placeholder="2 BHK under [BUDGET], east facing…" className="h-[var(--space-btn-h)] flex-1 rounded-base border border-rule bg-transparent px-4 placeholder:text-muted" />
        <button aria-label="Send" className="grid h-[var(--space-btn-h)] w-[var(--space-btn-h)] place-items-center rounded-base bg-amber text-ink">
          <Icon name="send" />
        </button>
      </form>
    </section>
  );
}
