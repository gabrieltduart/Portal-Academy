import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { linkStudentAccount, type StudentAccountValues } from "@/lib/studentAccessApi";
export function useStudentAccountLink(schoolId: string | undefined, demo: boolean) {
  const client = useQueryClient();
  return useMutation({ mutationFn: async (values: StudentAccountValues) => {
    if (demo) return;
    if (!schoolId) throw new Error("Selecione uma escola que você administra.");
    await linkStudentAccount(schoolId, values);
  }, onSuccess: () => { toast.success(demo ? "Fluxo testado. A demonstração não cria contas nem permissões reais." : "Conta do aluno vinculada. Ele já pode entrar pelo perfil Aluno."); if (!demo) void client.invalidateQueries({ queryKey: ["schoolai"] }); }, onError: (error: Error) => toast.error(error.message) });
}
