import { Copy, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

interface Props { authorized: boolean; userId?: string; demo: boolean }
export default function AppearancePermissions({ authorized, userId, demo }: Props) {
  const copy = () => { if (userId) void navigator.clipboard.writeText(userId).then(() => toast.success("Identificador copiado.")).catch(() => toast.error("Não foi possível copiar. Selecione o identificador manualmente.")); };
  return <aside className="school-card space-y-4 bg-accent p-6">
    <ShieldCheck size={24} className="text-primary" aria-hidden="true" /><h3 className="text-lg font-semibold">{demo ? "Teste sem alterar o site" : authorized ? "Personalização autorizada" : "Como habilitar a personalização"}</h3>
    <p className="text-base leading-relaxed">{demo ? "A prévia fica no navegador e é descartada ao sair desta aba. Para publicar, use sua conta autorizada na área real." : "O login é comum à plataforma inteira. Por isso, apenas gestores globais autorizados podem publicar a logo; ser administrador de uma escola não concede esse acesso."}</p>
    {!demo && !authorized && <><p className="text-base leading-relaxed">O dono do projeto deve abrir Cloud → Dados → <code className="break-all">portal_brand_managers</code>, cadastrar seu identificador em <code>user_id</code> e marcar <code>active</code> como verdadeiro. A autorização será verificada novamente em até 30 segundos.</p>{userId && <div className="space-y-3"><p className="text-base font-semibold">Sua conta</p><p className="break-all rounded-xl border border-border bg-card p-3 font-mono text-base select-all">{userId}</p><button type="button" className="school-button-secondary" onClick={copy}><Copy size={18} aria-hidden="true" />Copiar identificador</button></div>}</>}
    <p className="text-base leading-relaxed text-muted-foreground">Restaurar o fundo original retira a logo da tela, mas não exclui o arquivo público já enviado. Arquivos podem ser gerenciados em Cloud → Storage.</p>
  </aside>;
}
