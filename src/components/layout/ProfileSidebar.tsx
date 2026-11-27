import { Link } from "react-router-dom";
import { LogOut } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { SCHOOL_NAV } from "@/constants/schoolaiNavigation";
import ProfileSchoolIdentity from "@/components/layout/ProfileSchoolIdentity";
import type { SchoolRole } from "@/types/schoolai";
interface Props { role: SchoolRole; base: string; search: string; section: string; schoolName?: string; demo: boolean }
export default function ProfileSidebar({ role, base, search, section, schoolName, demo }: Props) {
  const { logout } = useAuth();
  if (role === "family" || role === "student") return null;
  return <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col border-r border-border bg-background lg:flex xl:w-64"><div className="py-7"><ProfileSchoolIdentity compact schoolName={schoolName} /></div><nav aria-label="Áreas do perfil" className="flex-1 space-y-1 overflow-y-auto px-3 pb-4">{SCHOOL_NAV.filter(item => item.roles.includes(role) && !["marca", "aparencia", "implantacao"].includes(item.id)).map(item => <Link key={item.id} to={`${base}/${item.id}${search}`} aria-current={section === item.id ? "page" : undefined} className={`flex min-h-12 items-center gap-3 rounded-2xl px-4 py-3 text-base transition-transform duration-200 hover:translate-x-1 hover:bg-accent ${section === item.id ? "bg-secondary font-semibold text-foreground" : "text-muted-foreground"}`}><item.icon className={section === item.id ? "text-primary" : ""} size={23} strokeWidth={1.8} aria-hidden="true" />{item.id === "inicio" ? "Painel" : item.label}</Link>)}</nav><div className="border-t border-border p-4">{demo ? <Link to="/login" className="school-button-secondary w-full">Acessar conta real</Link> : <button type="button" className="school-button-secondary w-full" onClick={() => { void logout().catch((error: Error) => toast.error(error.message)); }}><LogOut size={20} />Sair</button>}</div></aside>;
}
