import { useState } from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, ArrowUpRight } from "lucide-react";
import SchoolCreateForm from "@/components/forms/SchoolCreateForm";
import SchoolLoginAccess from "@/components/features/SchoolLoginAccess";
interface Props { onCreated: (id: string) => void }
export default function SchoolOnboarding({ onCreated }: Props) {
  const [creating, setCreating] = useState(false);
  return <section className="grid gap-6 lg:grid-cols-5"><div className="school-card space-y-5 bg-accent p-6 sm:p-8 lg:col-span-3"><ShieldCheck className="text-primary" size={30} /><h2 className="font-heading text-2xl font-semibold">Sua conta está pronta.<br />Vamos conectar sua escola.</h2><p className="text-base leading-relaxed text-muted-foreground">Ainda não há escola vinculada à sua conta. Se você é professor, aluno ou responsável, peça à direção para adicionar seu e-mail verificado. O perfil escolhido no login é apenas uma preferência.</p><Link to="/demonstracao" className="school-button">Explorar com dados fictícios <ArrowUpRight size={18} /></Link><SchoolLoginAccess /></div><div className="space-y-4 lg:col-span-2">{creating ? <SchoolCreateForm onCreated={onCreated} /> : <div className="school-card space-y-4"><h3 className="font-heading text-xl font-semibold">Você administra uma escola?</h3><p className="text-base leading-relaxed text-muted-foreground">Crie um novo espaço e configure os acessos de sua comunidade escolar.</p><button type="button" className="school-button-secondary" onClick={() => setCreating(true)}>Configurar minha escola</button></div>}<p className="px-2 text-sm leading-relaxed text-muted-foreground">Não use dados de crianças na demonstração. Para a operação real, revise as autorizações e as obrigações de privacidade da escola.</p></div></section>;
}
