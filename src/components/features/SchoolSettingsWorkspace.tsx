import { Link } from "react-router-dom";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import SchoolNameForm from "@/components/forms/SchoolNameForm";
import { usePlatformBrand } from "@/hooks/usePlatformBrand";
import type { SchoolView } from "@/types/schoolai";

interface Props { view: SchoolView; onDemoRename: (name: string) => void; search: string }
export default function SchoolSettingsWorkspace({ view, onDemoRename, search }: Props) {
  const { name } = usePlatformBrand();
  if (!view.school || view.role !== "admin") return <p role="status" className="school-card text-base">Selecione uma escola que você administra para alterar seu nome.</p>;
  const base = view.demo ? "/demonstracao" : "/painel";
  return <section className="grid items-start gap-6 lg:grid-cols-5">
    <div className="space-y-6 lg:col-span-3"><div className="school-card space-y-4 bg-accent p-6 sm:p-8"><p className="school-eyebrow">IDENTIFICAÇÃO DA ESCOLA</p><h2 className="font-heading text-2xl font-semibold">Sua escola, com o nome certo</h2><p className="text-base leading-relaxed">O nome atual é <strong>{view.school.name}</strong>. Altere quando precisar; as matrículas e os registros continuam vinculados à mesma escola.</p></div><SchoolNameForm school={view.school} role={view.role} demo={view.demo} onDemoRename={onDemoRename} /></div>
    <aside className="space-y-5 lg:col-span-2"><div className="school-card space-y-4 p-6"><ShieldCheck size={28} className="text-primary" aria-hidden="true" /><h3 className="font-heading text-xl font-semibold">Escola e plataforma são diferentes</h3><p className="text-base leading-relaxed text-muted-foreground">Aqui você altera somente a escola selecionada. A marca {name} continua usando a configuração global, com sua autorização e histórico próprios.</p><Link className="school-button-secondary" to={`${base}/marca${search}`}>Ver nome da plataforma<ArrowUpRight size={18} aria-hidden="true" /></Link><Link className="school-button-secondary" to={`${base}/aparencia${search}`}>Colocar logo no fundo<ArrowUpRight size={18} aria-hidden="true" /></Link></div><div className="school-card space-y-4 p-6"><h3 className="font-heading text-xl font-semibold">Precisa de um atendimento?</h3><p className="text-base leading-relaxed text-muted-foreground">Escolha psicologia ou equipe pedagógica e consulte horários publicados. Renomear a escola não modifica automaticamente os canais profissionais.</p><Link className="school-button-secondary" to={`${base}/pedagogia${search}`}>Abrir agendamentos<ArrowUpRight size={18} aria-hidden="true" /></Link></div></aside>
  </section>;
}
