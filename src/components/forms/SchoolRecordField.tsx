import type { UseFormRegister } from "react-hook-form";
import { CircleAlert } from "lucide-react";
import type { SchoolFieldSpec } from "@/types/schoolaiForms";
interface Props { field: SchoolFieldSpec; prefix: string; register: UseFormRegister<Record<string, string>>; error?: string }
export default function SchoolRecordField({ field, prefix, register, error }: Props) {
  const id = `${prefix}-${field.name}`;
  const attributes = { id, className: "school-field", "aria-invalid": !!error, "aria-describedby": error ? `${id}-error` : undefined, ...register(field.name) };
  return <div className="space-y-2"><label className="block text-sm font-semibold" htmlFor={id}>{field.label}{field.optional && <span className="ml-1 font-normal text-muted-foreground">(opcional)</span>}</label>{field.type === "select" ? <select {...attributes}><option value="">{field.optional ? "Sem vínculo por enquanto" : "Selecione uma opção"}</option>{field.options?.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}</select> : field.type === "textarea" ? <textarea {...attributes} rows={4} maxLength={field.max} /> : <input {...attributes} type={field.type || "text"} step={field.type === "number" ? "0.01" : undefined} min={field.type === "number" ? field.name === "amount" ? "0.01" : "0" : undefined} max={field.type === "number" ? field.max : undefined} maxLength={field.type === "number" ? undefined : field.max} autoComplete={field.type === "email" ? "email" : "off"} />}{error && <p id={`${id}-error`} role="alert" className="flex items-center gap-2 text-sm text-destructive"><CircleAlert size={16} aria-hidden="true" />{error}</p>}</div>;
}
