import { useFormContext } from "react-hook-form";
import { HEALTH_CONDITIONS } from "@/constants/healthFields";
import type { HealthFormValues } from "@/types/health";
import HealthChoiceGroup from "@/components/forms/HealthChoiceGroup";
import AuthInput from "@/components/forms/AuthInput";
import SupportTextarea from "@/components/forms/SupportTextarea";

export default function HealthConditionsSection() {
  const { register, watch, formState: { errors } } = useFormContext<HealthFormValues>();
  const other = watch("conditions").includes("other");
  return <section className="space-y-5 rounded-2xl border border-border bg-card p-4 sm:p-6">
    <h3 className="font-heading text-xl font-semibold">Condições médicas e necessidades específicas</h3>
    <p className="text-base leading-relaxed">Informe condições já conhecidas ou avaliadas por um profissional. Este formulário não realiza diagnósticos e não exige anexar laudos.</p>
    <HealthChoiceGroup name="conditions" legend="O aluno possui diagnóstico, deficiência ou necessidade específica?" options={HEALTH_CONDITIONS} />
    {other && <AuthInput {...register("otherCondition")} id="health-other-condition" label="Outra condição · especifique" maxLength={2000} error={errors.otherCondition?.message} />}
    <SupportTextarea {...register("diagnosisDetails")} id="health-diagnosis-details" label="Detalhes ou recomendações profissionais · opcional" maxLength={2000} placeholder="Informe somente o que for necessário para o suporte escolar." error={errors.diagnosisDetails?.message} />
  </section>;
}
