import { Navigate, useLocation } from "react-router-dom";
import SchoolDashboard from "@/pages/SchoolDashboard";
import type { SchoolRole } from "@/types/schoolai";
interface Props { role: SchoolRole }
export default function SchoolProfilePage({ role }: Props) {
  const { pathname, search } = useLocation();
  const params = new URLSearchParams(search);
  if (params.get("perfil") !== role) {
    params.set("perfil", role);
    return <Navigate to={{ pathname, search: `?${params.toString()}` }} replace />;
  }
  return <SchoolDashboard requiredRole={role} />;
}
