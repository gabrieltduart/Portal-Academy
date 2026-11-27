import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { lazy, Suspense } from "react";
import { useAuth } from "@/hooks/useAuth";
import { usePlatformBrand } from "@/hooks/usePlatformBrand";
import LoginPage from "@/pages/LoginPage";
import NotFound from "@/pages/NotFound";
import { PARENT_SECTIONS } from "@/constants/parentNavigation";
const SchoolLandingPage = lazy(() => import("@/pages/SchoolLandingPage"));
const SchoolDashboard = lazy(() => import("@/pages/SchoolDashboard"));
const SchoolProfilePage = lazy(() => import("@/pages/SchoolProfilePage"));
const ParentDashboard = lazy(() => import("@/pages/ParentDashboard"));
const PasswordRecoveryPage = lazy(() => import("@/pages/PasswordRecoveryPage"));
const LegacySchoolChat = lazy(() => import("@/components/features/LegacySchoolChat"));
export default function App() {
  const { user, loading, recovering } = useAuth();
  const { name } = usePlatformBrand();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const emailCallback = params.has("code") || (params.has("token_hash") && params.get("type") === "recovery") || params.has("error_code") || location.hash.includes("type=recovery");
  if (emailCallback && location.pathname !== "/recuperar-senha") return <Navigate to={{ pathname: "/recuperar-senha", search: location.search, hash: location.hash }} replace />;
  if (loading) return <p role="status" className="p-8 text-base">Carregando sua sessão no {name}…</p>;
  const denied = !user ? <Navigate to="/login" replace /> : recovering ? <Navigate to="/recuperar-senha" replace /> : null;
  const dashboard = denied || <SchoolDashboard />;
  const legacy = denied || <><div className="legacy-academy"><ParentDashboard /></div><LegacySchoolChat key={user?.id} /></>;
  const loginSearch = params.get("perfil") ? `?perfil=${encodeURIComponent(params.get("perfil")!)}` : "";
  const oldRoot = params.has("view") || params.has("presentation") || params.has("student");
  return <Suspense fallback={<p role="status" className="p-8 text-base">Carregando esta área…</p>}><Routes>
    <Route path="/" element={oldRoot ? <Navigate to={{ pathname: "/acompanhamento", search: location.search }} replace /> : user ? <Navigate to={recovering ? "/recuperar-senha" : `/painel${loginSearch}`} replace /> : <LoginPage />} />
    <Route path="/plataforma" element={<SchoolLandingPage />} />
    <Route path="/login" element={user ? <Navigate to={recovering ? "/recuperar-senha" : `/painel${loginSearch}`} replace /> : <LoginPage />} />
    <Route path="/recuperar-senha" element={<PasswordRecoveryPage />} />
    <Route path="/painel/:section?" element={dashboard} />
    <Route path="/aluno/:section?" element={denied || <SchoolProfilePage role="student" />} />
    <Route path="/professor/:section?" element={denied || <SchoolProfilePage role="teacher" />} />
    <Route path="/responsavel/:section?" element={denied || <SchoolProfilePage role="family" />} />
    <Route path="/administracao/:section?" element={denied || <SchoolProfilePage role="admin" />} />
    <Route path="/demonstracao/:section?" element={<SchoolDashboard demo />} />
    {PARENT_SECTIONS.map(section => <Route key={section.id} path={section.path} element={legacy} />)}
    <Route path="*" element={<NotFound />} />
  </Routes></Suspense>;
}
