import { CalendarDays, House, MessageCircle, Settings } from "lucide-react";
import { Link } from "react-router-dom";
interface Props { base: string; search: string; section: string; staff: boolean }
const ITEMS = [{ id: "inicio", label: "Início", icon: House }, { id: "calendario", label: "Agenda", icon: CalendarDays }, { id: "mensagens", label: "Mensagens", icon: MessageCircle }, { id: "configuracoes", label: "Configurações", icon: Settings }];
export default function ProfileBottomNavigation({ base, search, section, staff }: Props) {
  return <nav aria-label="Navegação principal" className={`fixed inset-x-0 bottom-0 z-40 mx-auto max-w-[1240px] ${staff ? "lg:hidden" : ""}`}><div className="profile-bottom-nav">{ITEMS.map(item => <Link key={item.id} to={`${base}/${item.id}${search}`} aria-current={section === item.id ? "page" : undefined}><item.icon size={26} strokeWidth={1.8} aria-hidden="true" /><span>{item.label}</span></Link>)}</div></nav>;
}
