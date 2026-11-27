import { Link } from "react-router-dom";
import { Compass, ArrowLeft } from "lucide-react";
import SchoolBrand from "@/components/layout/SchoolBrand";
export default function NotFound() {
  return <div className="escolaai flex min-h-screen flex-col bg-background text-foreground"><header className="mx-auto w-full max-w-[1440px] p-6"><SchoolBrand /></header><main className="flex flex-1 items-center justify-center px-4 py-12"><section className="school-card max-w-xl space-y-5 p-8 text-center"><span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-accent text-primary"><Compass size={32} aria-hidden="true" /></span><p className="text-sm font-semibold tracking-widest text-muted-foreground">ERRO 404</p><h1 className="font-heading text-3xl font-semibold">Esta página não foi encontrada</h1><p className="text-base leading-relaxed text-muted-foreground">O endereço pode ter mudado. Volte ao início para conhecer a plataforma ou acessar sua escola.</p><Link className="school-button" to="/"><ArrowLeft size={18} />Voltar ao início</Link></section></main></div>;
}
