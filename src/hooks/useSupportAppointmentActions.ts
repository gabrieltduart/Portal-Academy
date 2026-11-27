import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { changeSupportAppointment } from "@/lib/supportApi";
import type { AppointmentStatus } from "@/types/support";

export function useSupportAppointmentActions() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: AppointmentStatus }) => changeSupportAppointment(id, status),
    onSuccess: () => { void client.invalidateQueries({ queryKey: ["support"] }); toast.success("Solicitação atualizada."); },
    onError: (error: Error) => toast.error(error.message),
  });
}
