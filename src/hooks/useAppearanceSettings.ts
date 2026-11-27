import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { usePortalAppearance } from "@/hooks/usePortalAppearance";
import { useLogoObjectUrl } from "@/hooks/useLogoObjectUrl";
import { canManagePlatformBrand } from "@/lib/platformBrandApi";
import { appearanceDefaults, appearanceFormSchema } from "@/lib/appearanceSchemas";
import { savePortalAppearance } from "@/lib/appearanceApi";
import { validateSchoolLogo } from "@/lib/validateSchoolLogo";
import { PORTAL_APPEARANCE_KEY } from "@/constants/portalAppearance";
import type { AppearanceFormValues, PortalAppearance, SaveAppearanceInput } from "@/types/portalAppearance";

export function useAppearanceSettings(demo: boolean) {
  const { user, recovering } = useAuth();
  const appearance = usePortalAppearance();
  const client = useQueryClient();
  const [file, setFile] = useState<File | null>(null);
  const [validating, setValidating] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [inputKey, setInputKey] = useState(0);
  const selection = useRef(0);
  const revision = useRef(appearance.settings.revision);
  const form = useForm<AppearanceFormValues>({ resolver: zodResolver(appearanceFormSchema), defaultValues: appearanceDefaults(appearance.settings) });
  const permission = useQuery({ queryKey: ["portal", "brand-permission", user?.id], queryFn: canManagePlatformBrand, enabled: !demo && !!user && !recovering, retry: false, staleTime: 0, gcTime: 0, refetchInterval: 30000 });
  const authorized = demo || (!!user && !recovering && permission.data === true && !permission.error);
  const waiting = appearance.isLoading || (!demo && permission.isLoading);
  const localUrl = useLogoObjectUrl(file);
  const values = form.watch();
  const reset = (settings: PortalAppearance) => {
    selection.current += 1; revision.current = settings.revision;
    setFile(null); setUploadError(null); setValidating(false); setInputKey(key => key + 1);
    form.reset(appearanceDefaults(settings));
  };
  useEffect(() => {
    if (!form.formState.isDirty && !file) { revision.current = appearance.settings.revision; form.reset(appearanceDefaults(appearance.settings)); }
  }, [appearance.settings, file, form]);
  useEffect(() => () => { selection.current += 1; }, []);
  const mutation = useMutation({ mutationFn: (input: SaveAppearanceInput) => savePortalAppearance(input), onSuccess: settings => {
    client.setQueryData(PORTAL_APPEARANCE_KEY, settings); reset(settings);
    toast.success(settings.logo_path ? "Logo publicada no fundo da tela de login." : "Fundo original restaurado.");
    void client.invalidateQueries({ queryKey: PORTAL_APPEARANCE_KEY });
  }, onError: (error: Error) => toast.error(error.message) });
  const busy = waiting || validating || mutation.isPending;
  const selectLogo = (next: File) => {
    if (busy || !authorized) return;
    const request = ++selection.current; setValidating(true); setUploadError(null);
    void validateSchoolLogo(next).then(() => {
      if (request !== selection.current) return;
      setFile(next); form.setValue("removeLogo", false, { shouldDirty: true }); form.setValue("publicConsent", false, { shouldDirty: true });
    }).catch((error: unknown) => {
      if (request !== selection.current) return;
      const message = error instanceof Error ? error.message : "Não foi possível ler a logo.";
      setUploadError(message); toast.error(message);
    }).finally(() => { if (request === selection.current) setValidating(false); });
  };
  const remove = () => {
    selection.current += 1; setFile(null); setUploadError(null); setInputKey(key => key + 1);
    form.setValue("removeLogo", true, { shouldDirty: true }); form.setValue("publicConsent", false, { shouldDirty: true });
  };
  const submit = form.handleSubmit(next => {
    if (!authorized || busy || appearance.error) return;
    const hasLogo = !next.removeLogo && (!!file || !!appearance.settings.logo_path);
    if (hasLogo && !next.publicConsent) { form.setError("publicConsent", { message: "Confirme a autorização para publicar a logo." }); return; }
    if (demo) { toast.success("Prévia testada nesta aba. O fundo público não foi alterado."); return; }
    if (!user) return;
    mutation.mutate({ file, logoPath: appearance.settings.logo_path, values: next, revision: revision.current, userId: user.id });
  });
  const discard = () => { reset(appearance.settings); if (!demo) void appearance.refetch().then(result => { if (result.data) reset(result.data); }); };
  return { form, values, submit, authorized, waiting, busy, validating, saving: mutation.isPending, changed: !!file || form.formState.isDirty, blocked: !!appearance.error || !!permission.error, previewUrl: values.removeLogo ? null : localUrl || appearance.logoUrl, fileName: file?.name, selectLogo, remove, discard, inputKey, uploadError, failure: appearance.error || permission.error || mutation.error, userId: user?.id, retry: () => { void appearance.refetch(); if (!demo) void permission.refetch(); } };
}
