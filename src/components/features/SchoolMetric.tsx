import type { LucideIcon } from "lucide-react";
interface Props { label: string; value: string; detail: string; icon: LucideIcon; featured?: boolean }
export default function SchoolMetric({ label, value, detail, icon: Icon, featured }: Props) {
  return <article className={`school-card space-y-3 ${featured ? "bg-accent" : ""}`}><div className="flex items-center justify-between gap-3"><p className="text-sm font-medium text-muted-foreground">{label}</p><Icon size={20} className="text-primary" aria-hidden="true" /></div><p className="font-heading text-3xl font-semibold tracking-tight text-foreground">{value}</p><p className="text-xs leading-relaxed text-muted-foreground">{detail}</p></article>;
}
