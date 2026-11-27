import type { SchoolAccess, SchoolData, SchoolRole } from "@/types/schoolai";

export function selectSchoolAccess(accesses: SchoolAccess[], schoolId: string | null, profile: string | null): SchoolAccess | undefined {
  const inSchool = schoolId ? accesses.filter(access => access.school.id === schoolId) : accesses;
  return inSchool.find(access => access.membership.role === profile) || inSchool[0] || accesses.find(access => access.membership.role === profile) || accesses[0];
}
export function scopeSchoolData(data: SchoolData, role: SchoolRole, userId: string, studentIds: string[] = []): SchoolData {
  if (role === "admin") return data;
  const students = data.students.filter(student => role === "teacher" ? data.classes.some(group => group.id === student.class_id && group.teacher_id === userId) : role === "student" ? studentIds.includes(student.id) : student.guardian_user_id === userId);
  const classes = data.classes.filter(group => role === "teacher" ? group.teacher_id === userId : students.some(student => student.class_id === group.id));
  const ownRecord = (record: { student_id: string }) => students.some(student => student.id === record.student_id);
  return { ...data, classes, students, members: data.members.filter(member => member.user_id === userId), grades: data.grades.filter(ownRecord), attendance: data.attendance.filter(ownRecord), submissions: data.submissions.filter(ownRecord), tasks: data.tasks.filter(task => classes.some(group => group.id === task.class_id)), finance: [] };
}
export function studentScope(data: SchoolData, studentId: string): SchoolData {
  const student = data.students.find(item => item.id === studentId);
  return { ...data, students: student ? [student] : [], classes: data.classes.filter(group => group.id === student?.class_id), grades: data.grades.filter(item => item.student_id === studentId), attendance: data.attendance.filter(item => item.student_id === studentId), tasks: data.tasks.filter(task => task.class_id === student?.class_id), submissions: data.submissions.filter(item => item.student_id === studentId) };
}
