import { useMemo } from "react";
import { useSupportAppointments } from "@/hooks/useSupportAppointments";
import { realPedagogyAppointments, upcomingPedagogyAppointments } from "@/lib/pedagogy";
import PedagogyAppointmentList from "@/components/features/PedagogyAppointmentList";

export default function PedagogyUpcomingAppointments() {
  const query = useSupportAppointments();
  const appointments = useMemo(() => upcomingPedagogyAppointments(realPedagogyAppointments(query.data || [])), [query.data, query.dataUpdatedAt]);
  return <PedagogyAppointmentList appointments={query.error ? [] : appointments} loading={query.isLoading} error={query.error} onRetry={() => { void query.refetch(); }} />;
}
