import { ImagePlus } from "lucide-react";
import PortalAppearanceForm from "@/components/forms/PortalAppearanceForm";
import SchoolBackgroundPreview from "@/components/features/SchoolBackgroundPreview";
import AppearancePermissions from "@/components/features/AppearancePermissions";
import { useAppearanceSettings } from "@/hooks/useAppearanceSettings";

interface Props { demo?: boolean }
export default function PortalAppearanceWorkspace({ demo = false }: Props) {
  const settings = useAppearanceSettings(demo);
  return <section className="space-y-6">
    <header className="school-card space-y-3 bg-accent p-6 sm:p-8"><p className="flex items-center gap-2 text-base font-semibold text-primary"><ImagePlus size={20} aria-hidden="true" />IDENTIDADE VISUAL</p><h2 className="font-heading text-2xl font-semibold">A logo da escola no fundo do portal</h2><p className="max-w-3xl text-base leading-relaxed">Envie sua logo, ajuste a transparência e veja o resultado antes de publicar. O fundo branco, as letras escuras e o formulário de login continuam preservados.</p></header>
    <div className="grid items-start gap-6 lg:grid-cols-5"><div className="lg:col-span-3"><PortalAppearanceForm settings={settings} demo={demo} /></div><div className="space-y-6 lg:sticky lg:top-6 lg:col-span-2"><SchoolBackgroundPreview logoUrl={settings.previewUrl} opacity={settings.values.opacity} size={settings.values.size} /><AppearancePermissions authorized={settings.authorized} userId={settings.userId} demo={demo} /></div></div>
  </section>;
}
