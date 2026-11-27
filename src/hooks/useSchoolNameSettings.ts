import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { renameSchool } from "@/lib/schoolSettingsApi";
import { schoolNameSchema } from "@/lib/schoolSettingsSchemas";
import type { SchoolAccess } from "@/types/schoolai";
import type { SchoolNameFormProps, SchoolNameRequest, SchoolNameValues } from "@/types/schoolSettings";

export function useSchoolNameSettings({ school, role, demo, onDemoRename }: SchoolNameFormProps) {
  const { user, recovering } = useAuth();
  const client = useQueryClient();
  const form = useForm<SchoolNameValues>({ resolver: zodResolver(schoolNameSchema), defaultValues: { name: school.name } });
  const mutation = useMutation({
    mutationFn: async (request: SchoolNameRequest) => {
      if (role !== "admin" || (!demo && (!user || recovering))) throw new Error("Somente a administração desta escola pode alterar seu nome.");
      const { name } = schoolNameSchema.parse(request);
      return demo ? name : renameSchool(school.id, { name, expectedName: request.expectedName });
    },
    onSuccess: name => {
      if (demo) onDemoRename(name);
      else {
        client.setQueryData<SchoolAccess[]>(["schoolai", "access", user?.id], previous => previous?.map(access => access.school.id === school.id ? { ...access, school: { ...access.school, name } } : access));
        void client.invalidateQueries({ queryKey: ["schoolai", "access", user?.id] });
      }
      form.reset({ name });
      toast.success(demo ? "Nome de exemplo atualizado somente nesta demonstração." : "Nome da escola atualizado. O nome da plataforma foi mantido.");
    },
    onError: (error: Error) => { toast.error(error.message); if (!demo) void client.invalidateQueries({ queryKey: ["schoolai", "access", user?.id] }); },
  });
  const dirty = form.formState.isDirty;
  useEffect(() => { if (!dirty && !mutation.isPending) form.reset({ name: school.name }); }, [school.name, dirty, mutation.isPending, form]);
  return { form, saving: mutation.isPending, failure: mutation.error, preview: form.watch("name"),
    submit: form.handleSubmit(values => mutation.mutate({ ...values, expectedName: form.formState.defaultValues?.name ?? school.name })),
    discard: () => { form.reset({ name: school.name }); mutation.reset(); },
  };
}
