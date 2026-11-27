import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import LoginWelcome from "@/components/features/LoginWelcome";
import LoginBackdrop from "@/components/features/LoginBackdrop";
import LoginSchoolBackground from "@/components/features/LoginSchoolBackground";
import "@/styles/login.css";
import ParentAuthForm from "@/components/forms/ParentAuthForm";
import SchoolProfileSelector from "@/components/forms/SchoolProfileSelector";
export default function LoginPage() {
  const { user, loading, recovering } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const profile = params.get("perfil") || "family";
  useEffect(() => { if (!loading && user && !recovering) navigate(`/painel?perfil=${encodeURIComponent(profile)}`, { replace: true }); }, [user, loading, recovering, navigate, profile]);
  return <div className="escolaai academy-login">
    <LoginSchoolBackground />
    <LoginBackdrop />
    <main className="academy-login-layout">
      <LoginWelcome />
      <div className="academy-login-panel"><SchoolProfileSelector /><ParentAuthForm key={params.get("modo") || "login"} /></div>
    </main>
  </div>;
}
