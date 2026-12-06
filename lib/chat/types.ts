import type { Unit } from "@/lib/types";

export type ChatTurn = { role: "user" | "assistant"; text: string };

export type ToolCall = { id: string; name: string; args: Record<string, unknown> };

export type LlmMessage =
  | { role: "user"; text: string }
  | { role: "assistant"; text?: string; toolCalls?: ToolCall[]; raw?: unknown }
  | { role: "tool"; callId: string; name: string; result: unknown };

export type LlmResponse = { text?: string; toolCalls: ToolCall[]; raw?: unknown };

export type ToolDeclaration = { name: string; description: string; parameters: Record<string, unknown> };

export type CompleteInput = { system: string; messages: LlmMessage[]; tools: ToolDeclaration[]; maxTokens: number };

export interface LlmProvider {
  name: string;
  complete(input: CompleteInput): Promise<LlmResponse>;
}

export type UiEvent =
  | { type: "show_units"; unit_ids: string[]; total: number }
  | { type: "focus_unit"; unit_id: string; floor: number }
  | { type: "lead_saved"; score: LeadScore }
  | { type: "visit_booked"; slot: string };

export type StreamLine =
  | { type: "text"; text: string }
  | { type: "ui"; event: UiEvent }
  | { type: "units"; units: Unit[] }
  | { type: "error"; message: string }
  | { type: "done" };

export type LeadScore = "HOT" | "WARM" | "COLD";
