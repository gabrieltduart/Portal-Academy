import { CircleAlert, Globe } from "lucide-react";
import type { UseFormReturn } from "react-hook-form";
import type { AppearanceFormValues } from "@/types/portalAppearance";

interface Props { form: UseFormReturn<AppearanceFormValues>; disabled: boolean }
export default function AppearancePublicConsent({ form, disabled }: Props) {
  const error = form.formState.errors.publicConsent?.message;
  return <div className="space-y-3 rounded-xl border border-border bg-accent p-4">
    <p className="flex items-center gap-2 text-base font-semibold"><Globe size={20} className="text-primary" aria-hidden="true" />Imagem pública</p>
    <label htmlFor="background-public-consent" className="flex cursor-pointer items-start gap-3 text-base leading-relaxed"><input id="background-public-consent" type="checkbox" disabled={disabled} {...form.register("publicConsent")} aria-invalid={!!error} aria-describedby={error ? "background-public-consent-error" : undefined} className="h-11 w-11 shrink-0 cursor-pointer accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" /><span>Tenho autorização para publicar esta logo. A imagem contém apenas a marca da escola, sem fotos de alunos ou informações privadas.</span></label>
    {error && <p id="background-public-consent-error" role="alert" className="flex items-start gap-2 text-base text-destructive"><CircleAlert size={20} className="mt-1 shrink-0" aria-hidden="true" />{error}</p>}
  </div>;
}
