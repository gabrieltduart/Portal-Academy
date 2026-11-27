import { Eye, LockKeyhole } from "lucide-react";
import { usePlatformBrand } from "@/hooks/usePlatformBrand";
import mark from "@/assets/login-academy-mark.png";

interface Props { logoUrl: string | null; opacity: number; size: number }
export default function SchoolBackgroundPreview({ logoUrl, opacity, size }: Props) {
  const { name } = usePlatformBrand();
  return <section className="school-card space-y-4 p-6" aria-labelledby="background-preview-title">
    <h3 id="background-preview-title" className="flex items-center gap-2 text-lg font-semibold"><Eye size={20} className="text-primary" aria-hidden="true" />Prévia da tela de login</h3>
    <div className="profile-login-preview relative isolate overflow-hidden rounded-xl border border-border bg-card p-4 sm:p-6" aria-hidden="true">
      {logoUrl && <img src={logoUrl} alt="" className="pointer-events-none absolute left-1/2 top-1/2 max-h-full -translate-x-1/2 -translate-y-1/2 object-contain" style={{ opacity: opacity / 100, width: `${size}%` }} />}
      <div className="relative grid min-h-64 grid-cols-2 items-center gap-4"><div className="space-y-8"><div className="flex items-center gap-2"><img src={mark} alt="" className="h-10 w-10 shrink-0 rounded-xl" /><span className="break-words text-base font-bold leading-tight">{name}</span></div><div><p className="text-base font-bold leading-snug">Uma escola conectada.<br />Um acesso simples.</p><span className="mt-4 block h-1.5 w-12 rounded-full bg-primary" /></div></div><div className="space-y-4 rounded-2xl border border-border bg-card p-3 shadow-sm"><p className="text-lg font-bold">Login</p><div className="space-y-1"><p className="text-base font-medium">E-mail</p><span className="block h-8 rounded-lg border border-border bg-muted" /></div><div className="space-y-1"><p className="text-base font-medium">Senha</p><span className="block h-8 rounded-lg border border-border bg-muted" /></div><span className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary text-base font-semibold text-primary-foreground"><LockKeyhole size={16} />Entrar</span></div></div>
    </div>
    <p className="text-base leading-relaxed text-muted-foreground">{logoUrl ? "Sua logo aparece como marca-d’água atrás do conteúdo. A imagem não cobre os campos de acesso." : "Escolha a logo para visualizar o fundo antes de publicar."}</p>
  </section>;
}
