import { useHealthSheet } from "@/hooks/useHealthSheet";
import type { HealthStaffItem } from "@/types/health";
import HealthLoadState from "@/components/features/HealthLoadState";
import HealthSheetReadOnly from "@/components/features/HealthSheetReadOnly";

interface Props { item: HealthStaffItem }
export default function HealthStaffDetail({ item }: Props) {
  const query = useHealthSheet(item.studentId, item.id);
  return <div className="space-y-4">
    <HealthLoadState loading={query.isFetching} error={query.error} onRetry={() => { void query.refetch(); }} />
    {!query.isFetching && !query.error && query.data && <HealthSheetReadOnly sheet={query.data} />}
  </div>;
}
