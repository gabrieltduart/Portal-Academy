import type { HealthFormValues } from "@/types/health";
import type { PresentationState } from "@/types/presentation";
import type { SupportKind } from "@/types/support";

export const PRESENTATION_CONTACTS: Record<SupportKind, { name: string; role: string; description: string }> = {
  psychology: { name: "Dra. Helena · personagem fictícia", role: "Psicóloga de demonstração · sem atendimento real", description: "Teste o pedido de horário e a conversa administrativa. Não existe profissional contratado nem CRP verificado neste exemplo." },
  school: { name: "Prof. Rafael · personagem fictício", role: "Coordenação escolar de demonstração", description: "Teste reuniões e a comunicação entre a família e a equipe da escola. Nenhuma pessoa real recebe estes pedidos." },
};
export const PRESENTATION_CHECKS = [
  { id: "dashboard", label: "Acompanhamento escolar" }, { id: "sofia", label: "Conversa com Sofia" },
  { id: "subjects", label: "Detalhes das matérias" }, { id: "tasks", label: "Tarefas e provas" },
  { id: "attendance", label: "Frequência e sala" }, { id: "health", label: "Ficha de saúde" },
  { id: "pedagogy", label: "Núcleo de Pedagogia e Apoio" },
  { id: "psychology", label: "Atendimento psicológico" }, { id: "school-contact", label: "Contato com a escola" },
  { id: "semester-notices", label: "Avisos semestrais" }, { id: "support-inbox", label: "Equipe · comunicação" },
  { id: "staff-health", label: "Equipe · fichas de saúde" },
  { id: "pdf", label: "Download do relatório PDF" },
];
export const PRESENTATION_HEALTH: HealthFormValues = {
  conditions: ["none"], otherCondition: "", diagnosisDetails: "", allergies: "no", allergyDetails: "",
  medications: "no", medicationDetails: "", resources: ["none"], privacyAccepted: false, shareWithStaff: false,
};
export function createPresentationState(): PresentationState {
  const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1); tomorrow.setHours(10, 0, 0, 0);
  return {
    slots: (["psychology", "school"] as const).flatMap((kind, group) => [0, 1, 2].map(index => ({
      id: `presentation-${kind}-${index}`, kind, startsAt: new Date(tomorrow.getTime() + index * 86400000 + group * 3600000).toISOString(), format: index === 1 ? "presencial" as const : "online" as const,
    }))),
    appointments: [], messages: { psychology: [], school: [] }, health: null, healthSavedAt: null,
    preferences: { email: true, whatsapp: true, consent: false }, notices: [], chat: {}, visited: [], checked: [],
  };
}
