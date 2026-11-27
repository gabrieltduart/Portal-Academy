import HealthConditionsSection from "@/components/forms/HealthConditionsSection";
import HealthRoutineQuestion from "@/components/forms/HealthRoutineQuestion";
import HealthResourcesSection from "@/components/forms/HealthResourcesSection";
import HealthConsentSection from "@/components/forms/HealthConsentSection";

interface Props { demonstration?: boolean }
export default function HealthSheetFields({ demonstration = false }: Props) {
  return <div className="space-y-6">
    <HealthConditionsSection />
    <div className="grid items-start gap-6 xl:grid-cols-2">
      <HealthRoutineQuestion name="allergies" detailName="allergyDetails" title="Alergias e restrições" question="Possui alguma alergia grave ou restrição alimentar?" detailLabel="Especifique as alergias, restrições e cuidados orientados" />
      <HealthRoutineQuestion name="medications" detailName="medicationDetails" title="Medicamentos e cuidados de rotina" question="Utiliza medicamento em horário escolar ou precisa de cuidados específicos?" detailLabel="Informe quais, horários e orientações do profissional" />
    </div>
    <HealthResourcesSection />
    <HealthConsentSection demonstration={demonstration} />
    <p className="text-base leading-relaxed">Informar medicamentos não autoriza a escola a administrá-los. Combine prescrições, autorizações e procedimentos diretamente com a equipe. Não use esta ficha em emergências.</p>
  </div>;
}
