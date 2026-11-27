import { useFormContext } from "react-hook-form";
import { LockKeyhole } from "lucide-react";
import type { HealthFormValues } from "@/types/health";
import SupportFieldError from "@/components/forms/SupportFieldError";

interface Props { demonstration?: boolean }
export default function HealthConsentSection({ demonstration = false }: Props) {
  const { register, formState: { errors } } = useFormContext<HealthFormValues>();
  return <section className="space-y-4 rounded-2xl border border-border bg-muted p-4 sm:p-6">
    <h3 className="flex items-center gap-2 font-heading text-xl font-semibold"><LockKeyhole size={22} aria-hidden="true" />Privacidade e autorização</h3>
    <p className="text-base leading-relaxed">{demonstration ? "Autorização de teste: preencha apenas informações inventadas. A ficha permanece na memória desta apresentação; não há armazenamento real, envio externo nem compartilhamento com profissionais reais." : "Os dados são usados para organizar cuidado, acessibilidade e suporte escolar. Não são enviados à Sofia, por e-mail ou WhatsApp, nem aparecem nas conversas de atendimento. A escola deve definir sua política de privacidade, retenção e canal para correção ou exclusão antes do uso com famílias."}</p>
    <label htmlFor="health-privacy-accepted" className="flex min-h-12 cursor-pointer items-start gap-3 rounded-xl bg-card p-3 text-base leading-relaxed">
      <input {...register("privacyAccepted")} id="health-privacy-accepted" type="checkbox" aria-invalid={!!errors.privacyAccepted} aria-describedby={errors.privacyAccepted ? "health-privacy-error" : undefined} className="mt-1 h-5 w-5 shrink-0 accent-current focus-visible:ring-2 focus-visible:ring-ring" />{demonstration ? "Confirmo que as informações são fictícias e autorizo guardar este exemplo somente na sessão de demonstração." : "Sou responsável legal pelo aluno e autorizo o armazenamento das informações fornecidas nesta ficha para essa finalidade."}
    </label>
    <SupportFieldError id="health-privacy-error" message={errors.privacyAccepted?.message} />
    <label htmlFor="health-share-staff" className="flex min-h-12 cursor-pointer items-start gap-3 rounded-xl bg-card p-3 text-base leading-relaxed">
      <input {...register("shareWithStaff")} id="health-share-staff" type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-current focus-visible:ring-2 focus-visible:ring-ring" />{demonstration ? "Também quero testar a visualização desta ficha fictícia na Área da equipe. Não autorizo acesso a dados reais." : "Também autorizo a consulta por profissionais pedagógicos e de saúde aprovados pela escola especificamente para este aluno. Esta autorização é opcional."}
    </label>
    <p className="text-base leading-relaxed">{demonstration ? "Sem a segunda opção, a ficha fictícia fica oculta na visão de teste da equipe. Desmarque e salve para testar a revogação. Sair, recarregar ou reiniciar descarta a ficha de exemplo." : "Sem a segunda autorização, somente sua conta consulta a ficha. Para revogar o compartilhamento, desmarque a opção e salve novamente. O cadastro da conta e o acesso ao painel não dependem deste preenchimento."}</p>
  </section>;
}
