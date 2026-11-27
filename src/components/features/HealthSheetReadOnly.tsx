import { HEALTH_CONDITIONS, HEALTH_RESOURCES, healthLabels } from "@/constants/healthFields";
import { supportDate } from "@/lib/supportFormatting";
import type { HealthSheet } from "@/types/health";
import HealthFieldValue from "@/components/features/HealthFieldValue";

interface Props { sheet: HealthSheet }
export default function HealthSheetReadOnly({ sheet }: Props) {
  const values = sheet.form_data;
  return <section className="space-y-4 rounded-2xl border border-border bg-card p-4 sm:p-6">
    <h3 className="font-heading text-xl font-semibold">Ficha compartilhada pelo responsável</h3>
    <p className="text-base leading-relaxed">Atualizada em {supportDate(sheet.updated_at)}. Consulta registrada para controle de acesso. Use estas informações somente para o suporte autorizado; não copie para a Sofia ou para conversas gerais.</p>
    <dl className="grid items-start gap-4 lg:grid-cols-2">
      <HealthFieldValue label="Condições e necessidades específicas" value={healthLabels(values.conditions, HEALTH_CONDITIONS)} />
      <HealthFieldValue label="Outra condição" value={values.otherCondition} />
      <HealthFieldValue label="Recomendações profissionais" value={values.diagnosisDetails} />
      <HealthFieldValue label="Alergias e restrições" value={values.allergies === "yes" ? values.allergyDetails : "Não possui alergia ou restrição informada"} />
      <HealthFieldValue label="Medicamentos e cuidados de rotina" value={values.medications === "yes" ? values.medicationDetails : "Não utiliza medicamento ou cuidado específico informado"} />
      <HealthFieldValue label="Recursos de acessibilidade" value={healthLabels(values.resources, HEALTH_RESOURCES)} />
    </dl>
    <p className="text-base leading-relaxed">A ficha é informativa e não substitui laudo, prescrição ou autorização para administrar medicamentos. Não é um prontuário clínico.</p>
  </section>;
}
