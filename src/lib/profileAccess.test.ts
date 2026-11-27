import { createSchoolDemo, DEMO_SCHOOL } from "@/constants/schoolaiDemo";
import { visibleDemoData, applyDemoRecord } from "@/lib/schoolaiDemo";
import { selectSchoolAccess, studentScope } from "@/lib/profileAccess";
import { calendarDays, localDateKey } from "@/lib/profileCalendar";
import { PROFILE_PATHS, profileFromPath } from "@/lib/profileRoutes";
import { SCHOOL_NAV } from "@/constants/schoolaiNavigation";
import type { SchoolAccess, SchoolRole } from "@/types/schoolai";
function check(condition: boolean, message: string): void { if (!condition) throw new Error(message); }
// Explicitly invoked by a module test harness. No requests or backend writes.
export function runProfileAccessChecks(): string {
  const data = createSchoolDemo();
  const student = visibleDemoData(data, "student");
  check(student.students.length === 1 && student.students[0].id === "s1", "A student must see only their own enrollment.");
  check(student.grades.every(item => item.student_id === "s1"), "Student grades must exclude classmates.");
  check(student.attendance.every(item => item.student_id === "s1"), "Student attendance must exclude classmates.");
  check(student.members.every(item => item.user_id === "demo-student"), "Student account data must exclude other profiles.");
  check(student.finance.length === 0, "Students must not receive the administrative ledger.");
  const family = visibleDemoData(data, "family");
  check(family.students.length === 1 && family.students[0].guardian_user_id === "demo-family", "Guardians must see only linked students.");
  check(family.finance.length === 0, "Family access must not include school finance.");
  const teacher = visibleDemoData(data, "teacher");
  check(teacher.classes.every(group => group.teacher_id === "demo-teacher"), "Teachers must see only assigned classes.");
  check(!teacher.tasks.some(task => task.class_id === "c2"), "Teacher tasks must remain school/class scoped.");
  check(teacher.finance.length === 0, "Teachers must not receive finance.");
  const response = applyDemoRecord(data, { kind: "submissions", values: { student_id: "s1", task_id: "t1", content: "Minha solução usa energia solar e sensores." } });
  check(visibleDemoData(response, "student").submissions.length === 1, "A student response must be visible in their own panel.");
  check(visibleDemoData(response, "teacher").submissions.length === 1, "The assigned teacher must see the student's response.");
  const accesses: SchoolAccess[] = data.members.map(membership => ({ membership, school: DEMO_SCHOOL }));
  check(selectSchoolAccess(accesses, null, "student")?.membership.role === "student", "An authorized student profile must be selected.");
  check(selectSchoolAccess(accesses.filter(access => access.membership.role === "family"), null, "admin")?.membership.role === "family", "Profile selection must not fabricate admin access.");
  check(selectSchoolAccess([], null, "admin") === undefined, "An unlinked account has no school authorization.");
  const selected = studentScope(family, "other-student");
  check(selected.students.length === 0 && selected.grades.length === 0 && selected.tasks.length === 0, "An unknown student must not reveal data.");
  const days = calendarDays(new Date(2026, 10, 1));
  check(days.length === 42 && days[0].getDay() === 0, "The calendar must render six Sunday-based weeks.");
  check(localDateKey(new Date(2026, 10, 12)) === "2026-11-12", "Calendar keys must use local dates.");
  for (const role of ["student", "teacher", "family", "admin"] as SchoolRole[]) {
    check(profileFromPath(`${PROFILE_PATHS[role]}/notas`) === role, "Each profile must have a separate route.");
    const adminSections = SCHOOL_NAV.filter(item => ["financeiro", "escola", "acessos"].includes(item.id));
    check(role === "admin" || adminSections.every(item => !item.roles.includes(role)), "Management controls must not appear in non-admin profiles.");
  }
  return "Verificações de escopo, rotas, demonstração e calendário concluídas.";
}
