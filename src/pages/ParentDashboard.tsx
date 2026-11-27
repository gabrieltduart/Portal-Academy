import { useAuth } from "@/hooks/useAuth";
import { useParentJourney } from "@/hooks/useParentJourney";
import { useSupportAccess } from "@/hooks/useSupportAccess";
import { useHealthAccess } from "@/hooks/useHealthAccess";
import Sidebar from "@/components/layout/Sidebar";
import ParentPageHeader from "@/components/features/ParentPageHeader";
import ParentWorkspace from "@/components/features/ParentWorkspace";
import HealthReminder from "@/components/features/HealthReminder";
import PresentationProvider from "@/components/features/PresentationProvider";
import PresentationBar from "@/components/features/PresentationBar";
import PresentationHealthReminder from "@/components/features/PresentationHealthReminder";
import { PARENT_SECTIONS } from "@/constants/parentNavigation";

export default function ParentDashboard() {
  const { user } = useAuth();
  const journey = useParentJourney();
  const supportAccess = useSupportAccess(!journey.presentation);
  const healthAccess = useHealthAccess(!journey.presentation);
  if (!user) return null;
  const navItems = PARENT_SECTIONS.filter(section => !section.access || journey.presentation || (section.access === "support" ? supportAccess.isStaff : healthAccess.isStaff));
  return <PresentationProvider key={user.id}><div className="flex min-h-screen flex-col bg-background lg:flex-row">
    <a href="#parent-content" className="sr-only z-50 rounded-xl bg-card p-4 text-base font-semibold focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:ring-2 focus:ring-ring">Pular para o conteúdo</a>
    <Sidebar user={user} navItems={navItems} activeTab={journey.tab} onTabChange={tab => journey.update("view", tab)} onLogout={() => undefined} />
    <main id="parent-content" tabIndex={-1} className="min-w-0 flex-1 focus:outline-none">
      <ParentPageHeader journey={journey} />
      <div className="space-y-6 p-4 sm:p-6 xl:p-8">
        <PresentationBar active={journey.presentation} tab={journey.tab} onToggle={active => journey.update("presentation", active ? "on" : "off")} onOpen={tab => journey.update("view", tab)} />
        {journey.tab === "dashboard" && (journey.presentation ? <PresentationHealthReminder onOpen={() => journey.update("view", "health")} /> : <HealthReminder key={user.id} onOpen={studentId => journey.update("view", "health", studentId)} />)}
        <ParentWorkspace key={`${user.id}-${journey.presentation ? "demo" : "real"}-${journey.tab}`} journey={journey} />
      </div>
    </main>
  </div></PresentationProvider>;
}
