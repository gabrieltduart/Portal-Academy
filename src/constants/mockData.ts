import { Student, Subject, Activity, Announcement, SofiaReport } from "@/types";

export const MOCK_USERS = [
  { id: "u1", name: "Carlos Silva", email: "carlos@escola.com", role: "student" as const },
  { id: "u2", name: "Ana Silva", email: "ana@email.com", role: "parent" as const },
  { id: "u3", name: "Prof. Mariana", email: "mariana@escola.com", role: "teacher" as const },
  { id: "u4", name: "Coord. Roberto", email: "roberto@escola.com", role: "admin" as const },
];

export const MOCK_STUDENT: Student = {
  id: "s1",
  name: "Carlos Silva",
  grade: "8º Ano",
  className: "8º B - Tarde",
  parentId: "u2",
  overallAverage: 7.8,
  attendance: 92,
};

export const MOCK_SUBJECTS: Subject[] = [
  {
    id: "sub1", name: "Tecnologia", icon: "💻", color: "blue",
    teacher: "Prof. Lucas Mendes", grade: 9.2,
    activities: 12, completedActivities: 11,
    lastAssessment: "2026-09-15", trend: "up",
  },
  {
    id: "sub2", name: "Matemática", icon: "➗", color: "purple",
    teacher: "Prof. Beatriz Costa", grade: 6.5,
    activities: 15, completedActivities: 13,
    lastAssessment: "2026-09-20", trend: "down",
  },
  {
    id: "sub3", name: "Português", icon: "📖", color: "green",
    teacher: "Prof. Sandra Lima", grade: 8.0,
    activities: 14, completedActivities: 14,
    lastAssessment: "2026-09-18", trend: "stable",
  },
  {
    id: "sub4", name: "Ciências", icon: "🔬", color: "teal",
    teacher: "Prof. André Souza", grade: 7.5,
    activities: 10, completedActivities: 9,
    lastAssessment: "2026-09-12", trend: "up",
  },
  {
    id: "sub5", name: "História", icon: "🏛️", color: "amber",
    teacher: "Prof. Camila Nunes", grade: 8.3,
    activities: 11, completedActivities: 10,
    lastAssessment: "2026-09-16", trend: "up",
  },
  {
    id: "sub6", name: "Geografia", icon: "🌍", color: "green",
    teacher: "Prof. Paulo Ribeiro", grade: 7.9,
    activities: 10, completedActivities: 9,
    lastAssessment: "2026-09-14", trend: "stable",
  },
  {
    id: "sub7", name: "Biologia", icon: "🧬", color: "teal",
    teacher: "Prof. Fátima Alves", grade: 8.1,
    activities: 9, completedActivities: 9,
    lastAssessment: "2026-09-10", trend: "up",
  },
  {
    id: "sub8", name: "Educação Física", icon: "⚽", color: "red",
    teacher: "Prof. Rafael Torres", grade: 9.5,
    activities: 8, completedActivities: 8,
    lastAssessment: "2026-09-08", trend: "stable",
  },
];

export const MOCK_ACTIVITIES: Activity[] = [
  { id: "a1", subjectId: "sub1", title: "Projeto: Desenvolvimento de App Mobile", type: "projeto", date: "2026-10-15", grade: 9.5, maxGrade: 10, status: "avaliado" },
  { id: "a2", subjectId: "sub2", title: "Prova Bimestral — Equações do 2º Grau", type: "prova", date: "2026-10-10", grade: 5.5, maxGrade: 10, status: "avaliado" },
  { id: "a3", subjectId: "sub3", title: "Redação Dissertativa — Meio Ambiente", type: "trabalho", date: "2026-10-08", grade: 8.0, maxGrade: 10, status: "avaliado" },
  { id: "a4", subjectId: "sub1", title: "Lista de Exercícios — Programação em Python", type: "exercício", date: "2026-10-20", maxGrade: 10, status: "pendente" },
  { id: "a5", subjectId: "sub4", title: "Relatório de Experimento — Fotossíntese", type: "trabalho", date: "2026-10-18", maxGrade: 10, status: "entregue" },
  { id: "a6", subjectId: "sub5", title: "Prova — Revolução Industrial", type: "prova", date: "2026-10-22", maxGrade: 10, status: "pendente" },
  { id: "a7", subjectId: "sub2", title: "Lista de Exercícios — Funções", type: "exercício", date: "2026-09-25", grade: 7.0, maxGrade: 10, status: "avaliado" },
  { id: "a8", subjectId: "sub7", title: "Seminário — Genética", type: "trabalho", date: "2026-09-28", grade: 9.0, maxGrade: 10, status: "avaliado" },
];

