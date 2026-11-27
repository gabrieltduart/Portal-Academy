import { useState } from "react";
import { User } from "@/types";
import Sidebar from "@/components/layout/Sidebar";
import StatCard from "@/components/features/StatCard";
import AnnouncementCard from "@/components/features/AnnouncementCard";
import { ADMIN_STATS, MOCK_ANNOUNCEMENTS, TEACHER_CLASS_STUDENTS } from "@/constants/mockData";
import { LayoutDashboard, Users, BarChart2, Bell } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  user: User;
  onLogout: () => void;
}

const NAV_ITEMS = [
  { id: "dashboard",     label: "Visão Geral",   icon: <LayoutDashboard size={18} /> },
  { id: "performance",   label: "Desempenho",     icon: <BarChart2 size={18} /> },
  { id: "students",      label: "Alunos",          icon: <Users size={18} /> },
  { id: "announcements", label: "Comunicados",     icon: <Bell size={18} /> },
];

export default function AdminDashboard({ user, onLogout }: Props) {
  const [tab, setTab] = useState("dashboard");

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar user={user} activeTab={tab} onTabChange={setTab} onLogout={onLogout} navItems={NAV_ITEMS} />

      <main className="flex-1 overflow-auto">
        <div className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b border-slate-100 px-8 py-4">
          <h1 className="font-heading font-bold text-slate-800 text-xl">
            {tab === "dashboard" ? "Painel da Coordenação" : tab === "performance" ? "Desempenho Geral" : tab === "students" ? "Alunos" : "Comunicados"}
          </h1>
          <p className="text-slate-500 text-sm">3º Bimestre 2026 · Portal Academy</p>
        </div>

        <div className="p-8 page-enter">
          {tab === "dashboard" && (
            <div className="space-y-6">
              <div className="gradient-primary rounded-3xl p-6 text-white relative overflow-hidden">
                <div className="relative z-10">
                  <p className="text-blue-100 text-sm">Bem-vindo(a) à coordenação!</p>
                  <h2 className="font-heading text-2xl font-bold mt-1">{user.name} 🏫</h2>
                  <p className="text-blue-200 text-sm mt-1">Escola Portal Academy · 3º Bimestre</p>
                </div>
                <div className="absolute right-6 top-6 opacity-10 text-8xl">🏫</div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard icon="👩‍🎓" label="Total de Alunos" value={ADMIN_STATS.totalStudents} subtitle="Matriculados" color="blue" />
                <StatCard icon="👩‍🏫" label="Professores" value={ADMIN_STATS.totalTeachers} subtitle="No quadro" color="purple" />
                <StatCard icon="📊" label="Média Escolar" value={ADMIN_STATS.averageGrade} subtitle="Escola toda" color="green" />
                <StatCard icon="✅" label="Frequência Média" value={`${ADMIN_STATS.averageAttendance}%`} subtitle="Presença geral" color="amber" />
              </div>

              {/* By Grade */}
              <div>
                <h3 className="font-heading font-bold text-slate-800 mb-3">Desempenho por Série</h3>
                <div className="bg-white rounded-2xl border border-slate-100 shadow-card divide-y divide-slate-50">
                  {ADMIN_STATS.byGrade.map((item) => {
                    const pct = (item.average / 10) * 100;
                    const barColor = item.average >= 8 ? "bg-emerald-500" : item.average >= 7 ? "bg-blue-500" : "bg-amber-500";
                    const textColor = item.average >= 8 ? "text-emerald-600" : item.average >= 7 ? "text-blue-600" : "text-amber-600";
                    return (
                      <div key={item.grade} className="px-5 py-4 flex items-center gap-4">
                        <div className="w-20">
                          <p className="text-sm font-semibold text-slate-800">{item.grade}</p>
                          <p className="text-xs text-slate-400">{item.students} alunos</p>
                        </div>
                        <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                          <div className={`h-full ${barColor} rounded-full`} style={{ width: `${pct}%` }} />
                        </div>
                        <span className={`text-base font-bold font-heading ${textColor} w-10 text-right`}>{item.average}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {tab === "performance" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white rounded-2xl border border-emerald-100 p-5 shadow-card">
                  <p className="text-emerald-600 font-bold text-3xl font-heading">{TEACHER_CLASS_STUDENTS.filter(s => s.average >= 9).length}</p>
                  <p className="text-sm text-slate-500 font-medium">Alunos com Excelência</p>
                  <p className="text-xs text-slate-400">Média ≥ 9.0</p>
                </div>
                <div className="bg-white rounded-2xl border border-blue-100 p-5 shadow-card">
                  <p className="text-blue-600 font-bold text-3xl font-heading">{TEACHER_CLASS_STUDENTS.filter(s => s.average >= 7 && s.average < 9).length}</p>
                  <p className="text-sm text-slate-500 font-medium">Alunos em Bom Nível</p>
                  <p className="text-xs text-slate-400">Média 7.0–8.9</p>
                </div>
                <div className="bg-white rounded-2xl border border-amber-100 p-5 shadow-card">
                  <p className="text-amber-600 font-bold text-3xl font-heading">{TEACHER_CLASS_STUDENTS.filter(s => s.average < 7).length}</p>
                  <p className="text-sm text-slate-500 font-medium">Alunos em Atenção</p>
                  <p className="text-xs text-slate-400">Média abaixo de 7.0</p>
                </div>
              </div>

              <div>
                <h3 className="font-heading font-bold text-slate-800 mb-3">Ranking da Turma (8º B — Demo)</h3>
                <div className="bg-white rounded-2xl border border-slate-100 shadow-card divide-y divide-slate-50">
                  {[...TEACHER_CLASS_STUDENTS].sort((a, b) => b.average - a.average).map((s, index) => {
                    const medals = ["🥇", "🥈", "🥉"];
                    const gradeColor = s.average >= 9 ? "text-emerald-600" : s.average >= 7 ? "text-blue-600" : "text-amber-600";
                    return (
                      <div key={s.id} className="px-5 py-3.5 flex items-center gap-4">
                        <span className="text-lg w-8 text-center">{medals[index] ?? `${index + 1}°`}</span>
                        <div className="w-9 h-9 gradient-primary rounded-xl flex items-center justify-center text-white font-bold text-sm">
                          {s.name.charAt(0)}
                        </div>
                        <p className="flex-1 text-sm font-semibold text-slate-800">{s.name}</p>
                        <p className="text-xs text-slate-400">Freq: {s.attendance}%</p>
                        <p className={cn("text-lg font-bold font-heading", gradeColor)}>{s.average.toFixed(1)}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {tab === "students" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-slate-500 text-sm">{ADMIN_STATS.totalStudents} alunos matriculados</p>
                <button className="gradient-primary text-white text-sm px-4 py-2 rounded-xl font-semibold hover:opacity-90 transition-all">
                  + Novo Aluno
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {TEACHER_CLASS_STUDENTS.map((s) => {
                  const avg = s.average;
                  const statusBg = avg >= 9 ? "bg-emerald-100 text-emerald-700" : avg >= 7 ? "bg-blue-100 text-blue-700" : avg >= 5 ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700";
                  const status = avg >= 9 ? "Excelente" : avg >= 7 ? "Bom" : "Atenção";
                  return (
                    <div key={s.id} className="bg-white rounded-2xl border border-slate-100 p-5 shadow-card hover:shadow-card-hover transition-all">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center text-white font-bold">
                          {s.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800 text-sm">{s.name}</p>
                          <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium", statusBg)}>{status}</span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="bg-slate-50 rounded-xl p-2.5 text-center">
                          <p className="text-xs text-slate-400">Média</p>
                          <p className="font-bold text-slate-700">{avg.toFixed(1)}</p>
                        </div>
                        <div className="bg-slate-50 rounded-xl p-2.5 text-center">
                          <p className="text-xs text-slate-400">Frequência</p>
                          <p className="font-bold text-slate-700">{s.attendance}%</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === "announcements" && (
            <div className="max-w-2xl space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-heading font-bold text-slate-800">Comunicados</h3>
                <button className="gradient-primary text-white text-sm px-4 py-2 rounded-xl font-semibold hover:opacity-90 transition-all">
                  + Novo Comunicado
                </button>
              </div>
              {MOCK_ANNOUNCEMENTS.map((a) => <AnnouncementCard key={a.id} announcement={a} />)}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
