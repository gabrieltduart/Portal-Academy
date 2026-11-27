import { useCallback, useEffect, useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { createSchoolDemo, DEMO_SCHOOL, emptySchoolData } from "@/constants/schoolaiDemo";
import { getSchoolAccess, getSchoolData, saveSchoolRecord } from "@/lib/schoolaiApi";
import { applyDemoRecord, visibleDemoData } from "@/lib/schoolaiDemo";
import { selectSchoolAccess, studentScope } from "@/lib/profileAccess";
import type { RecordRequest, SchoolRole } from "@/types/schoolai";

export function useSchoolWorkspace(demo: boolean) {
  const { user, recovering } = useAuth();
  const client = useQueryClient();
  const [params, setParams] = useSearchParams();
  const [examples, setExamples] = useState(createSchoolDemo);
  const [demoSchool, setDemoSchool] = useState(() => ({ ...DEMO_SCHOOL }));
  const [generation, setGeneration] = useState(0);
  const access = useQuery({ queryKey: ["schoolai", "access", user?.id], queryFn: () => getSchoolAccess(user!.id), enabled: !demo && !!user && !recovering, retry: false, refetchInterval: demo ? false : 20000, gcTime: 0 });
  const requested = params.get("perfil");
  const selected = selectSchoolAccess(access.data || [], params.get("school"), requested);
  const role: SchoolRole = demo ? requested === "teacher" || requested === "family" || requested === "student" ? requested : "admin" : selected?.membership.role || "family";
  const school = demo ? demoSchool : selected?.school;
  const query = useQuery({ queryKey: ["schoolai", "data", user?.id, school?.id, role], queryFn: () => getSchoolData(school!.id, role, user!.id), enabled: !demo && !!selected && !recovering, retry: false, refetchInterval: demo ? false : 20000 });
  const authorizedData = useMemo(() => demo ? visibleDemoData(examples, role) : access.error || query.error ? emptySchoolData() : query.data || emptySchoolData(), [demo, examples, role, query.data, access.error, query.error]);
  const selectedStudent = authorizedData.students.find(student => student.id === params.get("aluno")) || authorizedData.students[0];
  const data = useMemo(() => role === "student" || role === "family" ? studentScope(authorizedData, selectedStudent?.id || "") : authorizedData, [authorizedData, role, selectedStudent?.id]);
  const mutation = useMutation({ mutationFn: async (request: RecordRequest) => {
    if (demo) { const next = applyDemoRecord(examples, request); setExamples(next); return; }
    if (!school) throw new Error("Escolha uma escola antes de salvar.");
    await saveSchoolRecord(school.id, request, data);
  }, onSuccess: () => { toast.success(demo ? "Exemplo atualizado nesta sessão. Nenhum dado foi enviado." : "Registro salvo na escola."); void client.invalidateQueries({ queryKey: ["schoolai"] }); }, onError: (error: Error) => toast.error(error.message) });
  const save = useCallback(async (request: RecordRequest) => { await mutation.mutateAsync(request); }, [mutation.mutateAsync]);
  const error = demo ? null : access.error || query.error;
  useEffect(() => { if (error) toast.error(error.message); }, [error]);
  const renameDemoSchool = useCallback((name: string) => { if (demo && role === "admin") setDemoSchool(previous => ({ ...previous, name })); }, [demo, role]);
  return { data, students: authorizedData.students, selectedStudent, setStudent: (id: string) => { setParams(previous => { const next = new URLSearchParams(previous); next.set("aluno", id); return next; }); }, profileMismatch: !!selected && !!requested && selected.membership.role !== requested, school, role, demo, loading: !demo && (access.isLoading || (!!selected && query.isLoading)), error, saving: mutation.isPending, save, retry: () => { void access.refetch(); void query.refetch(); }, accesses: access.data || [], setSchool: (id: string) => { setParams(previous => { const next = new URLSearchParams(previous); next.set("school", id); return next; }); }, setRole: (value: SchoolRole) => { setParams(previous => { const next = new URLSearchParams(previous); next.set("perfil", value); return next; }); }, generation, renameDemoSchool, reset: () => { setExamples(createSchoolDemo()); setDemoSchool({ ...DEMO_SCHOOL }); setGeneration(previous => previous + 1); toast.success("Demonstração reiniciada."); } };
}