export const MOCK_ANNOUNCEMENTS: Announcement[] = [
  { id: "ann1", title: "Reunião de Pais — 3º Bimestre", content: "Prezados pais, a reunião de entrega de boletins do 3º bimestre será realizada no dia 25/10 às 14h no auditório principal.", date: "2026-10-05", type: "info" },
  { id: "ann2", title: "Semana de Tecnologia 2026", content: "Entre os dias 18 e 22 de outubro acontece a Semana de Tecnologia! Palestras, workshops e feira de projetos. Todos os alunos participarão.", date: "2026-10-03", type: "success" },
  { id: "ann3", title: "Atenção: Recuperação de Matemática", content: "Alunos com média abaixo de 7.0 em Matemática devem comparecer às aulas de reforço às terças e quintas, das 7h às 8h.", date: "2026-10-01", type: "warning" },
];

export const MOCK_SOFIA_REPORT: SofiaReport = {
  studentName: "Carlos Silva",
  period: "3º Bimestre 2026",
  overallStatus: "bom",
  summary: "Carlos está tendo um desempenho geral positivo neste bimestre, com destaque especial em Tecnologia e Educação Física. Apresenta atenção necessária em Matemática, onde houve queda de rendimento em relação ao bimestre anterior. A frequência escolar está dentro do esperado e sua participação em sala é ativa na maioria das disciplinas.",
  strengths: [
    "Excelente desempenho em Tecnologia (nota 9.2), demonstrando aptidão e interesse pela área",
    "Frequência acima de 90%, mostrando compromisso com os estudos",
    "Evolução positiva em Ciências e História no último mês",
    "Entrega de atividades dentro dos prazos na maioria das matérias",
  ],
  attentionPoints: [
    "Matemática com média 6.5 — abaixo da média exigida de 7.0 para aprovação",
    "Queda de rendimento em Matemática nos últimos dois bimestres consecutivos",
    "Atividade pendente em Tecnologia que representa 15% da nota",
  ],
  recommendations: [
    "Matricular Carlos nas aulas de reforço de Matemática (terças e quintas, 7h–8h)",
    "Acompanhar a entrega da lista de exercícios de Python que está pendente",
    "Conversar com Carlos sobre estratégias de estudo para Matemática — pode ajudar criar uma rotina de 20 min diários",
    "Elogiar o desempenho em Tecnologia para manter a motivação",
  ],
  subjects: [
    { name: "Tecnologia", grade: 9.2, trend: "📈 Subindo" },
    { name: "Matemática", grade: 6.5, trend: "📉 Caindo" },
    { name: "Português", grade: 8.0, trend: "➡️ Estável" },
    { name: "Ciências", grade: 7.5, trend: "📈 Subindo" },
    { name: "História", grade: 8.3, trend: "📈 Subindo" },
    { name: "Geografia", grade: 7.9, trend: "➡️ Estável" },
    { name: "Biologia", grade: 8.1, trend: "📈 Subindo" },
    { name: "Ed. Física", grade: 9.5, trend: "➡️ Estável" },
  ],
};

export const TEACHER_CLASS_STUDENTS = [
  { id: "s1", name: "Carlos Silva", average: 7.8, attendance: 92, trend: "stable" },
  { id: "s2", name: "Beatriz Almeida", average: 9.1, attendance: 98, trend: "up" },
  { id: "s3", name: "Diego Ferreira", average: 5.9, attendance: 78, trend: "down" },
  { id: "s4", name: "Fernanda Gomes", average: 8.4, attendance: 95, trend: "up" },
  { id: "s5", name: "Gustavo Pereira", average: 7.2, attendance: 88, trend: "stable" },
  { id: "s6", name: "Helena Santos", average: 9.6, attendance: 99, trend: "up" },
  { id: "s7", name: "Igor Oliveira", average: 6.3, attendance: 82, trend: "down" },
  { id: "s8", name: "Juliana Rocha", average: 8.7, attendance: 94, trend: "up" },
];

export const ADMIN_STATS = {
  totalStudents: 487,
  totalTeachers: 34,
  averageGrade: 7.6,
  averageAttendance: 91,
  byGrade: [
    { grade: "6º Ano", students: 98, average: 7.9 },
    { grade: "7º Ano", students: 102, average: 7.5 },
    { grade: "8º Ano", students: 95, average: 7.4 },
    { grade: "9º Ano", students: 89, average: 7.8 },
    { grade: "1º EM", students: 103, average: 7.6 },
  ],
};
