import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { parentTabHref } from "@/lib/parentNavigation";
import type { NavigationItem } from "@/types/navigation";

interface Props { items: NavigationItem[]; activeTab: string; onTabChange: (tab: string) => void }
export default function SidebarNavigation({ items, activeTab, onTabChange }: Props) {
  const { search } = useLocation();
  const groups = [...new Set(items.map(item => item.group || ""))];
  return <nav aria-label="Áreas do portal" className="flex gap-4 overflow-x-auto p-4 lg:flex-1 lg:flex-col lg:overflow-x-visible">
    {groups.map(group => <div key={group} className="flex shrink-0 gap-2 lg:flex-col">
      {group && <p className="hidden px-2 pb-1 text-base font-semibold lg:block">{group}</p>}
      {items.filter(item => (item.group || "") === group).map(item => {
        const className = cn("sofia-secondary shrink-0 justify-start whitespace-nowrap text-left lg:w-full lg:whitespace-normal", activeTab === item.id && "border-ring bg-primary font-semibold");
        const content = <><span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center">{item.icon}</span>{item.label}</>;
        return item.path ? <Link key={item.id} to={parentTabHref(item.id, search)} className={className} aria-current={activeTab === item.id ? "page" : undefined}>{content}</Link>
          : <button key={item.id} type="button" className={className} aria-current={activeTab === item.id ? "page" : undefined} onClick={() => onTabChange(item.id)}>{content}</button>;
      })}
    </div>)}
  </nav>;
}
