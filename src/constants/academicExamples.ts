import type { PeriodChoice, SofiaContext, StudentChoice } from "@/types/sofia";

// Fictional frontend-only examples. Never stored in the database or sent as real records.
export const ACADEMIC_EXAMPLE_STUDENT: StudentChoice = {
  id: "academic-example", name: "Alex (aluno fictício)", grade: "8º ano", className: "Turma B",
  schoolName: "Escola Horizonte (fictícia)",
};
export const ACADEMIC_EXAMPLE_PERIODS: PeriodChoice[] = [
  { id: "example-month", label: "Novembro de 2026 · exemplo", kind: "month", start: "2026-11-01", end: "2026-11-30" },
  { id: "example-quarter", label: "4º trimestre de 2026 · exemplo", kind: "quarter", start: "2026-10-01", end: "2026-12-31" },
];
const EXAMPLE_SUBJECTS: SofiaContext["subjects"] = [
  { name: "Tecnologia e Robótica", grade: 9.4, previousGrade: 8.8, trend: "up", teacher: "Marina (fictícia)", teacherNote: "Exemplo: desenvolveu um protótipo de sensor e explicou a lógica do programa." },
  { name: "Língua Portuguesa", grade: 8.2, previousGrade: 7.8, trend: "up", teacher: "Clara (fictícia)", teacherNote: "Exemplo: boa organização das ideias; pode revisar pontuação e acentuação." },
  { name: "Matemática", grade: 6.5, previousGrade: 7.0, trend: "down", teacher: "Rafael (fictício)", teacherNote: "Exemplo: precisa praticar operações com frações e resolução de equações." },
  { name: "Ciências", grade: 8.6, previousGrade: 8.0, trend: "up", teacher: "Beatriz (fictícia)", teacherNote: "Exemplo: relacionou os conceitos de energia às experiências propostas." },
  { name: "História", grade: 7.8, previousGrade: 7.8, trend: "stable", teacher: "André (fictício)", teacherNote: "Exemplo: pode aprofundar a comparação entre fontes históricas." },
  { name: "Geografia", grade: 8.4, previousGrade: 8.0, trend: "up", teacher: "Luana (fictícia)", teacherNote: "Exemplo: interpretou mapas e gráficos com clareza." },
  { name: "Inglês", grade: 8.7, previousGrade: 8.5, trend: "up", teacher: "Helena (fictícia)", teacherNote: "Exemplo: ampliou o vocabulário nas atividades de leitura." },
  { name: "Educação Física", grade: 9.0, previousGrade: 9.0, trend: "stable", teacher: "Diego (fictício)", teacherNote: "Exemplo: participou das atividades colaborativas propostas." },
];
const EXAMPLE_ACTIVITIES: SofiaContext["activities"] = [
  { title: "Protótipo de sensor com programação", subject: "Tecnologia e Robótica", type: "projeto", date: "2026-11-10", status: "pendente", grade: null, maxGrade: 10, submittedAt: null, teacherFeedback: "Exemplo: apresentar o protótipo e explicar o código." },
  { title: "Lista de frações e equações", subject: "Matemática", type: "exercício", date: "2026-11-04", status: "pendente", grade: null, maxGrade: 10, submittedAt: null, teacherFeedback: "Exemplo de tarefa com prazo vencido." },
  { title: "Relatório sobre fontes de energia", subject: "Ciências", type: "trabalho", date: "2026-11-04", status: "avaliado", grade: 8.6, maxGrade: 10, submittedAt: "2026-11-04T15:00:00-03:00", teacherFeedback: "Exemplo: relatório bem organizado, com boas conclusões." },
  { title: "Produção de texto argumentativo", subject: "Língua Portuguesa", type: "trabalho", date: "2026-11-05", status: "entregue", grade: null, maxGrade: 10, submittedAt: "2026-11-04T14:00:00-03:00", teacherFeedback: "Exemplo: entrega realizada; avaliação ainda não lançada." },
  { title: "Avaliação de leitura e vocabulário", subject: "Inglês", type: "prova", date: "2026-11-12", status: "pendente", grade: null, maxGrade: 10, submittedAt: null, teacherFeedback: null },
];
const EXAMPLE_ATTENDANCE: SofiaContext["attendanceRecords"] = ["2026-11-03", "2026-11-04"].flatMap(date => EXAMPLE_SUBJECTS.map(subject => ({
  date, subject: subject.name, status: date === "2026-11-04" && subject.name === "Matemática" ? "ausente" as const : "presente" as const,
  note: "Registro fictício de uma aula, apenas para demonstração.",
})));
const EXAMPLE_ENGAGEMENT: SofiaContext["engagementRecords"] = [
  { date: "2026-11-03", subject: "Tecnologia e Robótica", score: 95, note: "Exemplo fictício: colaboração no projeto de programação." },
  { date: "2026-11-03", subject: "Matemática", score: 72, note: "Exemplo fictício: participação nos exercícios guiados." },
  { date: "2026-11-04", subject: "Língua Portuguesa", score: 88, note: "Exemplo fictício: contribuição na discussão do texto." },
];
export function getAcademicExampleContext(period: PeriodChoice): SofiaContext {
  const inPeriod = (date: string) => date >= period.start && date <= period.end;
  const attendanceRecords = EXAMPLE_ATTENDANCE.filter(record => inPeriod(record.date));
  const grades = EXAMPLE_SUBJECTS.flatMap(subject => subject.grade === null ? [] : [subject.grade]);
  return {
    source: "demonstration", schoolName: ACADEMIC_EXAMPLE_STUDENT.schoolName, period: period.label,
    periodRange: { start: period.start, end: period.end, kind: period.kind },
    student: { firstName: "Alex", grade: "8º ano", className: "Turma B", overallAverage: Math.round(grades.reduce((sum, grade) => sum + grade, 0) / grades.length * 10) / 10,
      attendance: attendanceRecords.length ? Math.round(attendanceRecords.filter(record => record.status === "presente").length / attendanceRecords.length * 1000) / 10 : null },
    approvalAverage: 7, subjects: EXAMPLE_SUBJECTS,
    activities: EXAMPLE_ACTIVITIES.filter(activity => inPeriod(activity.date)), attendanceRecords,
    engagementRecords: EXAMPLE_ENGAGEMENT.filter(record => inPeriod(record.date)), announcements: [],
    coverageNote: "Aluno, escola, professores, matérias, notas, tarefas e frequência são exemplos fictícios. A média é simples entre as notas de exemplo; a presença considera apenas as aulas simuladas. Os exemplos de novembro aparecem nos dois recortes, sem representar um mês ou trimestre completo. Não são registros reais nem um boletim oficial.",
  };
}
