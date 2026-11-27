import type { AppointmentStatus, SupportRole } from "@/types/support";

export const SUPPORT_ROLE_LABELS: Record<SupportRole, string> = {
  psychologist: "Psicólogo(a)", coordinator: "Coordenação", teacher: "Professor(a)", office: "Secretaria escolar",
};
export const APPOINTMENT_STATUS_LABELS: Record<AppointmentStatus, string> = {
  solicitado: "Aguardando confirmação", confirmado: "Confirmado", recusado: "Não confirmado", cancelado: "Cancelado", realizado: "Realizado",
};
export function supportDate(value: string): string {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" }).format(new Date(value));
}
export function supportTime(value: string): string {
  return new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" }).format(new Date(value));
}
