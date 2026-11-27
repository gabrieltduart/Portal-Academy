import type { SofiaReport } from "@/types";
import type { SofiaContext, SofiaStudent, SofiaResponseMode } from "@/types/sofia";
import { formatScore } from "@/lib/journeyMetrics";
import { writeJourneyIndicators, writeJourneyDetails } from "@/lib/pdfJourneyDetails";
import { createPdfLayout } from "@/lib/pdfLayout";
import { writeGradeTable } from "@/lib/pdfGradeTable";
import { getPlatformName } from "@/lib/platformBrandApi";

export interface ReportPdfData {
  report: SofiaReport;
  student: SofiaStudent;
  context?: SofiaContext;
  responseMode?: SofiaResponseMode;
}

const STATUS_LABELS: Record<SofiaReport["overallStatus"], string> = {
  excelente: "Excelente", bom: "Bom", atenção: "Atenção", crítico: "Crítico",
};

export async function downloadStudentReport({ report, student, context, responseMode = "ai" }: ReportPdfData): Promise<void> {
  const [{ jsPDF }, brandName] = await Promise.all([import("jspdf"), getPlatformName()]);
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  doc.setProperties({ title: `Boletim de ${report.studentName} - ${report.period}`, author: brandName, subject: "Acompanhamento acadêmico pela Sofia" });
  const layout = createPdfLayout(doc, report.studentName, brandName);
  const issuedAt = new Date().toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });

  layout.paragraph(`Aluno(a): ${report.studentName}`, 12, true);
  layout.paragraph(`Série: ${student.grade} | Turma: ${student.className}`);
  layout.paragraph(`Escola: ${context?.schoolName || "Não informada"}`);
  layout.paragraph(`Período: ${report.period}`);
  layout.paragraph(`Origem: ${context?.recordOrigin === "guardian" ? "Cadastro pessoal inserido pelo responsável, não verificado pela escola" : context?.source === "real" ? "Registros do aluno vinculado ao responsável autenticado" : "Dados demonstrativos de exemplo"}`, 10);
  layout.paragraph(`Processamento: ${responseMode === "basic" ? "Resumo básico automático dos registros, sem IA generativa" : "Resumo gerado por IA pela Sofia"}`, 10);
  layout.paragraph(`Emitido em: ${issuedAt}`, 10);
  layout.heading("1. Indicadores gerais");
  layout.paragraph(`${context?.recordOrigin === "guardian" ? "Média simples das notas pessoais cadastradas" : "Média geral registrada"}: ${formatScore(student.overallAverage, " / 10")}`);
  layout.paragraph(`${context?.recordOrigin === "guardian" ? "Presença nas aulas pessoais cadastradas (cobertura parcial)" : "Frequência escolar"}: ${formatScore(student.attendance, "% de presença")}`);
  layout.paragraph(`Avaliação geral: ${student.overallAverage === null ? "Dados insuficientes" : STATUS_LABELS[report.overallStatus]}`);
  if (context) writeJourneyIndicators(layout, context);
  layout.paragraph("O percentual considera somente os registros disponíveis. Consulte os registros detalhados de aulas por matéria ao final.", 10);

  layout.heading("2. Notas por disciplina");
  const subjects = context ? context.subjects.map(s => ({ name: s.name, grade: s.grade, trend: s.grade === null || s.previousGrade === null ? "Sem comparação" : s.trend === "up" ? "Subindo" : s.trend === "down" ? "Caindo" : "Estável" })) : report.subjects;
  writeGradeTable(layout, subjects);
  layout.paragraph(`Escala de notas: 0 a 10. Referência escolar: ${formatScore(context?.approvalAverage ?? 7)}. Não confirma aprovação final.`, 10);
  layout.heading("3. Resumo da jornada escolar");
  layout.paragraph(report.summary);

  const sections = [
    { title: "4. Pontos fortes", items: report.strengths },
    { title: "5. Pontos de atenção", items: report.attentionPoints },
    { title: "6. Recomendações aos responsáveis", items: report.recommendations },
  ];
  sections.forEach(({ title, items }) => {
    layout.heading(title);
    if (!items.length) layout.paragraph("Nenhum registro disponível neste período.");
    items.forEach((item, index) => layout.paragraph(`${index + 1}. ${item}`));
  });
  if (context) writeJourneyDetails(layout, context);
  layout.heading("Sobre este documento");
  if (context) layout.paragraph(context.coverageNote, 10);
  layout.paragraph(`Relatório de acompanhamento ${responseMode === "basic" ? "organizado automaticamente a partir dos registros, sem IA generativa" : "resumido por IA pela Sofia"}, com os registros disponíveis no ${brandName}. ${context?.source === "real" ? "Consulta limitada ao aluno vinculado e ao período selecionado." : "Este documento utiliza dados demonstrativos."} Não substitui o boletim oficial nem a orientação pedagógica da escola.`, 10);
  layout.finish();
  const safeName = report.studentName.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "").toLowerCase() || "aluno";
  const safePeriod = report.period.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "").toLowerCase();
  await doc.save(`boletim-${safeName}-${safePeriod}.pdf`, { returnPromise: true });
}
