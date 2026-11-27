import { forwardRef, useState, type InputHTMLAttributes } from "react";
import { CircleAlert, Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props extends InputHTMLAttributes<HTMLInputElement> { label: string; error?: string }
const AuthInput = forwardRef<HTMLInputElement, Props>(function AuthInput({ label, error, id, type = "text", disabled, className, ...props }, ref) {
  const [visible, setVisible] = useState(false);
  const password = type === "password";
  return <div className="space-y-2">
    <label htmlFor={id} className="block text-base font-semibold">{label}</label>
    <div className="relative">
      <input {...props} ref={ref} id={id} type={password && visible ? "text" : type} disabled={disabled} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} className={cn("min-h-12 w-full rounded-xl border border-input bg-background px-4 py-3 text-base outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring read-only:bg-muted disabled:cursor-not-allowed disabled:opacity-50", password && "pr-14", className)} />
      {password && <button type="button" onClick={() => setVisible(!visible)} disabled={disabled} aria-label={visible ? "Ocultar senha" : "Mostrar senha"} aria-pressed={visible} className="absolute right-1 top-1 flex h-11 w-11 items-center justify-center rounded-lg hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50">{visible ? <EyeOff size={20} aria-hidden="true" /> : <Eye size={20} aria-hidden="true" />}</button>}
    </div>
    {error && <p id={`${id}-error`} role="alert" className="flex items-start gap-2 text-base"><CircleAlert size={18} className="mt-1 shrink-0" aria-hidden="true" />{error}</p>}
  </div>;
});
export default AuthInput;
