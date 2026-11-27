import { Sparkles } from "lucide-react";
import sofiaAvatar from "@/assets/sofia-avatar.png";
import type { SofiaReport } from "@/types";

interface SofiaHeaderProps { report: SofiaReport }

export default function SofiaHeader({ report }: SofiaHeaderProps) {
  return (
    <header className="flex items-center gap-4 border-b border-border bg-accent p-4 sm:p-5">
      <img src={sofiaAvatar} alt="Sofia, persona virtual educacional" className="h-20 w-20 shrink-0 rounded-2xl border-2 border-primary object-cover shadow-card" />
      <div className="min-w-0">
        <p className="mb-1 flex items-center gap-2 text-sm font-semibold"><Sparkles size={16} aria-hidden="true" />Assistente virtual com IA</p>
        <h2 className="font-heading text-2xl font-bold">Sofia</h2>
        <p className="mt-1 text-base leading-relaxed">A jornada escolar de {report.studentName.split(" ")[0]}</p>
        <p className="text-sm">{report.period}</p>
      </div>
    </header>
  );
}
