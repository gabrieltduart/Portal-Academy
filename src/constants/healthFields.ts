export const CONDITION_VALUES = ["none", "physical", "visual", "hearing", "intellectual", "autism", "adhd", "gifted", "other"] as const;
export const RESOURCE_VALUES = ["none", "mobility", "reading", "libras", "mediator"] as const;
export interface HealthOption { value: string; label: string }
export const HEALTH_CONDITIONS: HealthOption[] = [
  { value: "none", label: "Não possui condição informada" },
  { value: "physical", label: "Deficiência física / motora" },
  { value: "visual", label: "Deficiência visual" },
  { value: "hearing", label: "Deficiência auditiva" },
  { value: "intellectual", label: "Deficiência intelectual" },
  { value: "autism", label: "TEA · Transtorno do Espectro Autista" },
  { value: "adhd", label: "TDAH · Transtorno do Déficit de Atenção com Hiperatividade" },
  { value: "gifted", label: "Altas habilidades / superdotação" },
  { value: "other", label: "Outra condição" },
];
export const HEALTH_RESOURCES: HealthOption[] = [
  { value: "none", label: "Nenhum recurso informado" },
  { value: "mobility", label: "Cadeira de rodas / andador / muletas" },
  { value: "reading", label: "Leitor de tela / Braille / fonte ampliada" },
  { value: "libras", label: "Intérprete de Libras" },
  { value: "mediator", label: "Acompanhante terapêutico (AT) / mediador" },
];
export function healthLabels(values: string[], options: HealthOption[]): string {
  return values.map(value => options.find(option => option.value === value)?.label || "Não informado").join("; ");
}
