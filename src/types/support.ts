export type SupportKind = "psychology" | "school";
export type SupportRole = "psychologist" | "coordinator" | "teacher" | "office";
export type AppointmentStatus = "solicitado" | "confirmado" | "recusado" | "cancelado" | "realizado";
export interface SupportContact {
  id: string; user_id: string; display_name: string; school_name: string;
  role: SupportRole; crp: string | null; description: string; active: boolean; verified: boolean;
}
export interface SupportSlot {
  id: string; contact_id: string; starts_at: string; ends_at: string;
  format: "online" | "presencial"; location: string;
}
export interface SupportAppointment {
  id: string; user_id: string; contact_id: string; slot_id: string;
  subject: string; status: AppointmentStatus; created_at: string; updated_at: string;
  contact: SupportContact | null; slot: SupportSlot | null; parent_name?: string;
}
export interface SupportThread {
  id: string; user_id: string; contact_id: string; created_at: string; parent_name?: string;
}
export interface SupportMessage {
  id: string; thread_id: string; user_id: string; content: string; created_at: string;
}
export interface SupportInbox { threads: SupportThread[]; appointments: SupportAppointment[] }
