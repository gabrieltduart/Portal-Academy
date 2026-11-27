import type { UseFormRegisterReturn } from "react-hook-form";
import SupportFieldError from "@/components/forms/SupportFieldError";

interface Props { id: string; registration: UseFormRegisterReturn; error?: string }
export default function SupportAcknowledgment({ id, registration, error }: Props) {
  return <div className="space-y-2">
    <label htmlFor={id} className="flex min-h-11 cursor-pointer items-start gap-3 rounded-xl bg-muted p-3 text-base leading-relaxed">
      <input {...registration} id={id} type="checkbox" aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} className="mt-1 h-5 w-5 shrink-0 rounded border-input accent-current focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed" />
      Li as orientações deste canal. Não enviarei informações clínicas ou documentos de terceiros e entendo que um pedido precisa de confirmação.
    </label>
    <SupportFieldError id={`${id}-error`} message={error} />
  </div>;
}
