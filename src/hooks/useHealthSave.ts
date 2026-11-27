import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { saveHealthSheet } from "@/lib/healthApi";
import type { HealthFormValues } from "@/types/health";

export function useHealthSave(studentId: string, updatedAt?: string) {
  const client = useQueryClient();
  return useMutation({ gcTime: 0, mutationFn: (values: HealthFormValues) => saveHealthSheet(studentId, values, updatedAt),
    onSuccess: async () => {
      await client.invalidateQueries({ queryKey: ["health"] });
      toast.success("Informações de saúde salvas com as permissões escolhidas.");
    },
    onError: (error: Error) => toast.error(error.message),
  });
}
