import type { School, SchoolRole } from "@/types/schoolai";

export interface SchoolNameValues { name: string }
export interface SchoolNameRequest extends SchoolNameValues { expectedName: string }
export interface SchoolNameFormProps {
  school: School;
  role: SchoolRole;
  demo: boolean;
  onDemoRename: (name: string) => void;
}
