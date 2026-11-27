import type { UserRole } from "@/types";

const STORAGE_KEY = "portal_academy_user";

export function logout(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function getRoleLabel(role: UserRole): string {
  const labels: Record<UserRole, string> = {
    student: "Aluno",
    parent: "Responsável",
    teacher: "Professor(a)",
    admin: "Coordenador(a)",
  };
  return labels[role];
}

export function getRoleColor(role: UserRole): string {
  const colors: Record<UserRole, string> = {
    student: "bg-blue-100 text-blue-700",
    parent: "bg-green-100 text-green-700",
    teacher: "bg-purple-100 text-purple-700",
    admin: "bg-amber-100 text-amber-700",
  };
  return colors[role];
}
