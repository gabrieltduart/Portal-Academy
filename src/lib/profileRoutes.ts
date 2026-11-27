import type { SchoolRole } from "@/types/schoolai";
export const PROFILE_PATHS: Record<SchoolRole, string> = { student: "/aluno", teacher: "/professor", family: "/responsavel", admin: "/administracao" };
export function profileFromPath(path: string): SchoolRole | undefined {
  return (Object.keys(PROFILE_PATHS) as SchoolRole[]).find(role => path === PROFILE_PATHS[role] || path.startsWith(`${PROFILE_PATHS[role]}/`));
}
