import type { AppointmentStatus, SupportKind } from "@/types/support";

export interface PedagogyDialogState {
  mode: "booking" | "message" | "study";
  kind: SupportKind;
}
export interface PedagogyAppointment {
  id: string;
  title: string;
  professional: string;
  location: string;
  startsAt: string;
  status: AppointmentStatus;
  demo: boolean;
}
