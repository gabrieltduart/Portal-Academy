export type SchoolRole = "admin" | "teacher" | "family" | "student";
export interface StudentAccount { student_id: string; school_id: string; user_id: string }
export type RecordKind = "classes" | "students" | "members" | "grades" | "attendance" | "tasks" | "notices" | "finance" | "submissions";
export interface School { id: string; name: string; passing_grade: number; user_id: string }
export interface Membership { id: string; school_id: string; user_id: string; role: SchoolRole; display_name: string }
export interface SchoolClass { id: string; school_id: string; name: string; subject: string; teacher_id: string | null }
export interface SchoolStudent { id: string; school_id: string; class_id: string; name: string; guardian_user_id: string | null }
export interface SchoolGrade { id: string; school_id: string; class_id: string; student_id: string; subject: string; term: string; score: number }
export interface SchoolAttendance { id: string; school_id: string; class_id: string; student_id: string; date: string; status: string }
export interface SchoolTask { id: string; school_id: string; class_id: string; title: string; subject: string; due_date: string; type: string; description: string }
export interface SchoolNotice { id: string; school_id: string; title: string; content: string; created_at: string }
export interface SchoolFinance { id: string; school_id: string; description: string; amount: number; due_date: string; status: string }
export interface SchoolSubmission { id: string; school_id: string; class_id: string; student_id: string; task_id: string; content: string; created_at: string }
export interface SchoolData { classes: SchoolClass[]; students: SchoolStudent[]; members: Membership[]; grades: SchoolGrade[]; attendance: SchoolAttendance[]; tasks: SchoolTask[]; notices: SchoolNotice[]; finance: SchoolFinance[]; submissions: SchoolSubmission[] }
export type SchoolRecord = SchoolData[RecordKind][number];
export interface SchoolAccess { membership: Membership; school: School }
export interface RecordRequest { kind: RecordKind; values: Record<string, string>; id?: string }
export interface SchoolView { data: SchoolData; school?: School; role: SchoolRole; demo: boolean; loading: boolean; error: Error | null; saving: boolean; save: (request: RecordRequest) => Promise<void>; retry: () => void }
export interface SchoolChatMessage { id: string; role: "assistant" | "user"; content: string }
export interface SchoolEditorState { kind: RecordKind; record?: SchoolRecord; initialValues?: Record<string, string> }
