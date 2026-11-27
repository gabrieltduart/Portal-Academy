import { HEALTH_RESOURCES } from "@/constants/healthFields";
import HealthChoiceGroup from "@/components/forms/HealthChoiceGroup";

export default function HealthResourcesSection() {
  return <section className="space-y-4 rounded-2xl border border-border bg-card p-4 sm:p-6">
    <h3 className="font-heading text-xl font-semibold">Acessibilidade e apoio</h3>
    <HealthChoiceGroup name="resources" legend="O aluno utiliza algum recurso no dia a dia?" options={HEALTH_RESOURCES} />
  </section>;
}
