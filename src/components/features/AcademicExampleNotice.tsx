import { FlaskConical } from "lucide-react";

export default function AcademicExampleNotice() {
  return <section aria-label="Aviso de dados fictícios" className="flex items-start gap-4 rounded-2xl border border-border bg-accent p-4 sm:p-6">
    <FlaskConical size={24} className="mt-1 shrink-0" aria-hidden="true" />
    <div className="space-y-2">
      <h2 className="font-heading text-lg font-semibold">Modo de exemplo · dados fictícios</h2>
      <p className="text-base leading-relaxed">Explore notas de oito matérias, incluindo Tecnologia e Robótica, além de tarefas e presença em sala. Não é necessário cadastrar alunos: nenhum destes exemplos é um registro escolar real.</p>
    </div>
  </section>;
}
