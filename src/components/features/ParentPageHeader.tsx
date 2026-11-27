import { useEffect, useRef } from "react";
import { usePlatformBrand } from "@/hooks/usePlatformBrand";
import JourneySelectors from "@/components/features/JourneySelectors";
import { PARENT_SECTIONS } from "@/constants/parentNavigation";
import type { useParentJourney } from "@/hooks/useParentJourney";

interface Props { journey: ReturnType<typeof useParentJourney> }
export default function ParentPageHeader({ journey }: Props) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const { name } = usePlatformBrand();
  const section = PARENT_SECTIONS.find(item => item.id === journey.tab) || PARENT_SECTIONS[0];
  useEffect(() => { titleRef.current?.focus({ preventScroll: true }); }, [journey.tab]);
  return <header className="border-b border-border bg-card p-4 sm:p-6 xl:p-8">
    <div className="flex flex-wrap items-start justify-between gap-6">
      <div className="max-w-3xl space-y-2 border-l-4 border-ring pl-4">
        <p className="text-base font-medium">{name} · {journey.presentation ? "simulação opcional" : "registros reais da sua conta"}</p>
        <h1 ref={titleRef} tabIndex={-1} className="font-heading text-2xl font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{section.label}</h1>
        <p className="text-base leading-relaxed">{section.description}</p>
        {section.area === "academic" && <p className="text-base font-medium">{journey.selected ? `${journey.selected.name} · ${journey.selected.grade} · ${journey.selected.className} · ${journey.selected.schoolName || "Escola não informada"}` : journey.loading ? "Consultando alunos vinculados…" : "Nenhum aluno real disponível para esta conta"}</p>}
        {journey.presentation && <p className="text-base">Exemplos fictícios; nenhuma mensagem, reserva ou ficha real é criada.</p>}
      </div>
      {section.area === "academic" && <JourneySelectors students={journey.students} periods={journey.periods} studentId={journey.selected?.id} periodId={journey.period?.id} onChange={journey.update} />}
    </div>
  </header>;
}
