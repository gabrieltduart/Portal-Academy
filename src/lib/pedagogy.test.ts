import { assertSchoolCheck } from "@/lib/schoolaiTestAssertions";
import { demoPedagogyAppointments, realPedagogyAppointments, upcomingPedagogyAppointments } from "@/lib/pedagogy";
import { PARENT_SECTIONS } from "@/constants/parentNavigation";
import { SCHOOL_NAV } from "@/constants/schoolaiNavigation";
import type { PedagogyAppointment } from "@/types/pedagogy";
import type { SupportAppointment } from "@/types/support";

export function runPedagogyChecks(): string {
  const now = Date.parse("2026-11-09T12:00:00Z");
  const base: PedagogyAppointment = { id: "first", title: "Pedido de exemplo", professional: "Personagem de teste", location: "Sala fictícia", startsAt: "2026-11-10T12:00:00Z", status: "solicitado", demo: true };
  const entries: PedagogyAppointment[] = [
    { ...base, id: "later", startsAt: "2026-11-12T12:00:00Z", status: "confirmado" }, base,
    { ...base, id: "cancelled", status: "cancelado" }, { ...base, id: "refused", status: "recusado" },
    { ...base, id: "completed", status: "realizado" }, { ...base, id: "past", startsAt: "2026-11-08T12:00:00Z" },
    { ...base, id: "invalid", startsAt: "invalid" }, { ...base, id: "started", startsAt: "2026-11-09T12:00:00Z" },
  ];
  const result = upcomingPedagogyAppointments(entries, now);
  assertSchoolCheck(result.map(item => item.id).join(",") === "first,later", "Only active future requests are shown in chronological order.");
  assertSchoolCheck(entries[0].id === "later", "The source data must not be mutated.");
  assertSchoolCheck(upcomingPedagogyAppointments([], now).length === 0, "An empty agenda must not invent appointments.");
  const demo = demoPedagogyAppointments([{ id: "demo", subject: "Teste fictício", status: "solicitado", slot: { id: "slot", kind: "psychology", startsAt: base.startsAt, format: "presencial" } }]);
  assertSchoolCheck(demo.every(item => item.demo && item.professional.includes("fictícia")), "Demonstrations must identify fictional professionals.");
  assertSchoolCheck(demo[0].location.includes("fictícia"), "Demonstration locations must not imply real reservations.");
  const real: SupportAppointment = { id: "test", user_id: "test-account", contact_id: "test-contact", slot_id: "test-slot", subject: "Agendamento de teste", status: "solicitado", created_at: base.startsAt, updated_at: base.startsAt, contact: null, slot: { id: "test-slot", contact_id: "test-contact", starts_at: base.startsAt, ends_at: "2026-11-10T13:00:00Z", format: "online", location: "Local de teste" } };
  const mapped = realPedagogyAppointments([real]);
  assertSchoolCheck(mapped.length === 1 && !mapped[0].demo && mapped[0].professional === "Canal indisponível", "Unavailable contacts must not receive a guessed professional identity.");
  assertSchoolCheck(realPedagogyAppointments([{ ...real, slot: null }]).length === 0, "Missing slots must not produce a guessed appointment time.");
  assertSchoolCheck(PARENT_SECTIONS.some(item => item.id === "pedagogy" && item.path === "/pedagogia" && item.area === "support"), "Parent navigation must separate support from academic data.");
  const navigation = SCHOOL_NAV.find(item => item.id === "pedagogia");
  assertSchoolCheck(!!navigation && ["admin", "teacher", "family"].every(role => navigation.roles.some(item => item === role)), "The nucleus must be accessible from each school dashboard without granting staff privileges.");
  return "Portal Academy: verificações locais da agenda e da navegação do núcleo concluídas.";
}
