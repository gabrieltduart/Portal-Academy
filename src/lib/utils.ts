import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getGradeColor(grade: number): string {
  if (grade >= 9) return "text-emerald-600";
  if (grade >= 7) return "text-blue-600";
  if (grade >= 5) return "text-amber-600";
  return "text-red-600";
}

export function getGradeBg(grade: number): string {
  if (grade >= 9) return "bg-emerald-50 border-emerald-200";
  if (grade >= 7) return "bg-blue-50 border-blue-200";
  if (grade >= 5) return "bg-amber-50 border-amber-200";
  return "bg-red-50 border-red-200";
}

export function getGradeLabel(grade: number): string {
  if (grade >= 9) return "Excelente";
  if (grade >= 7) return "Bom";
  if (grade >= 5) return "Regular";
  return "Crítico";
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("pt-BR");
}

export function getSubjectColorClasses(color: string): { bg: string; text: string; border: string; light: string } {
  const map: Record<string, { bg: string; text: string; border: string; light: string }> = {
    blue: { bg: "bg-blue-600", text: "text-blue-600", border: "border-blue-200", light: "bg-blue-50" },
    purple: { bg: "bg-purple-600", text: "text-purple-600", border: "border-purple-200", light: "bg-purple-50" },
    green: { bg: "bg-emerald-600", text: "text-emerald-600", border: "border-emerald-200", light: "bg-emerald-50" },
    teal: { bg: "bg-teal-600", text: "text-teal-600", border: "border-teal-200", light: "bg-teal-50" },
    amber: { bg: "bg-amber-500", text: "text-amber-600", border: "border-amber-200", light: "bg-amber-50" },
    red: { bg: "bg-red-500", text: "text-red-600", border: "border-red-200", light: "bg-red-50" },
  };
  return map[color] ?? map["blue"];
}
