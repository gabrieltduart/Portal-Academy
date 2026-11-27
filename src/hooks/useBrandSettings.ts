import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { usePlatformBrand } from "@/hooks/usePlatformBrand";
import { canManagePlatformBrand, platformNameSchema, savePlatformName, type PlatformNameValues } from "@/lib/platformBrandApi";
import { PLATFORM_BRAND_KEY } from "@/constants/platformBrand";
import { PLATFORM_BRAND_HISTORY_KEY } from "@/constants/platformBrandHistory";

export function useBrandSettings(demo: boolean) {
  const { user, recovering } = useAuth();
  const brand = usePlatformBrand();
  const client = useQueryClient();
  const [exampleName, setExampleName] = useState(brand.name);
  const permission = useQuery({ queryKey: ["portal", "brand-permission", user?.id], queryFn: canManagePlatformBrand, enabled: !demo && !!user && !recovering, retry: false, staleTime: 0, gcTime: 0, refetchInterval: 30000 });
  const form = useForm<PlatformNameValues>({ resolver: zodResolver(platformNameSchema), defaultValues: { name: brand.name } });
  const currentName = demo ? exampleName : brand.name;
  useEffect(() => { form.reset({ name: currentName }); }, [currentName, form.reset]);
  const mutation = useMutation({ mutationFn: savePlatformName, onSuccess: name => { client.setQueryData(PLATFORM_BRAND_KEY, name); form.reset({ name }); toast.success("Nome atualizado e mudança registrada no histórico privado."); void client.invalidateQueries({ queryKey: PLATFORM_BRAND_KEY }); void client.invalidateQueries({ queryKey: PLATFORM_BRAND_HISTORY_KEY }); }, onError: (error: Error) => toast.error(error.message) });
  const authorized = demo || (!!user && !recovering && permission.data === true && !permission.error);
  const waiting = brand.isLoading || (!demo && permission.isLoading);
  const submit = form.handleSubmit(values => {
    if (!authorized || waiting || mutation.isPending || brand.error) return;
    if (demo) { setExampleName(values.name); form.reset(values); toast.success("Prévia salva nesta aba. O nome público não foi alterado."); return; }
    mutation.mutate(values.name);
  });
  return { form, brand, permission, submit, authorized, waiting, saving: mutation.isPending, failure: mutation.error, currentName, userId: user?.id, preview: form.watch("name"), retry: () => { void brand.refetch(); if (!demo && user) void permission.refetch(); } };
}
