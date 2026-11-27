import { BookOpen, Clock3, ShieldCheck } from "lucide-react";

export default function PedagogyStudyGuide() {
  return <aside className="school-card space-y-5 p-5">
    <h3 className="font-heading text-xl font-semibold">Uma rotina possível</h3>
    <div className="space-y-3"><p className="flex items-center gap-2 text-base font-semibold"><Clock3 size={20} className="text-primary" aria-hidden="true" />Comece com um bloco curto</p><p className="text-base leading-relaxed text-muted-foreground">Escolha uma matéria, um objetivo e um horário viável. Faça pausas e adapte a duração com a família e os professores.</p></div>
    <div className="space-y-3"><p className="flex items-center gap-2 text-base font-semibold"><BookOpen size={20} className="text-primary" aria-hidden="true" />Pratique antes de reler</p><p className="text-base leading-relaxed text-muted-foreground">Tente explicar o conteúdo sem consultar o material. Depois confira, resolva uma questão e anote o que precisa revisar.</p></div>
    <div className="space-y-3 border-t border-border pt-5"><p className="flex items-center gap-2 text-base font-semibold"><ShieldCheck size={20} className="text-primary" aria-hidden="true" />Estudos, não atendimento clínico</p><p className="text-base leading-relaxed text-muted-foreground">O chat não recebe sua ficha de saúde, mensagens privadas ou agendamentos. Não digite diagnósticos ou relatos clínicos. As orientações não substituem a equipe pedagógica ou um psicólogo.</p></div>
  </aside>;
}
