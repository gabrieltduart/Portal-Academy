import { ShieldCheck, Copy } from "lucide-react";
import { toast } from "sonner";
interface Props { userId?: string }
export default function BrandAccessInstructions({ userId }: Props) {
  const copy = () => { if (userId) void navigator.clipboard.writeText(userId).then(() => toast.success("Identificador copiado.")).catch(() => toast.error("Não foi possível copiar. Selecione o identificador manualmente.")); };
  return <aside className="school-card space-y-5 bg-accent p-6 sm:p-8">
    <ShieldCheck className="text-primary" size={28} aria-hidden="true" />
    <h2 className="font-heading text-xl font-semibold">Controle do dono do projeto</h2>
    <p className="text-base leading-relaxed">O nome é público. Apenas contas autorizadas pelo dono do projeto podem alterá-lo; o perfil escolhido no login não concede essa permissão.</p>
    <div className="space-y-3"><h3 className="text-lg font-semibold">Alterar diretamente no Cloud</h3><p className="text-base leading-relaxed">Abra Cloud → Dados, selecione <code className="break-all">portal_brand_settings</code> e edite o campo <code>name</code> da linha <code>main</code>. Salve a alteração. O site consulta o nome novamente a cada 30 segundos.</p></div>
    <div className="space-y-3"><h3 className="text-lg font-semibold">Autorizar o botão de salvar</h3><p className="text-base leading-relaxed">No Cloud → Dados → <code className="break-all">portal_brand_managers</code>, adicione o identificador da sua conta em <code>user_id</code> e marque <code>active</code> como verdadeiro. Para revogar o acesso, desmarque <code>active</code>.</p>
    {userId && <div className="space-y-2"><p className="text-base font-medium">Identificador da sua conta</p><p className="break-all rounded-xl border border-border bg-card p-3 font-mono text-sm select-all">{userId}</p><button type="button" className="school-button-secondary" onClick={copy}><Copy size={18} aria-hidden="true" />Copiar identificador</button></div>}</div>
    <p className="text-base leading-relaxed">Alterar o nome não modifica o endereço do site, as contas, os registros da escola ou a persona Sofia.</p>
  </aside>;
}
