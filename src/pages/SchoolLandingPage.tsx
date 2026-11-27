import { Link } from "react-router-dom";
import SchoolPublicHeader from "@/components/layout/SchoolPublicHeader";
import SchoolHero from "@/components/features/SchoolHero";
import SchoolProductPreview from "@/components/features/SchoolProductPreview";
import SchoolLandingProfiles from "@/components/features/SchoolLandingProfiles";
import SchoolLandingSteps from "@/components/features/SchoolLandingSteps";
import SchoolBrand from "@/components/layout/SchoolBrand";
export default function SchoolLandingPage() {
  return <div className="escolaai min-h-screen bg-background text-foreground"><SchoolPublicHeader /><main><SchoolHero /><SchoolProductPreview /><SchoolLandingProfiles /><SchoolLandingSteps /></main><footer className="border-t border-border bg-card"><div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-5 px-4 py-8 sm:px-8 lg:px-12"><SchoolBrand /><p className="text-sm text-muted-foreground">Tecnologia para uma escola mais próxima.</p><div className="flex gap-5"><Link className="school-nav-link" to="/demonstracao/implantacao">Privacidade e implantação</Link><Link className="school-nav-link" to="/login">Acessar plataforma</Link></div></div></footer></div>;
}
