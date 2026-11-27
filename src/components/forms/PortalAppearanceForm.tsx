import { CircleAlert, RotateCcw, Save } from "lucide-react";
import SchoolLogoUpload from "@/components/forms/SchoolLogoUpload";
import AppearanceSliders from "@/components/forms/AppearanceSliders";
import AppearancePublicConsent from "@/components/forms/AppearancePublicConsent";
import type { useAppearanceSettings } from "@/hooks/useAppearanceSettings";

interface Props { settings: ReturnType<typeof useAppearanceSettings>; demo: boolean }
export default function PortalAppearanceForm({ settings, demo }: Props) {
  const { form, values, authorized, busy } = settings;
  const disabled = busy || !authorized || settings.blocked;
  return <form noValidate onSubmit={settings.submit} aria-busy={busy} className="school-card space-y-6 p-6 sm:p-8">
    <SchoolLogoUpload disabled={disabled} inputKey={settings.inputKey} fileName={settings.fileName} hasLogo={!!settings.previewUrl} error={settings.uploadError} validating={settings.validating} onSelect={settings.selectLogo} onRemove={settings.remove} />
    <AppearanceSliders form={form} values={values} disabled={disabled} />
    {settings.previewUrl && <AppearancePublicConsent form={form} disabled={disabled} />}
    <p role="status" className="text-base leading-relaxed text-muted-foreground">{settings.waiting ? "Carregando o fundo e verificando sua autorização…" : demo ? "Modo demonstração: a imagem fica apenas nesta aba. Nada é enviado ao Cloud." : authorized ? "Salvar publica o fundo para todos os visitantes da tela de login. As outras áreas não são alteradas." : "Sua conta não está autorizada a publicar o fundo. Veja ao lado como solicitar o acesso ao dono do projeto."}</p>
    {settings.failure && <div role="alert" className="space-y-3"><p className="flex items-start gap-2 text-base text-destructive"><CircleAlert size={20} className="mt-1 shrink-0" aria-hidden="true" />{settings.failure.message}</p><button type="button" disabled={busy} className="school-button-secondary" onClick={settings.retry}>Tentar novamente</button></div>}
    <div className="flex flex-wrap gap-3 border-t border-border pt-6"><button type="submit" className="school-button" disabled={disabled || !settings.changed}><Save size={18} aria-hidden="true" />{settings.saving ? "Publicando…" : demo ? "Testar prévia" : "Salvar fundo"}</button><button type="button" className="school-button-secondary" disabled={busy || !settings.changed} onClick={settings.discard}><RotateCcw size={18} aria-hidden="true" />Descartar prévia</button></div>
  </form>;
}
