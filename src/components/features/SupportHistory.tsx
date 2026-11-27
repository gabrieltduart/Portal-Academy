import { useSupportAppointments } from "@/hooks/useSupportAppointments";
import SupportAppointmentsList from "@/components/features/SupportAppointmentsList";
import { matchesSupportChannel } from "@/lib/supportDirectory";
import type { SupportKind } from "@/types/support";

interface Props { kind: SupportKind; pedagogicalOnly?: boolean }
export default function SupportHistory({ kind, pedagogicalOnly = false }: Props) {
  const query = useSupportAppointments();
  const appointments = (query.data || []).filter(item => !item.contact || matchesSupportChannel(item.contact, kind, pedagogicalOnly));
  return <SupportAppointmentsList appointments={appointments} loading={query.isLoading} error={query.error} onRetry={() => { void query.refetch(); }} />;
}
