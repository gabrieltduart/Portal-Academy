import { useId } from "react";
import { useFormContext } from "react-hook-form";
import { CircleAlert } from "lucide-react";
import AuthInput from "@/components/forms/AuthInput";
import type { AcademicFieldDefinition, AcademicPeriodRange } from "@/types/academicEntry";
import { schoolDay } from "@/lib/journeyMetrics";

interface Props { field: AcademicFieldDefinition; disabled: boolean; range?: AcademicPeriodRange; pastOnly: boolean }
export default function AcademicField({ field, disabled, range, pastOnly }: Props) {
  const id = useId();
  const { register, formState: { errors } } = useFormContext<Record<string, string>>();
  const message = errors[field.name]?.message;
  const error = typeof message === "string" ? message : undefined;
  const classes = "min-h-12 w-full rounded-xl border border-input bg-background px-4 py-3 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50";
  const maxDate = field.name === "submittedAt" ? schoolDay() : field.name === "date" ? pastOnly && (!range || schoolDay() < range.end) ? schoolDay() : range?.end : undefined;
  if (!field.options && field.type !== "textarea") return <AuthInput {...register(field.name)} id={id} label={field.label} error={error} disabled={disabled} type={field.type === "date" ? "date" : "text"} inputMode={field.type === "decimal" ? "decimal" : undefined} min={field.name === "date" ? range?.start : undefined} max={maxDate} maxLength={field.maxLength || 150} autoComplete="off" />;
  return <div className="space-y-2">
    <label htmlFor={id} className="block text-base font-semibold">{field.label}</label>
    {field.options ? <select {...register(field.name)} id={id} disabled={disabled} className={classes} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined}>
      <option value="">Selecione…</option>{field.options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select> : <textarea {...register(field.name)} id={id} disabled={disabled} rows={3} maxLength={field.maxLength} className={classes} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} />}
    {error && <p id={`${id}-error`} role="alert" className="flex items-start gap-2 text-base"><CircleAlert size={18} className="mt-1 shrink-0" aria-hidden="true" />{error}</p>}
  </div>;
}
