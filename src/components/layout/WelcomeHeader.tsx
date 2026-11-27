import { Link, useLocation } from "react-router-dom";
import { GraduationCap, ShieldCheck, LockKeyhole } from "lucide-react";
import { usePlatformBrand } from "@/hooks/usePlatformBrand";

export default function WelcomeHeader() {
  const { pathname } = useLocation();
  const { name } = usePlatformBrand();
  return <header className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-8 lg:px-12">
    <Link to="/login" className="flex min-h-11 items-center gap-3 rounded-xl focus-visible:ring-2 focus-visible:ring-ring" aria-label={`${name}, início`}>
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-ring bg-primary"><GraduationCap size={28} aria-hidden="true" /></span>
      <span className="font-heading text-xl font-bold tracking-tight [overflow-wrap:anywhere]">{name}<span className="block text-xs font-normal tracking-[0.16em]">ESCOLA E FAMÍLIA, MAIS PERTO</span></span>
    </Link>
    <nav aria-label="Navegação de entrada" className="flex items-center gap-4 sm:gap-8">
      <p className="hidden items-center gap-2 text-sm font-medium sm:flex"><ShieldCheck size={18} aria-hidden="true" />Um espaço seguro para sua família</p>
      {pathname !== "/login" && <Link to="/login" className="sofia-secondary !bg-transparent"><LockKeyhole size={18} aria-hidden="true" /><span>Voltar ao login</span></Link>}
    </nav>
  </header>;
}
