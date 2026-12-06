import type { UiEvent } from "./chat/types";

const NAME = "concierge:ui";

export const emitUi = (event: UiEvent) => window.dispatchEvent(new CustomEvent<UiEvent>(NAME, { detail: event }));

export const onUi = (fn: (event: UiEvent) => void) => {
  const h = (e: Event) => fn((e as CustomEvent<UiEvent>).detail);
  window.addEventListener(NAME, h);
  return () => window.removeEventListener(NAME, h);
};

const KNOWN = new Set(["show_units", "focus_unit", "lead_saved", "visit_booked"]);
export const isUiEvent = (e: unknown): e is UiEvent => !!e && typeof e === "object" && KNOWN.has((e as { type?: string }).type ?? "");
