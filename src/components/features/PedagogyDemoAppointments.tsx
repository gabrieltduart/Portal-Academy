import { useEffect, useMemo } from "react";
import { usePresentation } from "@/hooks/usePresentation";
import { demoPedagogyAppointments, upcomingPedagogyAppointments } from "@/lib/pedagogy";
import PedagogyAppointmentList from "@/components/features/PedagogyAppointmentList";

export default function PedagogyDemoAppointments() {
  const { state, markChecked } = usePresentation();
  useEffect(() => { if (state.appointments.length) markChecked("pedagogy"); }, [state.appointments, markChecked]);
  const appointments = useMemo(() => upcomingPedagogyAppointments(demoPedagogyAppointments(state.appointments)), [state.appointments]);
  return <PedagogyAppointmentList appointments={appointments} demo />;
}
