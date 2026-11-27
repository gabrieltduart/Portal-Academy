import { BookOpen, Cpu, HeartHandshake, Sparkles } from "lucide-react";
import campusImage from "@/assets/academy-campus.jpg";

export default function WelcomeHero() {
  return <section className="space-y-6 lg:pr-4" aria-labelledby="welcome-title">
    <p className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-2 text-sm font-semibold"><Sparkles size={16} aria-hidden="true" />Cada descoberta merece ser acompanhada</p>
    <h1 id="welcome-title" className="max-w-2xl font-heading text-4xl font-bold leading-[1.16] tracking-[-0.04em] sm:text-5xl xl:text-[60px]">Mais perto da escola.<br /><span className="welcome-highlight">Mais presente</span><br className="hidden xl:block" /> na jornada.</h1>
    <p className="max-w-xl text-lg leading-relaxed">Notas, conquistas e próximos passos. Acompanhe os estudos do seu filho com clareza e conte com a Sofia para entender cada etapa.</p>
    <ul className="flex flex-wrap gap-x-6 gap-y-3 text-base font-medium" aria-label="Acompanhamento escolar">
      <li className="flex items-center gap-2"><BookOpen size={20} aria-hidden="true" />Desempenho escolar</li>
      <li className="flex items-center gap-2"><Cpu size={20} aria-hidden="true" />Tecnologia</li>
      <li className="flex items-center gap-2"><HeartHandshake size={20} aria-hidden="true" />Apoio à família</li>
    </ul>
    <div className="relative pb-8 pt-2 sm:pb-10">
      <div className="absolute inset-x-4 bottom-6 top-6 rounded-[32px] border border-border bg-primary sm:left-8 sm:right-0" aria-hidden="true" />
      <img src={campusImage} alt="Pátio de uma escola moderna com jardins e salas de aprendizagem" className="relative aspect-[16/9] w-full rounded-[28px] border border-border object-cover shadow-card" />
    </div>
  </section>;
}
