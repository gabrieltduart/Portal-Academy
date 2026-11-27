import { Subject } from "@/types";
import { getSubjectColorClasses, getGradeColor } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface Props {
  subject: Subject;
}

export default function SubjectCard({ subject }: Props) {
  const colors = getSubjectColorClasses(subject.color);
  const progress = Math.round((subject.completedActivities / subject.activities) * 100);

  const TrendIcon = subject.trend === "up" ? TrendingUp : subject.trend === "down" ? TrendingDown : Minus;
  const trendColor = subject.trend === "up" ? "text-emerald-500" : subject.trend === "down" ? "text-red-500" : "text-slate-400";

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-card hover:shadow-card-hover transition-all hover:-translate-y-0.5 cursor-pointer">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-11 h-11 ${colors.light} rounded-xl flex items-center justify-center text-xl`}>
            {subject.icon}
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 text-sm">{subject.name}</h3>
            <p className="text-xs text-slate-400">{subject.teacher}</p>
          </div>
        </div>
        <TrendIcon className={`w-4 h-4 ${trendColor}`} />
      </div>

      {/* Grade */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-slate-500 font-medium">Média atual</span>
        <span className={`text-2xl font-bold font-heading ${getGradeColor(subject.grade)}`}>
          {subject.grade.toFixed(1)}
        </span>
      </div>

      {/* Progress bar */}
      <div className="mb-3">
        <div className="flex justify-between text-xs text-slate-400 mb-1.5">
          <span>Atividades</span>
          <span>{subject.completedActivities}/{subject.activities}</span>
        </div>
        <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div
            className={`h-full ${colors.bg} rounded-full transition-all`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <p className="text-xs text-slate-400">{progress}% das atividades concluídas</p>
    </div>
  );
}
