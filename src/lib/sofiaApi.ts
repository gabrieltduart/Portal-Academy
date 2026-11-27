import { FunctionsHttpError } from "@supabase/supabase-js";
import { z } from "zod";
import { supabase } from "@/lib/api";
import type { SofiaRequest, SofiaResponse } from "@/types/sofia";

const narrativeSchema = z.object({ summary: z.string().min(1), strengths: z.array(z.string()), attentionPoints: z.array(z.string()), recommendations: z.array(z.string()) });
const metadata = { responseMode: z.enum(["ai", "basic"]).default("ai"), serviceNotice: z.string().optional() };
export async function askSofia(request: SofiaRequest): Promise<SofiaResponse> {
  console.log("Sofia: solicitação", { mode: request.mode, source: request.source });
  const { data, error } = await supabase.functions.invoke("sofia-assistant", { body: request });
  if (error) {
    let message = "Não foi possível falar com Sofia. Verifique sua conexão e tente novamente.";
    if (error instanceof FunctionsHttpError) {
      const status = error.context.status;
      if (status === 401 || status === 403) message = "Entre novamente e confirme com a escola o vínculo do aluno à sua conta.";
      else if (status === 402) message = "O OnSpace AI retornou erro 402 (pagamento necessário). Para verificar a liberação da IA, contate contact@onspace.ai.";
      else if (status === 429) message = "Sofia está recebendo muitas mensagens. Aguarde um momento e tente novamente.";
      else if (status === 504) message = "Sofia demorou mais que o esperado. Sua pergunta foi mantida; tente enviar novamente.";
      try {
        const textContent = await error.context.text();
        const detail: unknown = JSON.parse(textContent);
        if (detail && typeof detail === "object" && "error" in detail && typeof detail.error === "string") message = detail.error;
      } catch { console.error("Sofia: resposta de erro não disponível", { status }); }
    }
    console.error("Sofia: falha da chamada", { kind: error.name });
    throw new Error(message);
  }
  const result = (request.mode === "summary" ? z.object({ ...metadata, narrative: narrativeSchema }) : z.object({ ...metadata, reply: z.string().min(1) })).safeParse(data);
  if (!result.success) throw new Error("Sofia retornou uma resposta incompleta. Tente novamente.");
  return result.data;
}
