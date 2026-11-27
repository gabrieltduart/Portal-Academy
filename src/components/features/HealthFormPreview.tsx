import { FormProvider, useForm } from "react-hook-form";
import { HEALTH_FORM_DEFAULTS } from "@/lib/healthSchemas";
import type { HealthFormValues } from "@/types/health";
import HealthSheetFields from "@/components/forms/HealthSheetFields";

export default function HealthFormPreview() {
  const form = useForm<HealthFormValues>({ defaultValues: HEALTH_FORM_DEFAULTS });
  return <section aria-labelledby="health-preview-title" className="space-y-4">
    <h3 id="health-preview-title" className="font-heading text-xl font-semibold">Conheça a ficha · prévia sem dados</h3>
    <p className="text-base leading-relaxed">Os campos abaixo serão habilitados após o vínculo com um aluno real. Não preencha dados pessoais nos exemplos acadêmicos.</p>
    <FormProvider {...form}><fieldset disabled className="opacity-60"><HealthSheetFields /></fieldset></FormProvider>
    <button type="button" disabled className="sofia-primary w-full sm:w-auto">Vincule um aluno real para salvar a ficha</button>
  </section>;
}
