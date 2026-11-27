import { jsonResponse, corsHeaders } from "../_shared/cors.ts";
import { requestSchema } from "../_shared/sofiaSchemas.ts";
import { loadAuthorizedContext } from "../_shared/sofiaContext.ts";
import { generateSofiaAnalysis } from "../_shared/sofiaAi.ts";
import { generateGeneralSofia } from "../_shared/sofiaGeneralAi.ts";

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") return jsonResponse({ error: "Método não permitido." }, 405);
  if (!req.headers.get("Authorization")?.match(/^Bearer\s+\S+/i)) return jsonResponse({ error: "Entre com e-mail e senha para falar com Sofia." }, 401);
  try {
    const raw = await req.text();
    if (new TextEncoder().encode(raw).length > 200000) return jsonResponse({ error: "A solicitação é muito grande. Reduza a conversa." }, 413);
    let body: unknown;
    try { body = JSON.parse(raw); } catch { return jsonResponse({ error: "Envie uma solicitação válida." }, 400); }
    const parsed = requestSchema.safeParse(body);
    if (!parsed.success) return jsonResponse({ error: "Confira o aluno, o período e a pergunta antes de tentar novamente." }, 400);
    const input = parsed.data;
    // General guidance still validates the user JWT; it cannot read student records.
    if (input.source === "general") {
      const verified = await loadAuthorizedContext(req);
      if ("error" in verified) return jsonResponse({ error: verified.error }, verified.status);
      const result = await generateGeneralSofia({ question: input.question, history: input.history });
      return jsonResponse(result.body);
    }
    // Real academic values are never accepted from the browser. JWT + RLS gate every read.
    const loaded = await loadAuthorizedContext(req, input.studentId, input.periodId);
    if ("error" in loaded) return jsonResponse({ error: loaded.error }, loaded.status);
    if (!loaded.context) return jsonResponse({ error: "Não há registros disponíveis para esta consulta." }, 422);
    const result = await generateSofiaAnalysis({ mode: input.mode, context: loaded.context, question: input.question, history: input.history });
    // Provider failures return explicitly labeled basic responses, never bypassing authorization above.
    return jsonResponse(result.body);
  } catch (error: unknown) {
    console.error("Sofia: falha", { name: error instanceof Error ? error.name : "UnknownError" });
    const timeout = error instanceof Error && ["TimeoutError", "AbortError"].includes(error.name);
    return jsonResponse({ error: timeout ? "A análise demorou mais que o esperado. Tente novamente." : "Não foi possível concluir a análise da Sofia. Tente novamente." }, timeout ? 504 : 502);
  }
});
