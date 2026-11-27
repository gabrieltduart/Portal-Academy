import type { ReactNode } from "react";
import { ShieldCheck } from "lucide-react";
import SchoolPublicHeader from "@/components/layout/SchoolPublicHeader";
import SchoolLoginIntro from "@/components/features/SchoolLoginIntro";
interface Props { children: ReactNode }
export default function AccountAccessLayout({ children }: Props) {
  return <div className="escolaai min-h-screen bg-background text-foreground"><SchoolPublicHeader /><main className="mx-auto grid max-w-[1440px] items-start gap-10 px-4 py-10 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12 lg:py-16"><div className="lg:col-span-7"><SchoolLoginIntro /></div><div className="space-y-5 lg:col-span-5"><section id="entrar" className="school-card scroll-mt-6 p-5 shadow-card sm:p-8"><p className="school-eyebrow mb-5"><ShieldCheck size={18} />RECUPERAÇÃO SEGURA DA CONTA</p>{children}</section><p className="rounded-xl border border-border bg-accent p-4 text-base leading-relaxed text-muted-foreground">A recuperação exige confirmação pelo e-mail cadastrado. Os dados escolares permanecem protegidos.</p></div></main></div>;
}
