interface Props { label: string; value?: string }
export default function HealthFieldValue({ label, value }: Props) {
  return <div className="space-y-2 rounded-xl border border-border bg-background p-4">
    <dt className="text-base font-semibold">{label}</dt>
    <dd className="whitespace-pre-wrap break-words text-base leading-relaxed">{value || "Não informado"}</dd>
  </div>;
}
