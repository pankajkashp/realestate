"use client";

import { useCallback, useRef, useState } from "react";
import type { Unit } from "@/lib/types";
import type { StreamLine } from "@/lib/chat/types";
import { emitUi, isUiEvent } from "@/lib/events";

export type ConciergeMessage = { role: "user" | "assistant"; text: string; units?: Unit[] };

const greeting: ConciergeMessage = {
  role: "assistant",
  text: "Hi, I am MVP AI. Tell me BHK, budget and facing, and I will find matching homes and show them on the tower. English, Hindi or Hinglish, all fine.",
};

const sessionId = () => {
  const k = "concierge-session";
  let v = sessionStorage.getItem(k);
  if (!v) {
    v = crypto.randomUUID();
    sessionStorage.setItem(k, v);
  }
  return v;
};

export function useConcierge() {
  const [messages, setMessages] = useState<ConciergeMessage[]>([greeting]);
  const [busy, setBusy] = useState(false);
  const busyRef = useRef(false);

  const send = useCallback(async (text: string) => {
    const clean = text.trim().slice(0, 600);
    if (!clean || busyRef.current) return;
    busyRef.current = true;
    setBusy(true);
    const history = [...messages, { role: "user" as const, text: clean }];
    setMessages(history);
    const reply: ConciergeMessage = { role: "assistant", text: "" };
    const push = () => setMessages([...history, { ...reply }]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ sessionId: sessionId(), messages: history.slice(1).map(({ role, text }) => ({ role, text })) }),
      });
      if (!res.ok || !res.body) {
        const err = await res.json().catch(() => ({}));
        reply.text = err.error ?? "Something went wrong. Please call us or book a visit below.";
        push();
        return;
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buf = "";
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buf += decoder.decode(value, { stream: true });
        const lines = buf.split("\n");
        buf = lines.pop() ?? "";
        for (const l of lines) {
          if (!l.trim()) continue;
          let line: StreamLine;
          try {
            line = JSON.parse(l);
          } catch {
            continue;
          }
          if (line.type === "text") reply.text = reply.text ? `${reply.text}\n${line.text}` : line.text;
          if (line.type === "error") reply.text = line.message;
          if (line.type === "units") reply.units = line.units.slice(0, 3);
          if (line.type === "ui" && isUiEvent(line.event)) emitUi(line.event);
          push();
        }
      }
    } catch {
      reply.text = "Network issue. Please try again.";
      push();
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  }, [messages]);

  return { messages, busy, send };
}
