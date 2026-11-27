import { supabase } from "@/lib/api";
import { schoolNameSchema } from "@/lib/schoolSettingsSchemas";
import type { SchoolNameRequest } from "@/types/schoolSettings";

export async function renameSchool(schoolId: string, request: SchoolNameRequest): Promise<string> {
  const { name } = schoolNameSchema.parse(request);
  const { data, error } = await supabase.rpc("rename_schoolai_school", {
    p_school_id: schoolId, p_name: name, p_expected_name: request.expectedName,
  });
  if (error) throw new Error(error.message);
  return schoolNameSchema.parse({ name: data }).name;
}
