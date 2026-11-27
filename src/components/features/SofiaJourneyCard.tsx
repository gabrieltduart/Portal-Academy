import { GraduationCap, BookOpen, CircleAlert } from "lucide-react";
import type { SofiaReport, Student } from "@/types";

interface SofiaJourneyCardProps {
  student: Student;
  report: SofiaReport;
}

export default function SofiaJourneyCard({ student, report }: SofiaJourneyCardProps) {
  return (
    <aside className="min-w-0 space-y-6 rounded-3xl border border-border bg-card p-6 text-foreground shadow-card">
      <div className="flex items-center gap-3">
        <GraduationCap size={24} aria-hidden="true" />
        <h2 className="font-heading text-xl font-semibold">Jornada de {student.name.split(" ")[0]}</h2>
      </div>
      <p className="text-base leading-relaxed">Converse com Sofia sobre notas, frequência e como apoiar os estudos em casa.</p>
      <dl className="grid grid-cols-2 gap-4 rounded-2xl bg-accent p-4">
        <div><dt className="text-base">Média geral</dt><dd className="mt-1 text-2xl font-bold">{student.overallAverage.toLocaleString("pt-BR")}</dd></div>
        <div><dt className="text-base">Frequência</dt><dd className="mt-1 text-2xl font-bold">{student.attendance}%</dd></div>
      </dl>
      <section className="space-y-3">
        <h3 className="flex items-center gap-2 text-lg font-semibold"><BookOpen size={20} aria-hidden="true" />Resumo do bimestre</h3>
        <p className="text-base leading-relaxed">{report.summary}</p>
      </section>
      <section className="space-y-3 border-t border-border pt-6">
        <h3 className="flex items-center gap-2 text-lg font-semibold"><CircleAlert size={20} aria-hidden="true" />Ponto de atenção</h3>
        <p className="text-base leading-relaxed">{report.attentionPoints[0] || "Nenhum ponto de atenção registrado."}</p>
      </section>
      <p className="text-sm leading-relaxed">Sofia usa IA real para analisar os dados de exemplo disponíveis. Gere o resumo no painel para atualizar esta jornada e o PDF. A análise não substitui o boletim oficial nem a avaliação da escola.</p>
    </aside>
  );
}
