// Presentation input and output use the browser timezone consistently.
export function presentationDate(value: string): string {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return "Horário de exemplo inválido";
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(date);
}
