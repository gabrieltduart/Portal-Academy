import { useState } from "react";
import { User } from "@/types";
import Sidebar from "@/components/layout/Sidebar";
import StatCard from "@/components/features/StatCard";
import { TEACHER_CLASS_STUDENTS, MOCK_SUBJECTS, MOCK_ACTIVITIES } from "@/constants/mockData";
import { LayoutDashboard, Users, BookOpen, BarChart2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  user: User;
  onLogout: () => void;
}

const NAV_ITEMS = [
  { id: "dashboard", label: "Painel", icon: <LayoutDashboard size={18} /> },
  { id: "students",  label: "Alunos", icon: <Users size={18} /> },
  { id: "activities", label: "Atividades", icon: <BarChart2 size={18} /> },
];

export default function TeacherDashboard({ user, onLogout }: Props) {
  const [tab, setTab] = useState("dashboard");
  const [search, setSearch] = useState("");

  const filtered = TEACHER_CLASS_STUDENTS.filter(s => s.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar user={user} activeTab={tab} onTabChange={setTab} onLogout={onLogout} navItems={NAV_ITEMS} />

      <main className="flex-1 overflow-auto">
        <div className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b border-slate-100 px-8 py-4">
          <h1 className="font-heading font-bold text-slate-800 text-xl">
            {tab === "dashboard" ? "Painel do Professor" : tab === "students" ? "Alunos — 8º B" : "Atividades"}
          </h1>
          <p className="text-slate-500 text-sm">Turma 8º B · Tecnologia</p>
        </div>

        <div className="p-8 page-enter">
          {tab === "dashboard" && (
            <div className="space-y-6">
              <div className="gradient-primary rounded-3xl p-6 text-white">
                <p className="text-blue-100 text-sm">Olá, professor(a)!</p>
                <h2 className="font-heading text-2xl font-bold mt-1">{user.name} 👋</h2>
                <p className="text-blue-200 text-sm mt-1">Turma 8º B · 28 alunos · Disciplina: Tecnologia</p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard icon="👩‍🎓" label="Total de Alunos" value={TEACHER_CLASS_STUDENTS.length} subtitle="Na turma" color="blue" />
                <StatCard icon="📊" label="Média da Turma" value="7.8" subtitle="3º Bimestre" color="green" />
                <StatCard icon="⚠️" label="Em Risco" value={TEACHER_CLASS_STUDENTS.filter(s => s.average < 7).length} subtitle="Abaixo de 7.0" color="amber" />
                <StatCard icon="🌟" label="Destaques" value={TEACHER_CLASS_STUDENTS.filter(s => s.average >= 9).length} subtitle="Nota acima de 9" color="purple" />
              </div>

              {/* Student Status Overview */}
              <div>
                <h3 className="font-heading font-bold text-slate-800 mb-3">Visão da Turma</h3>
                <div className="bg-white rounded-2xl border border-slate-100 shadow-card divide-y divide-slate-50">
                  {TEACHER_CLASS_STUDENTS.map((student) => {
                    const avg = student.average;
                    const gradeColor = avg >= 9 ? "text-emerald-600" : avg >= 7 ? "text-blue-600" : avg >= 5 ? "text-amber-600" : "text-red-600";
                    const gradeBg = avg >= 9 ? "bg-emerald-50" : avg >= 7 ? "bg-blue-50" : avg >= 5 ? "bg-amber-50" : "bg-red-50";
                    const trendIcon = student.trend === "up" ? "📈" : student.trend === "down" ? "📉" : "➡️";
                    return (
                      <div key={student.id} className="px-5 py-3.5 flex items-center gap-4">
                        <div className="w-9 h-9 gradient-primary rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                          {student.name.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-slate-800">{student.name}</p>
                          <p className="text-xs text-slate-400">Frequência: {student.attendance}%</p>
                        </div>
                        <span className="text-sm">{trendIcon}</span>
                        <div className={cn("px-3 py-1 rounded-xl text-center min-w-[48px]", gradeBg)}>
                          <p className={cn("text-base font-bold font-heading", gradeColor)}>{avg.toFixed(1)}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {tab === "students" && (
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Buscar aluno..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full max-w-xs px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filtered.map((student) => {
                  const avg = student.average;
                  const gradeColor = avg >= 9 ? "text-emerald-600" : avg >= 7 ? "text-blue-600" : avg >= 5 ? "text-amber-600" : "text-red-600";
                  const status = avg >= 9 ? "Excelente" : avg >= 7 ? "Bom" : avg >= 5 ? "Regular" : "Crítico";
                  const statusBg = avg >= 9 ? "bg-emerald-100 text-emerald-700" : avg >= 7 ? "bg-blue-100 text-blue-700" : avg >= 5 ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700";
                  return (
                    <div key={student.id} className="bg-white rounded-2xl border border-slate-100 p-5 shadow-card">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-11 h-11 gradient-primary rounded-xl flex items-center justify-center text-white font-bold">
                          {student.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800">{student.name}</p>
                          <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium", statusBg)}>{status}</span>
                        </div>
                        <p className={cn("ml-auto text-2xl font-bold font-heading", gradeColor)}>{avg.toFixed(1)}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-slate-50 rounded-xl p-3 text-center">
                          <p className="text-xs text-slate-400">Frequência</p>
                          <p className="font-bold text-slate-700">{student.attendance}%</p>
                        </div>
                        <div className="bg-slate-50 rounded-xl p-3 text-center">
                          <p className="text-xs text-slate-400">Tendência</p>
                          <p className="font-bold text-slate-700">{student.trend === "up" ? "📈 Subindo" : student.trend === "down" ? "📉 Caindo" : "➡️ Estável"}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === "activities" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading font-bold text-slate-800">Atividades Lançadas</h3>
                <button className="gradient-primary text-white text-sm px-4 py-2 rounded-xl font-semibold hover:opacity-90 transition-all">
                  + Nova Atividade
                </button>
              </div>
              {MOCK_ACTIVITIES.map((act) => {
                const sub = MOCK_SUBJECTS.find(s => s.id === act.subjectId);
                const typeColors: Record<string, string> = { prova: "bg-red-100 text-red-700", trabalho: "bg-purple-100 text-purple-700", exercício: "bg-blue-100 text-blue-700", projeto: "bg-teal-100 text-teal-700" };
                const statusColors: Record<string, string> = { avaliado: "bg-emerald-100 text-emerald-700", entregue: "bg-blue-100 text-blue-700", pendente: "bg-amber-100 text-amber-700" };
                return (
                  <div key={act.id} className="bg-white rounded-2xl border border-slate-100 p-5 shadow-card flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{sub?.icon}</span>
                      <div>
                        <p className="font-semibold text-slate-800 text-sm">{act.title}</p>
                        <div className="flex gap-2 mt-1">
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${typeColors[act.type]}`}>{act.type}</span>
                          <span className="text-xs text-slate-400">{sub?.name}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      {act.grade && <span className="text-base font-bold text-blue-600">{act.grade}/{act.maxGrade}</span>}
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColors[act.status]}`}>
                        {act.status.charAt(0).toUpperCase() + act.status.slice(1)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
