export type UserRole = "student" | "parent" | "teacher" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Student {
  id: string;
  name: string;
  grade: string;
  className: string;
  parentId: string;
  avatar?: string;
  overallAverage: number;
  attendance: number;
}

export interface Subject {
  id: string;
  name: string;
  icon: string;
  color: string;
  teacher: string;
  grade: number;
  activities: number;
  completedActivities: number;
  lastAssessment: string;
  trend: "up" | "down" | "stable";
}

export interface Activity {
  id: string;
  subjectId: string;
  title: string;
  type: "prova" | "trabalho" | "exercício" | "projeto";
  date: string;
  grade?: number;
  maxGrade: number;
  status: "pendente" | "entregue" | "avaliado";
}

export interface SofiaReport {
  studentName: string;
  period: string;
  overallStatus: "excelente" | "bom" | "atenção" | "crítico";
  summary: string;
  strengths: string[];
  attentionPoints: string[];
  recommendations: string[];
  subjects: { name: string; grade: number; trend: string }[];
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  type: "info" | "warning" | "success";
}
