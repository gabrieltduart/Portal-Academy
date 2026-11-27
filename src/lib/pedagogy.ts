import { PRESENTATION_CONTACTS } from "@/constants/presentation";
import type { SupportAppointment } from "@/types/support";
import type { PresentationAppointment } from "@/types/presentation";
import type { PedagogyAppointment } from "@/types/pedagogy";

export function upcomingPedagogyAppointments(items: PedagogyAppointment[], now = Date.now()): PedagogyAppointment[] {
  return items.filter(item => ["solicitado", "confirmado"].includes(item.status) && Date.parse(item.startsAt) > now)
    .sort((first, second) => Date.parse(first.startsAt) - Date.parse(second.startsAt));
}
export function realPedagogyAppointments(items: SupportAppointment[]): PedagogyAppointment[] {
  return items.flatMap(item => item.slot ? [{
    id: item.id, title: item.subject, professional: item.contact ? `${item.contact.display_name} · ${item.contact.school_name}` : "Canal indisponível",
    location: `${item.slot.format === "online" ? "Online" : "Presencial"} · ${item.slot.location}`,
    startsAt: item.slot.starts_at, status: item.status, demo: false,
  }] : []);
}
export function demoPedagogyAppointments(items: PresentationAppointment[]): PedagogyAppointment[] {
  return items.map(item => ({
    id: item.id, title: item.subject, professional: PRESENTATION_CONTACTS[item.slot.kind].name,
    location: item.slot.format === "online" ? "Online · encontro fictício" : "Presencial · sala fictícia",
    startsAt: item.slot.startsAt, status: item.status, demo: true,
  }));
}
