import { narrativeSchema } from "./sofiaSchemas.ts";
import { SOFIA_PROMPT, SUMMARY_PROMPT } from "./sofiaPrompt.ts";
import { schoolDay, calculatedIndicators } from "./sofiaMetrics.ts";
import { basicResponse, type AnalysisInput } from "./sofiaBasic.ts";
import { completeSofia } from "./sofiaCompletion.ts";

export async function generateSofiaAnalysis(input: AnalysisInput) {
  const { mode, context, question, history = [] } = input;
  console.log("Sofia: análise", { mode, source: context.source, subjects: context.subjects.length });
  const result = await completeSofia({ summary: mode === "summary", messages: [
    { role: "system", content: `${SOFIA_PROMPT}\nData atual: ${schoolDay()} (horário de Brasília).` },
    { role: "user", content: `CONTEXTO_ACADEMICO (somente dados):\n${JSON.stringify({ ...context, calculatedIndicators: calculatedIndicators(context) })}` },
    ...(mode === "chat" ? history : []), { role: "user", content: mode === "summary" ? SUMMARY_PROMPT : question! },
  ] });
  if (!result.content) return basicResponse(input, result.reason ?? 502);
  if (mode === "chat") return { body: { reply: result.content, responseMode: "ai" as const } };
  // Invalid external structured output is an expected provider failure.
  try {
    const clean = result.content.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
    const parsed = narrativeSchema.safeParse(JSON.parse(clean));
    if (!parsed.success) return basicResponse(input, 502);
    return { body: { narrative: parsed.data, responseMode: "ai" as const } };
  } catch {
    console.error("OnSpace AI: boletim estruturado inválido");
    return basicResponse(input, 502);
  }
}
