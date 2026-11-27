import sofiaAvatar from "@/assets/sofia-avatar.png";

export default function SofiaIntroduction() {
  return (
    <section aria-label="Conheça Sofia" className="mb-6 flex items-center gap-4 rounded-2xl border border-border bg-accent p-4 text-foreground">
      <img src={sofiaAvatar} alt="Sofia, assistente educacional" className="h-16 w-16 shrink-0 rounded-2xl object-cover" />
      <div>
        <h3 className="font-heading text-lg font-semibold">Conheça Sofia, sua assistente com IA</h3>
        <p className="mt-1 text-base leading-relaxed">Acompanhe o boletim inteligente e converse em português sobre notas, frequência e apoio em casa. A conta autenticada consulta apenas alunos vinculados; a demonstração usa exemplos separados.</p>
      </div>
    </section>
  );
}
