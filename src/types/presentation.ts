import type { Dispatch, SetStateAction } from "react";
import type { HealthFormValues } from "@/types/health";
import type { SofiaMessage } from "@/types/sofia";
import type { AppointmentStatus, SupportKind } from "@/types/support";

export interface PresentationSlot { id: string; kind: SupportKind; startsAt: string; format: "online" | "presencial" }
export interface PresentationAppointment { id: string; slot: PresentationSlot; subject: string; status: AppointmentStatus }
export interface PresentationMessage { id: string; from: "parent" | "staff"; content: string; time: string }
export interface PresentationNotice { id: string; channel: "email" | "whatsapp"; content: string; time: string }
export interface PresentationPreferences { email: boolean; whatsapp: boolean; consent: boolean }
export interface PresentationState {
  appointments: PresentationAppointment[]; slots: PresentationSlot[];
  messages: Record<SupportKind, PresentationMessage[]>;
  health: HealthFormValues | null; healthSavedAt: string | null;
  preferences: PresentationPreferences; notices: PresentationNotice[];
  chat: Record<string, SofiaMessage[]>; visited: string[]; checked: string[];
}
export interface PresentationContextValue {
  state: PresentationState; setState: Dispatch<SetStateAction<PresentationState>>;
  reset: () => void; markChecked: (id: string) => void;
}
