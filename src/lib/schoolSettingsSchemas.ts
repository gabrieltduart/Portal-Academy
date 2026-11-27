import { z } from "zod";

export const schoolNameSchema = z.object({
  name: z.string().refine(value => !/[\u0000-\u001f\u007f-\u009f]/.test(value), "Não use quebras de linha ou caracteres de controle.")
    .transform(value => value.replace(/\s+/g, " ").trim())
    .pipe(z.string().min(2, "Informe pelo menos 2 caracteres.").max(120, "Use até 120 caracteres.")),
});
