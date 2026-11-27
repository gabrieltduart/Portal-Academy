import { FolderOpen } from "lucide-react";
interface Props { title?: string; description?: string }
export default function SchoolEmptyState({ title = "Nenhum registro por aqui ainda", description = "Os registros disponíveis aparecerão nesta área. A escola precisa cadastrar os dados e autorizar o vínculo de sua conta." }: Props) {
  return <div className="school-card flex flex-col items-center gap-3 py-12 text-center"><span className="rounded-2xl bg-accent p-4 text-primary"><FolderOpen size={30} aria-hidden="true" /></span><h3 className="font-heading text-xl font-semibold">{title}</h3><p className="max-w-lg text-base leading-relaxed text-muted-foreground">{description}</p></div>;
}
