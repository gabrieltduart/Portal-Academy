import { Controller, useFormContext } from "react-hook-form";
import type { HealthFormValues } from "@/types/health";
import type { HealthOption } from "@/constants/healthFields";
import SupportFieldError from "@/components/forms/SupportFieldError";

interface Props { name: "conditions" | "resources"; legend: string; options: HealthOption[] }
export default function HealthChoiceGroup({ name, legend, options }: Props) {
  const { control } = useFormContext<HealthFormValues>();
  return <Controller control={control} name={name} render={({ field, fieldState }) => {
    const selected: string[] = field.value;
    const toggle = (value: string, checked: boolean) => {
      if (!checked) field.onChange(selected.filter(item => item !== value));
      else field.onChange(value === "none" ? ["none"] : [...selected.filter(item => item !== "none" && item !== value), value]);
    };
    return <fieldset aria-describedby={fieldState.error ? `${name}-error` : undefined} className="space-y-3">
      <legend className="mb-3 text-base font-semibold">{legend}</legend>
      <div className="grid gap-3 sm:grid-cols-2">{options.map((option, index) => <label key={option.value} htmlFor={`health-${name}-${option.value}`} className="flex min-h-12 cursor-pointer items-start gap-3 rounded-xl border border-input bg-background p-3 text-base leading-relaxed hover:bg-accent">
        <input ref={index === 0 ? field.ref : undefined} name={field.name} id={`health-${name}-${option.value}`} type="checkbox" checked={selected.includes(option.value)} onBlur={field.onBlur} onChange={event => toggle(option.value, event.target.checked)} aria-invalid={!!fieldState.error} className="mt-1 h-5 w-5 shrink-0 accent-current focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed" />{option.label}
      </label>)}</div>
      <SupportFieldError id={`${name}-error`} message={fieldState.error?.message} />
    </fieldset>;
  }} />;
}
