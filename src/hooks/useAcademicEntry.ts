import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { saveAcademicEntry } from "@/lib/academicEntryApi";
import type { AcademicEntryProps } from "@/types/academicEntry";

export function useAcademicEntry({ kind, studentId, periodId, onSaved }: AcademicEntryProps) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (values: Record<string, string>) => saveAcademicEntry(kind, values, studentId, periodId),
    onSuccess: async result => {
      await Promise.all(["linked-students", "periods", "journey", "record-ownership"].map(key => queryClient.invalidateQueries({ queryKey: [key] })));
      onSaved(result);
      toast.success(kind === "student" ? "Aluno e período cadastrados. Agora registre notas, tarefas e presença." : "Registro salvo. As abas acadêmicas foram atualizadas.");
    },
    onError: (error: Error) => toast.error(error.message),
  });
}
