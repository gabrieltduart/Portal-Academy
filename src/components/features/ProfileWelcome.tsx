import { useAuth } from "@/hooks/useAuth";
import { DEMO_PROFILE_NAMES } from "@/constants/accessProfiles";
import ProfileSchoolIdentity from "@/components/layout/ProfileSchoolIdentity";
import type { SchoolView } from "@/types/schoolai";
interface Props { view: SchoolView }
export default function ProfileWelcome({ view }: Props) {
  const { user } = useAuth();
  const name = view.demo ? DEMO_PROFILE_NAMES[view.role] : view.role === "student" ? view.data.students[0]?.name || user?.name : view.data.members.find(member => member.user_id === user?.id)?.display_name || user?.name;
  const family = view.role === "student" || view.role === "family";
  return <section className={family ? "space-y-6 pt-2 text-center sm:pt-4" : "space-y-3"}>{family && <ProfileSchoolIdentity schoolName={view.school?.name} />}<div><p className="mb-2 text-base font-medium text-primary">{family ? "BEM-VINDO AO SEU ESPAÇO" : view.school?.name}</p><h1 className="text-3xl font-bold sm:text-4xl">{view.role === "teacher" ? "Olá, Professor" : "Olá,"} {name?.split(" ")[0] || "bem-vindo"}{view.role === "teacher" ? "." : "!"}</h1><p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-xl">{view.role === "teacher" ? "Gerencie suas turmas, atividades e acompanhamentos escolares." : view.role === "family" ? "Acompanhe a vida escolar de quem você cuida." : view.role === "student" ? "Seus estudos, suas conquistas e seus próximos passos." : "Organize sua escola e mantenha a comunidade conectada."}</p></div></section>;
}
