import { useFormContext } from "react-hook-form";
import type { HealthFormValues } from "@/types/health";
import SupportTextarea from "@/components/forms/SupportTextarea";
import SupportFieldError from "@/components/forms/SupportFieldError";

interface Props { name: "allergies" | "medications"; detailName: "allergyDetails" | "medicationDetails"; title: string; question: string; detailLabel: string }
export default function HealthRoutineQuestion({ name, detailName, title, question, detailLabel }: Props) {
  const { register, watch, formState: { errors } } = useFormContext<HealthFormValues>();
  return <section className="space-y-4 rounded-2xl border border-border bg-card p-4 sm:p-6">
    <h3 className="font-heading text-xl font-semibold">{title}</h3>
    <fieldset className="space-y-3" aria-describedby={errors[name] ? `health-${name}-error` : undefined}>
      <legend className="mb-3 text-base font-semibold">{question}</legend>
      <div className="flex flex-wrap gap-3">{[{ value: "yes", label: "Sim" }, { value: "no", label: "Não" }].map(option => <label key={option.value} htmlFor={`health-${name}-${option.value}`} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-input bg-background px-4 py-3 text-base hover:bg-accent">
        <input {...register(name)} id={`health-${name}-${option.value}`} type="radio" value={option.value} aria-invalid={!!errors[name]} className="h-5 w-5 accent-current focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed" />{option.label}
      </label>)}</div>
      <SupportFieldError id={`health-${name}-error`} message={errors[name]?.message} />
    </fieldset>
    {watch(name) === "yes" && <SupportTextarea {...register(detailName)} id={`health-${detailName}`} label={detailLabel} maxLength={2000} error={errors[detailName]?.message} />}
  </section>;
}
