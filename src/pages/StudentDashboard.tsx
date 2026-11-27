import { useState } from "react";
import { User } from "@/types";
import Sidebar from "@/components/layout/Sidebar";
import StatCard from "@/components/features/StatCard";
import SubjectCard from "@/components/features/SubjectCard";
import AnnouncementCard from "@/components/features/AnnouncementCard";
import { MOCK_STUDENT, MOCK_SUBJECTS, MOCK_ACTIVITIES, MOCK_ANNOUNCEMENTS } from "@/constants/mockData";
import { formatDate, getGradeColor } from "@/lib/utils";
import { LayoutDashboard, BookOpen, BarChart2, Bell } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  user: User;
  onLogout: () => void;
}

const NAV_ITEMS = [
  { id: "dashboard", label: "Início", icon: <LayoutDashboard size={18} /> },
  { id: "subjects",  label: "Matérias", icon: <BookOpen size={18} /> },
  { id: "activities", label: "Atividades", icon: <BarChart2 size={18} /> },
  { id: "announcements", label: "Avisos", icon: <Bell size={18} /> },
];

export default function StudentDashboard({ user, onLogout }: Props) {
  const [tab, setTab] = useState("dashboard");
  const student = MOCK_STUDENT;

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar user={user} activeTab={tab} onTabChange={setTab} onLogout={onLogout} navItems={NAV_ITEMS} />

      <main className="flex-1 overflow-auto">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b border-slate-100 px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="font-heading font-bold text-slate-800 text-xl">
              {tab === "dashboard" ? "Meu Painel" : tab === "subjects" ? "Minhas Matérias" : tab === "activities" ? "Atividades" : "Avisos"}
            </h1>
            <p className="text-slate-500 text-sm">{student.grade} · {student.className}</p>
          </div>
          <div className="text-sm text-slate-400">{new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })}</div>
        </div>

        <div className="p-8 page-enter">
          {tab === "dashboard" && (
            <div className="space-y-6">
              {/* Welcome */}
              <div className="gradient-primary rounded-3xl p-6 text-white relative overflow-hidden">
                <div className="relative z-10">
                  <p className="text-blue-100 text-sm">Bem-vindo de volta!</p>
                  <h2 className="font-heading text-2xl font-bold mt-1">Olá, {user.name.split(" ")[0]} 👋</h2>
                  <p className="text-blue-200 text-sm mt-1">3º Bimestre 2026 · Semana 28</p>
                </div>
                <div className="absolute right-4 top-4 opacity-10 text-9xl">🎒</div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard icon="📊" label="Média Geral" value={student.overallAverage.toFixed(1)} subtitle="3º Bimestre" color="blue" />
                <StatCard icon="✅" label="Frequência" value={`${student.attendance}%`} subtitle="Presença" color="green" />
                <StatCard icon="📚" label="Matérias" value={MOCK_SUBJECTS.length} subtitle="No total" color="purple" />
                <StatCard icon="⏳" label="Pendentes" value={MOCK_ACTIVITIES.filter(a => a.status === "pendente").length} subtitle="Atividades" color="amber" />
              </div>

              {/* Recent Activities */}
              <div>
                <h3 className="font-heading font-bold text-slate-800 mb-3">Atividades Recentes</h3>
                <div className="bg-white rounded-2xl border border-slate-100 shadow-card divide-y divide-slate-50">
                  {MOCK_ACTIVITIES.slice(0, 5).map((act) => {
                    const sub = MOCK_SUBJECTS.find(s => s.id === act.subjectId);
                    const statusColors: Record<string, string> = {
                      avaliado: "bg-emerald-100 text-emerald-700",
                      entregue: "bg-blue-100 text-blue-700",
                      pendente: "bg-amber-100 text-amber-700",
                    };
                    return (
                      <div key={act.id} className="flex items-center justify-between px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <span className="text-xl">{sub?.icon}</span>
                          <div>
                            <p className="text-sm font-medium text-slate-800">{act.title}</p>
                            <p className="text-xs text-slate-400">{sub?.name} · {formatDate(act.date)}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          {act.grade !== undefined && (
                            <span className={`text-sm font-bold ${getGradeColor(act.grade)}`}>{act.grade}</span>
                          )}
                          <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[act.status]}`}>
                            {act.status.charAt(0).toUpperCase() + act.status.slice(1)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {tab === "subjects" && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {MOCK_SUBJECTS.map((sub) => <SubjectCard key={sub.id} subject={sub} />)}
            </div>
          )}

          {tab === "activities" && (
            <div className="space-y-3">
              {MOCK_ACTIVITIES.map((act) => {
                const sub = MOCK_SUBJECTS.find(s => s.id === act.subjectId);
                const typeColors: Record<string, string> = { prova: "bg-red-100 text-red-700", trabalho: "bg-purple-100 text-purple-700", exercício: "bg-blue-100 text-blue-700", projeto: "bg-teal-100 text-teal-700" };
                const statusColors: Record<string, string> = { avaliado: "bg-emerald-100 text-emerald-700", entregue: "bg-blue-100 text-blue-700", pendente: "bg-amber-100 text-amber-700" };
                return (
                  <div key={act.id} className="bg-white rounded-2xl border border-slate-100 p-5 shadow-card flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span className="text-2xl">{sub?.icon}</span>
                      <div>
                        <p className="font-semibold text-slate-800 text-sm">{act.title}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-slate-400">{sub?.name}</span>
                          <span className="text-slate-200">·</span>
                          <span className="text-xs text-slate-400">{formatDate(act.date)}</span>
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${typeColors[act.type]}`}>{act.type}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      {act.grade !== undefined ? (
                        <div className="text-center">
                          <p className={`text-xl font-bold font-heading ${getGradeColor(act.grade)}`}>{act.grade}</p>
                          <p className="text-xs text-slate-400">de {act.maxGrade}</p>
                        </div>
                      ) : <div className="w-10" />}
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColors[act.status]}`}>
                        {act.status.charAt(0).toUpperCase() + act.status.slice(1)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {tab === "announcements" && (
            <div className="max-w-2xl space-y-4">
              {MOCK_ANNOUNCEMENTS.map((a) => <AnnouncementCard key={a.id} announcement={a} />)}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
