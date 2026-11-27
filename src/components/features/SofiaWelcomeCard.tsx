import { ShieldCheck } from "lucide-react";
import { usePlatformBrand } from "@/hooks/usePlatformBrand";
import sofiaAvatar from "@/assets/sofia-avatar.png";

export default function SofiaWelcomeCard() {
  const { name } = usePlatformBrand();
  return <section aria-label="Sofia na área autenticada" className="space-y-4 rounded-3xl border border-border bg-accent p-5 sm:p-6">
    <div className="flex items-center gap-4">
      <img src={sofiaAvatar} alt={`Sofia, assistente virtual do ${name}`} className="h-16 w-16 shrink-0 rounded-2xl border-2 border-card object-cover shadow-card" />
      <div><p className="mb-1 flex items-center gap-2 text-base font-medium"><ShieldCheck size={18} aria-hidden="true" />Área autenticada</p><h2 className="font-heading text-xl font-semibold">Olá, eu sou a Sofia.</h2></div>
    </div>
    <p className="text-base leading-relaxed">Você já pode conversar comigo sobre organização dos estudos e apoio em casa. Esta conversa ainda não tem um boletim carregado: não vou inventar notas, faltas ou compromissos do aluno.</p>
    <p className="text-base leading-relaxed">Para um acompanhamento personalizado, a escola precisa cadastrar o aluno, vinculá-lo à sua conta e registrar o período letivo. Quando esses registros estiverem disponíveis, você poderá consultá-los na minha aba.</p>
  </section>;
}
