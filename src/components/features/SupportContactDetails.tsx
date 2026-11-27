import { BadgeCheck, HeartHandshake, School } from "lucide-react";
import { SUPPORT_ROLE_LABELS } from "@/lib/supportFormatting";
import type { SupportContact } from "@/types/support";

interface Props { contact: SupportContact }
export default function SupportContactDetails({ contact }: Props) {
  const Icon = contact.role === "psychologist" ? HeartHandshake : School;
  return <div className="flex items-start gap-4 border-b border-border pb-5">
    <span className="rounded-2xl bg-secondary p-3"><Icon size={28} aria-hidden="true" /></span>
    <div className="space-y-2">
      <h2 className="font-heading text-xl font-semibold">{contact.display_name}</h2>
      <p className="text-base">{SUPPORT_ROLE_LABELS[contact.role]} · {contact.school_name}</p>
      {contact.role === "psychologist" && <p className="text-base font-semibold">CRP: {contact.crp}</p>}
      {contact.active && contact.verified ? <p className="flex items-center gap-2 text-base"><BadgeCheck size={20} aria-hidden="true" />Canal verificado e ativo</p> : <p className="text-base font-semibold">Canal aguardando ativação pela escola</p>}
      {contact.description && <p className="text-base leading-relaxed">{contact.description}</p>}
    </div>
  </div>;
}
