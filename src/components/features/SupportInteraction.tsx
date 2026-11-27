import { useState } from "react";
import { CalendarDays, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import SupportContactDetails from "@/components/features/SupportContactDetails";
import SupportBookingForm from "@/components/forms/SupportBookingForm";
import SupportConversation from "@/components/features/SupportConversation";
import type { SupportContact } from "@/types/support";

interface Props { contact: SupportContact; initialMode?: "booking" | "message" }
export default function SupportInteraction({ contact, initialMode = "booking" }: Props) {
  const [mode, setMode] = useState<"booking" | "message">(initialMode);
  return <section className="space-y-5 rounded-3xl border border-border bg-card p-4 sm:p-6">
    <SupportContactDetails contact={contact} />
    <div aria-label="Tipo de contato" className="flex flex-wrap gap-3">
      <button type="button" aria-pressed={mode === "booking"} onClick={() => setMode("booking")} className={cn("sofia-secondary flex-1", mode === "booking" && "bg-accent ring-1 ring-ring")}><CalendarDays size={20} aria-hidden="true" />{contact.role === "psychologist" ? "Atendimento" : "Reunião"}</button>
      <button type="button" aria-pressed={mode === "message"} onClick={() => setMode("message")} className={cn("sofia-secondary flex-1", mode === "message" && "bg-accent ring-1 ring-ring")}><MessageCircle size={20} aria-hidden="true" />Mensagens</button>
    </div>
    {mode === "booking" ? <SupportBookingForm contact={contact} onMessage={() => setMode("message")} /> : <SupportConversation contact={contact} />}
  </section>;
}
