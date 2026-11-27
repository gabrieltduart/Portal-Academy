import { useCallback, useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { useSofiaChat } from "@/hooks/useSofiaChat";
import { askSofia } from "@/lib/sofiaApi";
import { reportFromContext } from "@/lib/sofiaContext";
import type { JourneySelection } from "@/types/sofia";

export function useSofia({ student, context, periodId }: JourneySelection) {
  const { user, recovering } = useAuth();
  const base = useMemo(() => reportFromContext(student.name, context), [student.name, context]);
  const canAccess = !!user && !recovering && context.source === "real";
  const scope = { source: "real" as const, studentId: student.id, periodId };
  const chat = useSofiaChat(scope, `Olá! Sou a **Sofia**. Vamos acompanhar os estudos de **${context.student.firstName}**?\n\nUso somente os registros vinculados à sua conta. Escreva sua pergunta abaixo ou escolha um atalho. Posso ajudar com **notas, tarefas, frequência e apoio em casa**.`);
  const summary = useQuery({
    queryKey: ["sofia-summary", "response-modes-v3", user?.id, student.id, periodId, JSON.stringify(context)],
    queryFn: () => askSofia({ ...scope, mode: "summary" }),
    enabled: canAccess, retry: false, staleTime: 600000, refetchOnWindowFocus: false, refetchOnReconnect: false,
  });
  useEffect(() => { if (summary.error) toast.error(summary.error.message); }, [summary.error]);
  const generateSummary = useCallback(() => { if (canAccess && !summary.isFetching && !chat.busy) void summary.refetch(); }, [canAccess, summary.isFetching, summary.refetch, chat.busy]);
  return { ...chat, report: { ...base, ...summary.data?.narrative },
    generatedAt: summary.data ? new Date(summary.dataUpdatedAt).toLocaleString("pt-BR") : null,
    generateSummary, isGenerating: summary.isFetching, summaryError: summary.error?.message,
    summaryMode: summary.data?.responseMode ?? "ai",
    serviceNotice: chat.hasResponse ? chat.serviceNotice : summary.data?.serviceNotice,
  };
}
