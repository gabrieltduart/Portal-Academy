import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { CircleAlert } from "lucide-react";
import { useSchoolWorkspace } from "@/hooks/useSchoolWorkspace";
import { PROFILE_PATHS } from "@/lib/profileRoutes";
import ProfileSidebar from "@/components/layout/ProfileSidebar";
import ProfileBottomNavigation from "@/components/layout/ProfileBottomNavigation";
import ProfilePageHeader from "@/components/features/ProfilePageHeader";
import ProfileOverview from "@/components/features/ProfileOverview";
import ProfileStudentPicker from "@/components/features/ProfileStudentPicker";
import ProfileAccessDenied from "@/components/features/ProfileAccessDenied";
import ProfileCalendar from "@/components/features/ProfileCalendar";
import ProfileSettingsWorkspace from "@/components/features/ProfileSettingsWorkspace";
import StudentAccessWorkspace from "@/components/features/StudentAccessWorkspace";
import SchoolDemoBar from "@/components/features/SchoolDemoBar";
import SchoolRecordsWorkspace from "@/components/features/SchoolRecordsWorkspace";
import SchoolRecordDialog from "@/components/features/SchoolRecordDialog";
import SchoolLaunchGuide from "@/components/features/SchoolLaunchGuide";
import SchoolOnboarding from "@/components/features/SchoolOnboarding";
import SchoolSettingsWorkspace from "@/components/features/SchoolSettingsWorkspace";
import PlatformBrandForm from "@/components/forms/PlatformBrandForm";
import SchoolChatWidget from "@/components/features/SchoolChatWidget";
import SchoolErrorBoundary from "@/components/features/SchoolErrorBoundary";
import { SCHOOL_NAV } from "@/constants/schoolaiNavigation";
import type { SchoolEditorState, SchoolRole } from "@/types/schoolai";
import "@/styles/profiles.css";
const SchoolPedagogyWorkspace = lazy(() => import("@/components/features/SchoolPedagogyWorkspace"));
const PortalAppearanceWorkspace = lazy(() => import("@/components/features/PortalAppearanceWorkspace"));
const SupportWorkspace = lazy(() => import("@/components/features/SupportWorkspace"));
const PresentationSupportWorkspace = lazy(() => import("@/components/features/PresentationSupportWorkspace"));
const PresentationProvider = lazy(() => import("@/components/features/PresentationProvider"));
interface Props { demo?: boolean; requiredRole?: SchoolRole }
export default function SchoolDashboard({ demo = false, requiredRole }: Props) {
  const workspace = useSchoolWorkspace(demo);
  const { section = "inicio" } = useParams();
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const [editor, setEditor] = useState<SchoolEditorState | null>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const base = demo ? "/demonstracao" : PROFILE_PATHS[workspace.role];
  useEffect(() => { if (!demo && pathname.startsWith("/painel") && !workspace.loading && workspace.school) navigate(`${base}/${section}${search}`, { replace: true }); }, [demo, pathname, workspace.loading, workspace.school?.id, base, section, search, navigate]);
  const item = SCHOOL_NAV.find(tab => tab.id === section && tab.roles.includes(workspace.role));
  const edit = useCallback((value: SchoolEditorState) => setEditor(value), []);
  const close = useCallback(() => setEditor(null), []);
  const context = useMemo(() => ({ data: workspace.data, role: workspace.role, school: workspace.school, demo }), [workspace.data, workspace.role, workspace.school, demo]);
  const fallback = <p role="status" className="school-card py-8 text-base">Carregando os dados autorizados deste perfil…</p>;
  const mismatched = !!requiredRole && requiredRole !== workspace.role && !!workspace.school;
  const content = workspace.loading ? fallback
    : workspace.error ? <div role="alert" className="school-card space-y-4"><p className="flex items-center gap-2 text-base text-destructive"><CircleAlert size={22} />{workspace.error.message}</p><button type="button" className="school-button-secondary" onClick={workspace.retry}>Tentar novamente</button></div>
    : mismatched ? <ProfileAccessDenied role={workspace.role} base={base} search={search} />
    : !item ? <section className="school-card space-y-4"><h2 className="text-xl font-semibold">Área indisponível para seu perfil</h2><p className="text-base text-muted-foreground">As permissões são definidas pela escola.</p><Link className="school-button-secondary" to={`${base}${search}`}>Voltar ao início</Link></section>
    : section === "marca" ? <PlatformBrandForm demo={demo} />
    : section === "aparencia" ? <PortalAppearanceWorkspace demo={demo} />
    : section === "configuracoes" ? <ProfileSettingsWorkspace view={workspace} base={base} search={search} />
    : section === "implantacao" ? <SchoolLaunchGuide />
    : section === "pedagogia" ? <SchoolPedagogyWorkspace demo={demo} />
    : section === "mensagens" ? demo ? <PresentationProvider><PresentationSupportWorkspace kind="school" initialMode="message" /></PresentationProvider> : <SupportWorkspace kind="school" initialMode="message" />
    : !workspace.school ? <SchoolOnboarding onCreated={workspace.setSchool} />
    : section === "escola" ? <SchoolSettingsWorkspace view={workspace} onDemoRename={workspace.renameDemoSchool} search={search} />
    : section === "acessos" ? <StudentAccessWorkspace view={workspace} base={base} search={search} />
    : section === "calendario" ? <div className="grid items-start gap-6 lg:grid-cols-2"><ProfileCalendar tasks={workspace.data.tasks} /><div className="school-card space-y-4 p-6"><h2 className="text-xl font-semibold">Sua agenda, com informações reais</h2><p className="text-base leading-relaxed text-muted-foreground">O calendário usa as datas das atividades publicadas para sua matrícula ou suas turmas. Horários de aulas e ocorrências não são inventados.</p><Link className="school-button-secondary" to={`${base}/tarefas${search}`}>Consultar atividades</Link><Link className="school-button-secondary" to={`${base}/pedagogia${search}`}>Agendar psicologia ou pedagogia</Link></div></div>
    : item.kind ? <SchoolRecordsWorkspace kind={item.kind} view={workspace} onEdit={edit} />
    : <ProfileOverview view={workspace} students={workspace.students} selectedStudent={workspace.selectedStudent} setStudent={id => { setEditor(null); workspace.setStudent(id); }} base={base} search={search} onEdit={edit} onSofia={() => setChatOpen(true)} />;
  const staff = workspace.role === "teacher" || workspace.role === "admin";
  return <div className="escolaai academy-portal flex min-h-screen"><a href="#profile-main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-card focus:p-4">Pular para o conteúdo</a><ProfileSidebar role={workspace.role} demo={demo} base={base} search={search} section={section} schoolName={workspace.school?.name} /><main id="profile-main" className={`min-w-0 flex-1 ${staff ? "" : "profile-family-main"}`}><ProfilePageHeader view={workspace} accesses={workspace.accesses} setSchool={(id, role) => { setEditor(null); setChatOpen(false); const next = new URLSearchParams(search); next.set("school", id); next.set("perfil", role); next.delete("aluno"); navigate(`${PROFILE_PATHS[role]}/${section}?${next.toString()}`); }} base={base} search={search} /><div className="mx-auto max-w-[1440px] space-y-6 px-4 py-6 pb-52 sm:px-8 sm:py-8 sm:pb-52">{demo && <SchoolDemoBar role={workspace.role} setRole={role => { setEditor(null); setChatOpen(false); workspace.setRole(role); navigate(`/demonstracao?perfil=${role}`, { replace: true }); }} onReset={() => { setEditor(null); workspace.reset(); }} />}{section !== "inicio" && item && <header className="space-y-2"><Link className="school-nav-link text-base text-primary" to={`${base}${search}`}>Início / {item.label}</Link><h1 className="text-3xl font-bold">{item.label}</h1><p className="text-base leading-relaxed text-muted-foreground">{item.description}</p></header>}{!staff && section !== "inicio" && workspace.school && !workspace.loading && !workspace.error && !mismatched && <ProfileStudentPicker students={workspace.students} selected={workspace.selectedStudent} classes={workspace.data.classes} studentProfile={workspace.role === "student"} onChange={id => { setEditor(null); workspace.setStudent(id); }} />}<SchoolErrorBoundary key={`${workspace.school?.id}-${workspace.role}-${section}-${workspace.selectedStudent?.id}`}><Suspense fallback={fallback}>{content}</Suspense></SchoolErrorBoundary></div></main><ProfileBottomNavigation base={base} search={search} section={section} staff={staff} />{editor && <SchoolRecordDialog key={`${workspace.school?.id}-${workspace.role}-${editor.kind}-${editor.record?.id || "new"}`} editor={editor} view={workspace} onClose={close} />}{!mismatched && <SchoolChatWidget key={`${workspace.school?.id}-${workspace.role}-${workspace.selectedStudent?.id}-${workspace.generation}`} context={context} open={chatOpen} onOpenChange={setChatOpen} />}</div>;
}
