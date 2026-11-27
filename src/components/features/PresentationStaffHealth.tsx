import { usePresentation } from "@/hooks/usePresentation";
import { HEALTH_CONDITIONS, HEALTH_RESOURCES, healthLabels } from "@/constants/healthFields";
import HealthFieldValue from "@/components/features/HealthFieldValue";

export default function PresentationStaffHealth() {
  const { state } = usePresentation();
  const values = state.health;
  return <section className="space-y-4 rounded-2xl border border-border bg-card p-4 sm:p-6">
    <h3 className="font-heading text-xl font-semibold">Ficha de saúde · perfil autorizado fictício</h3><p className="text-base leading-relaxed">Esta área mostra somente a ficha inventada da apresentação, se você autorizou o compartilhamento de teste. Não consulta dados reais e não registra auditoria real.</p>
    {!values || !values.shareWithStaff ? <p className="rounded-xl bg-muted p-4 text-base leading-relaxed">Ficha de exemplo indisponível para a equipe: salve uma ficha fictícia com compartilhamento autorizado na aba Saúde e suporte escolar para testar esta visão.</p> : <dl className="grid gap-4 lg:grid-cols-2">
      <HealthFieldValue label="Condições fictícias" value={healthLabels(values.conditions, HEALTH_CONDITIONS)} />
      <HealthFieldValue label="Outra condição de teste" value={values.otherCondition} />
      <HealthFieldValue label="Recomendações fictícias" value={values.diagnosisDetails} />
      <HealthFieldValue label="Alergias de teste" value={values.allergies === "yes" ? values.allergyDetails : "Não possui na ficha de exemplo"} />
      <HealthFieldValue label="Cuidados de teste" value={values.medications === "yes" ? values.medicationDetails : "Não utiliza na ficha de exemplo"} />
      <HealthFieldValue label="Recursos fictícios" value={healthLabels(values.resources, HEALTH_RESOURCES)} />
    </dl>}
  </section>;
}
