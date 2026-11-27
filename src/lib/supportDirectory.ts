import type { SupportContact, SupportKind } from "@/types/support";

// Visual grouping only. Trusted contact approvals, private access and bookings remain server-authorized.
export function matchesSupportChannel(contact: SupportContact, kind: SupportKind, pedagogicalOnly = false): boolean {
  if (kind === "psychology") return contact.role === "psychologist";
  return pedagogicalOnly ? contact.role === "coordinator" || contact.role === "teacher" : contact.role !== "psychologist";
}
