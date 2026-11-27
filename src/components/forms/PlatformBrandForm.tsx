import { CircleAlert, Save, RotateCcw } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import SchoolBrand from "@/components/layout/SchoolBrand";
import BrandAccessInstructions from "@/components/features/BrandAccessInstructions";
import PlatformBrandHistory from "@/components/features/PlatformBrandHistory";
import { useBrandSettings } from "@/hooks/useBrandSettings";
interface Props { demo?: boolean }
export default function PlatformBrandForm({ demo = false }: Props) {
  const settings = useBrandSettings(demo);
  const { search } = useLocation();
  const { form, brand, permission, saving, waiting, authorized } = settings;
  const fieldError = form.formState.errors.name?.message;
  const failure = brand.error || (!demo ? permission.error : null) || settings.failure;
  const disabled = waiting || saving || !authorized || !!brand.error;
  return <div className="space-y-6"><section className="grid items-start gap-6 lg:grid-cols-5">
    <div className="space-y-6 lg:col-span-3"><div className="school-card space-y-4 bg-accent p-6 sm:p-8"><p className="school-eyebrow">IDENTIDADE DA PLATAFORMA</p><h2 className="font-heading text-2xl font-semibold">O mesmo portal, com o nome que você escolher</h2><p className="text-base leading-relaxed">O nome atual é <strong>{brand.name}</strong>. Você pode mantê-lo ou trocar quando quiser. {demo ? "Nesta demonstração, as alterações são apenas uma prévia local." : "O nome salvo aparece na apresentação, no login, nos painéis e nos relatórios."}</p></div>
      <form noValidate onSubmit={settings.submit} className="school-card space-y-5 p-6 sm:p-8">
        <div className="space-y-2"><label htmlFor="platform-name" className="block text-base font-semibold">Nome da plataforma</label><input id="platform-name" className="school-field" maxLength={60} autoComplete="off" {...form.register("name")} disabled={waiting || saving} aria-invalid={!!fieldError} aria-describedby="platform-name-help platform-name-status" /><p id="platform-name-help" className="text-base text-muted-foreground">Entre 2 e 60 caracteres. A prévia não altera o site até você salvar.</p>{fieldError && <p role="alert" className="flex items-start gap-2 text-base text-destructive"><CircleAlert size={20} className="shrink-0" />{fieldError}</p>}</div>
        <div className="space-y-3 rounded-xl border border-border bg-background p-5"><p className="text-base font-medium">Prévia da marca</p><SchoolBrand displayName={settings.preview.trim() || settings.currentName} /></div>
        <p id="platform-name-status" role="status" className="text-base leading-relaxed text-muted-foreground">{waiting ? "Carregando o nome e verificando sua autorização…" : demo ? "Somente esta prévia será alterada. Nada será enviado ao Cloud." : authorized ? "Sua conta está autorizada. Salvar altera o nome público para todos os visitantes." : "Você pode testar a prévia. Para salvar no site, autorize sua conta no Cloud ou edite o nome diretamente no Cloud."}</p>
        {failure && <div role="alert" className="space-y-3"><p className="flex items-start gap-2 text-base text-destructive"><CircleAlert size={20} className="shrink-0" />{failure.message}</p><button type="button" className="school-button-secondary" onClick={settings.retry} disabled={saving}>Tentar novamente</button></div>}
        <div className="flex flex-wrap gap-3 border-t border-border pt-5"><button type="submit" className="school-button" disabled={disabled || !form.formState.isDirty}><Save size={18} aria-hidden="true" />{saving ? "Salvando…" : demo ? "Salvar prévia" : "Salvar nome"}</button><button type="button" className="school-button-secondary" disabled={waiting || saving || !form.formState.isDirty} onClick={() => form.reset({ name: settings.currentName })}><RotateCcw size={18} aria-hidden="true" />Descartar alterações</button></div>
      </form></div>
    <div className="space-y-5 lg:col-span-2"><div className="school-card space-y-4 p-6"><h2 className="text-xl font-semibold">Logo da escola no fundo</h2><p className="text-base leading-relaxed text-muted-foreground">Personalize a tela de login com sua logo e ajuste a transparência antes de publicar.</p><Link to={`${demo ? "/demonstracao" : "/painel"}/aparencia${search}`} className="school-button-secondary">Personalizar fundo</Link></div>{demo ? <aside className="school-card space-y-4 p-6"><h2 className="font-heading text-xl font-semibold">Teste sem mudar o site</h2><p className="text-base leading-relaxed">Digite um nome para ver a marca e testar o salvamento da prévia. Para mudar o nome público, entre na sua conta e abra a aba Nome da plataforma.</p></aside> : <BrandAccessInstructions userId={settings.userId} />}</div>
  </section>{!demo && authorized && <PlatformBrandHistory key={settings.userId} authorized={authorized} />}</div>;
}
