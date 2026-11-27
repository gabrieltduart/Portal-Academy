import { CalendarDays, CheckCircle2, Clock3 } from "lucide-react";
import { APPOINTMENT_STATUS_LABELS, supportDate } from "@/lib/supportFormatting";
import type { PedagogyAppointment } from "@/types/pedagogy";

interface Props { appointment: PedagogyAppointment }
export default function PedagogyAppointmentItem({ appointment }: Props) {
  return <li className="grid gap-4 rounded-xl border border-border bg-background p-4 sm:p-5 lg:grid-cols-[1fr_auto] lg:items-center">
    <div className="flex items-start gap-3">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent text-primary"><CalendarDays size={22} aria-hidden="true" /></span>
      <div className="min-w-0 space-y-2"><h3 className="break-words text-lg font-semibold">{appointment.title}</h3><p className="break-words text-base text-muted-foreground">{appointment.professional}</p><p className="break-words text-base text-muted-foreground">{appointment.location}</p></div>
    </div>
    <div className="space-y-2 lg:text-right"><p className="text-base font-semibold"><time dateTime={appointment.startsAt}>{supportDate(appointment.startsAt)}</time> · Brasília</p><p className="inline-flex items-center gap-2 rounded-xl bg-accent px-3 py-2 text-base font-medium text-primary">{appointment.status === "confirmado" ? <CheckCircle2 size={18} aria-hidden="true" /> : <Clock3 size={18} aria-hidden="true" />}{APPOINTMENT_STATUS_LABELS[appointment.status]}{appointment.demo ? " · simulação" : ""}</p></div>
  </li>;
}
