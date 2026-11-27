import type { SofiaReport } from "@/types";
import type { SofiaContext, PeriodChoice } from "@/types/sofia";
import { MOCK_STUDENT, MOCK_SUBJECTS, MOCK_ACTIVITIES, MOCK_ANNOUNCEMENTS } from "@/constants/mockData";

export const DEMO_PERIODS: PeriodChoice[] = [
  { id: "demo-month", label: "Outubro de 2026", kind: "month", start: "2026-10-01", end: "2026-10-31" },
  { id: "demo-quarter", label: "4º Trimestre de 2026", kind: "quarter", start: "2026-10-01", end: "2026-12-31" },
];
export function createDemoContext(period: PeriodChoice): SofiaContext {
  return {
    source: "demonstration", schoolName: null, period: period.label,
    periodRange: { start: period.start, end: period.end, kind: period.kind },
    student: { firstName: MOCK_STUDENT.name.split(" ")[0], grade: MOCK_STUDENT.grade, className: MOCK_STUDENT.className, overallAverage: MOCK_STUDENT.overallAverage, attendance: MOCK_STUDENT.attendance },
    approvalAverage: 7,
    subjects: MOCK_SUBJECTS.map(({ name, grade, teacher }) => ({ name, grade, teacher, previousGrade: null, trend: "unknown", teacherNote: null })),
    activities: MOCK_ACTIVITIES.filter(a => a.date >= period.start && a.date <= period.end).map(a => ({ title: a.title, subject: MOCK_SUBJECTS.find(s => s.id === a.subjectId)?.name || "Não informada", type: a.type, date: a.date, status: a.status, grade: a.grade ?? null, maxGrade: a.maxGrade, submittedAt: null, teacherFeedback: null })),
    attendanceRecords: [], engagementRecords: [],
    announcements: MOCK_ANNOUNCEMENTS.filter(a => a.date >= period.start && a.date <= period.end).map(({ title, content, date }) => ({ title, content, date })),
    coverageNote: "Notas e frequência são indicadores consolidados de exemplo, sem recorte mensal ou trimestral. A agenda é filtrada pelo período. Datas de entrega, faltas detalhadas e engajamento não foram informados.",
  };
}
export function reportFromContext(name: string, context: SofiaContext): SofiaReport {
  const average = context.student.overallAverage;
  return { studentName: name, period: context.period, overallStatus: average === null ? "atenção" : average >= 9 ? "excelente" : average >= context.approvalAverage ? "bom" : "atenção",
    summary: "Aguardando a análise automática da Sofia. As informações acadêmicas disponíveis estão apresentadas abaixo.", strengths: [], attentionPoints: [], recommendations: [],
    subjects: context.subjects.filter(s => s.grade !== null).map(s => ({ name: s.name, grade: s.grade!, trend: s.previousGrade === null ? "Sem histórico comparativo" : s.trend === "up" ? "Subindo" : s.trend === "down" ? "Caindo" : "Estável" })),
  };
}
