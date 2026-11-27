import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import SupportFieldError from "@/components/forms/SupportFieldError";

interface Props extends TextareaHTMLAttributes<HTMLTextAreaElement> { label: string; error?: string }
const SupportTextarea = forwardRef<HTMLTextAreaElement, Props>(function SupportTextarea({ id, label, error, className, ...props }, ref) {
  return <div className="space-y-2">
    <label htmlFor={id} className="block text-base font-semibold">{label}</label>
    <textarea {...props} ref={ref} id={id} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} className={cn("min-h-32 w-full resize-y rounded-xl border border-input bg-background p-4 text-base leading-relaxed outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50", className)} />
    <SupportFieldError id={`${id}-error`} message={error} />
  </div>;
});
export default SupportTextarea;
