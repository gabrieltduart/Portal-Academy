import { CircleAlert, ImagePlus, RotateCcw } from "lucide-react";

interface Props { disabled: boolean; inputKey: number; fileName?: string; hasLogo: boolean; error: string | null; validating: boolean; onSelect: (file: File) => void; onRemove: () => void }
export default function SchoolLogoUpload({ disabled, inputKey, fileName, hasLogo, error, validating, onSelect, onRemove }: Props) {
  return <div className="space-y-4">
    <div className="flex items-start gap-3"><ImagePlus size={24} className="mt-1 shrink-0 text-primary" aria-hidden="true" /><div><label htmlFor="school-background-file" className="block text-lg font-semibold">Logo da escola</label><p id="school-background-file-help" className="mt-1 text-base leading-relaxed text-muted-foreground">PNG, JPG ou WebP, até 2 MB e 4096 × 4096 pixels. Prefira PNG com fundo transparente.</p></div></div>
    <input key={inputKey} id="school-background-file" type="file" accept="image/png,image/jpeg,image/webp" disabled={disabled} aria-invalid={!!error} aria-describedby={`school-background-file-help${error ? " school-background-file-error" : ""}`} onChange={event => { const file = event.target.files?.[0]; if (file) onSelect(file); event.target.value = ""; }} className="school-field p-3 file:mr-3 file:min-h-11 file:rounded-lg file:border-0 file:bg-accent file:px-4 file:text-base file:font-semibold file:text-primary hover:file:opacity-80" />
    {validating && <p role="status" className="text-base text-muted-foreground">Verificando a imagem…</p>}
    {fileName && <p className="break-all text-base text-muted-foreground">Arquivo selecionado: <strong className="text-foreground">{fileName}</strong>. Ainda não publicado.</p>}
    {error && <p id="school-background-file-error" role="alert" className="flex items-start gap-2 text-base text-destructive"><CircleAlert size={20} className="mt-1 shrink-0" aria-hidden="true" />{error}</p>}
    {hasLogo && <button type="button" className="school-button-secondary" disabled={disabled} onClick={onRemove}><RotateCcw size={18} aria-hidden="true" />Voltar ao fundo original</button>}
  </div>;
}
