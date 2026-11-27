import { Link } from "react-router-dom";
import { SCHOOL_NAV } from "@/constants/schoolaiNavigation";
import { PROFILE_SHORTCUTS } from "@/constants/profileShortcuts";
import type { SchoolRole } from "@/types/schoolai";
interface Props { role: SchoolRole; base: string; search: string }
export default function ProfileShortcuts({ role, base, search }: Props) {
  return <nav aria-label="Atalhos do seu perfil" className="profile-shortcuts">{PROFILE_SHORTCUTS[role].map((id, index) => {
    const item = SCHOOL_NAV.find(nav => nav.id === id && nav.roles.includes(role));
    return item ? <Link key={id} to={`${base}/${id}${search}`} className={`profile-shortcut ${index === 0 ? "profile-shortcut-featured" : ""}`}><item.icon size={36} strokeWidth={1.8} aria-hidden="true" /><span>{id === "pedagogia" ? "Psicopedagogia" : id === "calendario" ? "Agenda escolar" : id === "tarefas" ? "Tarefas" : item.label}</span></Link> : null;
  })}</nav>;
}
