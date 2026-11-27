import type { AcademicContext } from "./sofiaSchemas.ts";
import { buildBasicNarrative } from "./sofiaBasicSummary.ts";
import { buildBasicReply } from "./sofiaBasicReply.ts";
import { sofiaAvailability } from "./sofiaAvailability.ts";

export interface AnalysisInput { mode: "summary" | "chat"; context: AcademicContext; question?: string; history?: { role: "user" | "assistant"; content: string }[] }
export function basicResponse(input: AnalysisInput, reason: number) {
  const serviceNotice = sofiaAvailability(reason);
  console.log("Sofia: resposta básica", { mode: input.mode, reason, source: input.context.source });
  const body = input.mode === "chat" ? { reply: buildBasicReply(input) } : { narrative: buildBasicNarrative(input.context) };
  return { body: { ...body, responseMode: "basic" as const, serviceNotice } };
}
