export interface SchoolFieldOption { value: string; label: string }
export interface SchoolFieldSpec { name: string; label: string; type?: "text" | "email" | "number" | "date" | "textarea" | "select"; options?: SchoolFieldOption[]; optional?: boolean; max?: number; defaultValue?: string }
