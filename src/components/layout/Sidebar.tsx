import { useState } from "react";
import { LogOut, GraduationCap } from "lucide-react";
import { toast } from "sonner";
import type { User } from "@/types";
import { getRoleLabel } from "@/lib/auth";
import { useAuth } from "@/hooks/useAuth";
import { usePlatformBrand } from "@/hooks/usePlatformBrand";
import SidebarNavigation from "@/components/layout/SidebarNavigation";
import type { NavigationItem } from "@/types/navigation";

interface Props { user: User; activeTab: string; onTabChange: (tab: string) => void; onLogout: () => void; navItems: NavigationItem[] }
export default function Sidebar({ user, activeTab, onTabChange, onLogout, navItems }: Props) {
  const { logout } = useAuth();
  const { name } = usePlatformBrand();
  const [isLeaving, setLeaving] = useState(false);
  const handleLogout = () => {
    setLeaving(true);
    logout().then(onLogout).catch((error: Error) => { toast.error(error.message); setLeaving(false); });
  };
  return <aside className="academy-sidebar flex w-full shrink-0 flex-col border-b border-border bg-card text-foreground lg:min-h-screen lg:w-64 lg:border-b-0 lg:border-r">
    <div className="border-b border-border p-4 lg:p-6">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary"><GraduationCap size={26} aria-hidden="true" /></span>
        <div><p className="font-heading text-base font-bold">{name}</p><p className="text-base">Acesso autenticado</p></div>
      </div>
    </div>
    <div className="m-4 hidden rounded-2xl bg-muted p-4 lg:block">
      <p className="truncate text-base font-semibold">{user.name}</p>
      <p className="mt-1 text-base">{getRoleLabel(user.role)}</p>
      <p className="mt-3 text-base leading-relaxed">Cada área em uma aba independente.</p>
    </div>
    <p className="px-4 pt-3 text-base lg:hidden">Deslize o menu para escolher outra aba.</p>
    <SidebarNavigation items={navItems} activeTab={activeTab} onTabChange={onTabChange} />
    <div className="px-4 pb-4 lg:p-4"><button type="button" onClick={handleLogout} disabled={isLeaving} className="sofia-secondary w-full justify-start"><LogOut size={20} aria-hidden="true" />{isLeaving ? "Saindo…" : "Sair"}</button></div>
  </aside>;
}
export { LayoutDashboard, BookOpen, BarChart2, Bell, Users, FileText, Settings } from "lucide-react";
