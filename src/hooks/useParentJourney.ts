import { useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { getLinkedStudents, getStudentPeriods, getStudentJourney } from "@/lib/parentApi";
import { parentTabHref, parentViewFromLocation } from "@/lib/parentNavigation";
import { PARENT_SECTIONS } from "@/constants/parentNavigation";
import { ACADEMIC_EXAMPLE_STUDENT, ACADEMIC_EXAMPLE_PERIODS, getAcademicExampleContext } from "@/constants/academicExamples";

export function useParentJourney() {
  const { user, recovering } = useAuth();
  const [params, setParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const tab = parentViewFromLocation(location.pathname, location.search);
  const isAcademicView = PARENT_SECTIONS.find(section => section.id === tab)?.area === "academic";
  const presentation = params.get("presentation") === "on";
  const studentsQuery = useQuery({ queryKey: ["linked-students", user?.id], queryFn: getLinkedStudents, enabled: !!user && !recovering && !presentation, retry: false, refetchInterval: presentation ? false : 60000 });
  const students = presentation ? [ACADEMIC_EXAMPLE_STUDENT] : studentsQuery.error ? [] : studentsQuery.data || [];
  const selected = students.find(student => student.id === params.get("student")) || students[0];
  const isExample = presentation;
  const periodsQuery = useQuery({ queryKey: ["periods", user?.id, selected?.id], queryFn: () => getStudentPeriods(selected!.id), enabled: !!user && !recovering && !presentation && !!selected && isAcademicView, retry: false, refetchInterval: !presentation && !!selected && isAcademicView ? 60000 : false });
  const periods = presentation ? ACADEMIC_EXAMPLE_PERIODS : periodsQuery.error ? [] : periodsQuery.data || [];
  const period = periods.find(item => item.id === params.get("period")) || periods[0];
  const journeyQuery = useQuery({ queryKey: ["journey", user?.id, selected?.id, period?.id], queryFn: () => getStudentJourney(selected!.id, period!.id), enabled: !!user && !recovering && !presentation && !!selected && !!period && isAcademicView, retry: false, refetchInterval: !presentation && !!period && isAcademicView ? 60000 : false });
  const exampleContext = useMemo(() => presentation && period ? getAcademicExampleContext(period) : undefined, [presentation, period]);
  const error = presentation ? null : studentsQuery.error || (selected && isAcademicView ? periodsQuery.error || journeyQuery.error : null);
  const context = presentation ? exampleContext : !error && selected && isAcademicView ? journeyQuery.data : undefined;
  useEffect(() => { if (error) toast.error(error.message); }, [error]);
  const update = (key: string, value: string, studentId?: string) => {
    const next = new URLSearchParams(params);
    if (studentId) { next.set("student", studentId); next.delete("period"); next.set("presentation", "off"); }
    if (key === "view") { navigate(parentTabHref(value, next.toString())); return; }
    next.set(key, value);
    if (key === "student") { next.delete("period"); if (value !== ACADEMIC_EXAMPLE_STUDENT.id) next.set("presentation", "off"); }
    if (key === "presentation" && value === "off") {
      if (next.get("student") === ACADEMIC_EXAMPLE_STUDENT.id) next.delete("student");
      if (ACADEMIC_EXAMPLE_PERIODS.some(item => item.id === next.get("period"))) next.delete("period");
    }
    setParams(next);
  };
  const retry = () => {
    if (!selected || studentsQuery.error) { void studentsQuery.refetch(); return; }
    if (!period || periodsQuery.error) { void periodsQuery.refetch(); return; }
    void journeyQuery.refetch();
  };
  const student = user && selected && context ? { ...selected, parentId: user.id, overallAverage: context.student.overallAverage, attendance: context.student.attendance } : null;
  return { students, periods, selected, period, student, context, error, update, isExample, presentation, tab,
    loading: !!user && !presentation && (studentsQuery.isLoading || (!!selected && isAcademicView && (periodsQuery.isLoading || journeyQuery.isLoading))), retry };
}
