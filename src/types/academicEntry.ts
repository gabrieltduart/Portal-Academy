export type EntryKind = "student" | "period" | "grade" | "task" | "attendance" | "engagement";
export interface AcademicFieldDefinition {
  name: string; label: string; type?: "date" | "decimal" | "textarea";
  required?: boolean; maxLength?: number; min?: number; max?: number;
  options?: { value: string; label: string }[];
}
export interface AcademicEntryResult { studentId: string; periodId?: string }
export interface AcademicPeriodRange { start: string; end: string }
export interface AcademicEntryProps {
  kind: EntryKind; studentId?: string; periodId?: string; range?: AcademicPeriodRange;
  onSaved: (result: AcademicEntryResult) => void;
}
