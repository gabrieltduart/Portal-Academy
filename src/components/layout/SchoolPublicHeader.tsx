import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import SchoolBrand from "@/components/layout/SchoolBrand";
export default function SchoolPublicHeader() {
  return <header className="border-b border-border bg-background"><div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-8 lg:px-12"><SchoolBrand /><nav aria-label="Navegação principal" className="hidden items-center gap-8 lg:flex"><a className="school-nav-link" href="/plataforma#plataforma">A plataforma</a><a className="school-nav-link" href="/plataforma#perfis">Para sua escola</a><a className="school-nav-link" href="/plataforma#como-funciona">Como funciona</a></nav><div className="flex items-center gap-3"><Link className="school-nav-link" to="/login">Entrar</Link><Link className="school-button-secondary hidden sm:inline-flex" to="/login?modo=cadastro">Começar agora <ArrowUpRight size={18} aria-hidden="true" /></Link></div></div></header>;
}
