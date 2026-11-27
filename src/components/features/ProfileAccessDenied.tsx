import { ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { SCHOOL_ROLE_LABELS } from "@/constants/schoolaiNavigation";
import type { SchoolRole } from "@/types/schoolai";
interface Props { role: SchoolRole; base: string; search: string }
export default function ProfileAccessDenied({ role, base, search }: Props) {
  const params = new URLSearchParams(search);
  params.set("perfil", role);
  return <section role="status" className="school-card space-y-4 p-6"><ShieldCheck className="text-primary" size={32} aria-hidden="true" /><h2 className="text-2xl font-semibold">Este perfil não está autorizado para sua conta</h2><p className="text-base leading-relaxed text-muted-foreground">O acesso disponível nesta escola é <strong className="text-foreground">{SCHOOL_ROLE_LABELS[role]}</strong>. A escolha no login ou a alteração do endereço não concede novas permissões. Para um vínculo diferente, procure a direção.</p><Link className="school-button" to={`${base}?${params.toString()}`}>Abrir meu painel autorizado</Link></section>;
}
