import ProfileWelcome from "@/components/features/ProfileWelcome";
import ProfileSofiaPrompt from "@/components/features/ProfileSofiaPrompt";
import ProfileShortcuts from "@/components/features/ProfileShortcuts";
import ProfileAcademicSummary from "@/components/features/ProfileAcademicSummary";
import ProfileStudentPicker from "@/components/features/ProfileStudentPicker";
import ProfileTeacherClasses from "@/components/features/ProfileTeacherClasses";
import ProfileCalendar from "@/components/features/ProfileCalendar";
import ProfileTaskFeed from "@/components/features/ProfileTaskFeed";
import SchoolOverview from "@/components/features/SchoolOverview";
import type { SchoolView, SchoolEditorState, SchoolStudent } from "@/types/schoolai";
interface Props { view: SchoolView; students: SchoolStudent[]; selectedStudent?: SchoolStudent; setStudent: (id: string) => void; base: string; search: string; onEdit: (editor: SchoolEditorState) => void; onSofia: () => void }
export default function ProfileOverview({ view, students, selectedStudent, setStudent, base, search, onEdit, onSofia }: Props) {
  const family = view.role === "family" || view.role === "student";
  return <div className="space-y-6 sm:space-y-8"><ProfileWelcome view={view} /><ProfileSofiaPrompt onOpen={onSofia} />{family && <ProfileStudentPicker students={students} selected={selectedStudent} classes={view.data.classes} onChange={setStudent} studentProfile={view.role === "student"} />}<ProfileShortcuts role={view.role} base={base} search={search} />{view.role === "admin" ? <SchoolOverview view={view} search={search} onEdit={onEdit} /> : <><div className="grid items-start gap-6 xl:grid-cols-5"><div className="space-y-6 xl:col-span-3">{view.role === "teacher" ? <ProfileTeacherClasses view={view} base={base} search={search} onEdit={onEdit} /> : <ProfileAcademicSummary view={view} />}<ProfileTaskFeed view={view} base={base} search={search} /></div><div className="xl:col-span-2"><ProfileCalendar tasks={view.data.tasks} /></div></div><p className="text-base leading-relaxed text-muted-foreground">{view.demo ? "Apresentação com dados fictícios. Nenhuma matrícula real é exibida." : view.role === "teacher" ? "Somente turmas atribuídas pela direção. Mensagens e fichas de saúde têm permissões independentes." : "Somente registros vinculados à sua conta. Informações financeiras da escola não são compartilhadas neste painel."}</p></>}</div>;
}
