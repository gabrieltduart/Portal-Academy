import { Building2, GraduationCap, HeartHandshake, BookOpen } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { SchoolRole } from "@/types/schoolai";
export interface AccessProfile { id: SchoolRole; label: string; title: string; description: string; icon: LucideIcon }
export const ACCESS_PROFILES: AccessProfile[] = [
  { id: "student", label: "Aluno", title: "Meu espaço de estudos", description: "Suas notas, tarefas e agenda escolar.", icon: GraduationCap },
  { id: "teacher", label: "Professor", title: "Meu espaço de ensino", description: "Suas turmas, notas e atividades.", icon: BookOpen },
  { id: "family", label: "Responsável", title: "Acompanhamento da família", description: "A jornada dos alunos vinculados à sua conta.", icon: HeartHandshake },
  { id: "admin", label: "Administração", title: "Gestão da escola", description: "Equipe, matrículas e permissões de acesso.", icon: Building2 },
];
export const DEMO_PROFILE_NAMES: Record<SchoolRole, string> = { student: "Alex M.", teacher: "Rafael Lima", family: "Juliana Martins", admin: "Marina Costa" };
