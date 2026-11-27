import type { SchoolRole } from "@/types/schoolai";
export const PROFILE_SHORTCUTS: Record<SchoolRole, string[]> = {
  student: ["notas", "tarefas", "calendario", "avisos", "pedagogia"],
  family: ["notas", "frequencia", "calendario", "mensagens", "pedagogia"],
  teacher: ["turmas", "tarefas", "notas", "frequencia", "mensagens", "calendario"],
  admin: ["alunos", "equipe", "acessos", "turmas", "financeiro", "escola"],
};
