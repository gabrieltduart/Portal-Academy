import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { contextSchema } from "./sofiaSchemas.ts";

export async function loadAuthorizedContext(req: Request, studentId?: string, periodId?: string) {
  const token = req.headers.get("Authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return { error: "Entre na sua conta para consultar os dados do aluno.", status: 401 } as const;
  const client = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: { user }, error: authError } = await client.auth.getUser(token);
  if (authError || !user || user.is_anonymous) return { error: "Sua sessão expirou. Entre novamente para falar com Sofia.", status: 401 } as const;
  if (studentId === undefined && periodId === undefined) return { context: null } as const;
  if (!studentId || !periodId) return { error: "Selecione o aluno e o período para consultar registros.", status: 400 } as const;
  const { data, error } = await client.rpc("get_academy_journey", { p_student_id: studentId, p_period_id: periodId });
  if (error) { console.error("Sofia: falha de leitura autorizada", { code: error.code }); return { error: "Não foi possível carregar os registros acadêmicos.", status: 503 } as const; }
  if (!data) return { error: "Aluno ou período indisponível para esta conta. Verifique o vínculo com a escola.", status: 403 } as const;
  const parsed = contextSchema.safeParse(data);
  if (!parsed.success) return { error: "Os registros escolares estão incompletos ou excedem o limite de análise.", status: 422 } as const;
  return { context: parsed.data } as const;
}
