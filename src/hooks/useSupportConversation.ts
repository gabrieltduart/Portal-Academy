import { useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { getSupportThread, getSupportMessages, sendSupportMessage } from "@/lib/supportApi";

export function useSupportConversation(contactId: string, threadId?: string) {
  const { user, recovering } = useAuth();
  const client = useQueryClient();
  const thread = useQuery({ queryKey: ["support", "thread", user?.id, contactId, threadId], queryFn: () => getSupportThread(contactId, user!.id, threadId), enabled: !!user && !recovering, retry: false, refetchInterval: 15000 });
  const messages = useQuery({ queryKey: ["support", "messages", user?.id, thread.data?.id], queryFn: () => getSupportMessages(thread.data!.id), enabled: !!user && !recovering && !!thread.data, retry: false, refetchInterval: 15000 });
  const send = useMutation({
    mutationFn: (content: string) => sendSupportMessage(contactId, content, threadId || thread.data?.id),
    onSuccess: () => { void client.invalidateQueries({ queryKey: ["support"] }); toast.success("Mensagem enviada. Aguarde a resposta da pessoa responsável pelo canal."); },
    onError: (error: Error) => toast.error(error.message),
  });
  const error = thread.error || messages.error;
  useEffect(() => { if (error) toast.error(error.message); }, [error]);
  return { messages: messages.data || [], send: send.mutateAsync, busy: send.isPending, loading: thread.isLoading || messages.isLoading, error,
    retry: () => { void thread.refetch(); if (thread.data) void messages.refetch(); }, userId: user?.id };
}
