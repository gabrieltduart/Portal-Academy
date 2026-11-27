import { LayoutDashboard, Users, GraduationCap, BookOpen, ClipboardCheck, CalendarCheck, Bell, Wallet, FileCheck2, Rocket, Settings, HeartHandshake, ImagePlus, MessageCircle, CalendarDays, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { SchoolRole, RecordKind } from "@/types/schoolai";
export interface SchoolNavItem { id: string; label: string; icon: LucideIcon; roles: SchoolRole[]; kind?: RecordKind; description: string }
export const SCHOOL_ROLE_LABELS: Record<SchoolRole, string> = { admin: "Administrador", teacher: "Professor", family: "Responsável", student: "Aluno" };
export const SCHOOL_NAV: SchoolNavItem[] = [
  { id: "inicio", label: "Visão geral", icon: LayoutDashboard, roles: ["admin", "teacher", "family", "student"], description: "O essencial da sua escola, em um só lugar." },
  { id: "alunos", label: "Alunos", icon: Users, roles: ["admin", "teacher"], kind: "students", description: "Matrículas e vínculos com as famílias." },
  { id: "equipe", label: "Equipe e famílias", icon: GraduationCap, roles: ["admin"], kind: "members", description: "Vincule contas verificadas e conceda o acesso adequado." },
  { id: "turmas", label: "Turmas", icon: BookOpen, roles: ["admin", "teacher"], kind: "classes", description: "Organize turmas, disciplinas e professores responsáveis." },
  { id: "notas", label: "Boletim e notas", icon: ClipboardCheck, roles: ["admin", "teacher", "family", "student"], kind: "grades", description: "Resultados por aluno, disciplina e período, na escala de 0 a 10." },
  { id: "frequencia", label: "Frequência", icon: CalendarCheck, roles: ["admin", "teacher", "family", "student"], kind: "attendance", description: "Registre e acompanhe a presença em sala." },
  { id: "tarefas", label: "Tarefas e provas", icon: FileCheck2, roles: ["admin", "teacher", "family", "student"], kind: "tasks", description: "Prazos, avaliações e respostas dos alunos." },
  { id: "avisos", label: "Comunicados", icon: Bell, roles: ["admin", "teacher", "family", "student"], kind: "notices", description: "Informações que aproximam a escola e as famílias." },
  { id: "pedagogia", label: "Pedagogia e apoio", icon: HeartHandshake, roles: ["admin", "teacher", "family", "student"], description: "Orientação de estudos, canais de apoio e seus pedidos de atendimento. Permissões profissionais são verificadas separadamente." },
  { id: "calendario", label: "Agenda e calendário", icon: CalendarDays, roles: ["admin", "teacher", "family", "student"], description: "Datas das tarefas, provas e projetos publicados para o seu acesso." },
  { id: "mensagens", label: "Mensagens", icon: MessageCircle, roles: ["admin", "teacher", "family", "student"], description: "Entre em contato com a equipe verificada da escola. Conversas de atendimento permanecem privadas." },
  { id: "configuracoes", label: "Configurações", icon: Settings, roles: ["admin", "teacher", "family", "student"], description: "Confira sua conta, seus acessos e a identidade da escola." },
  { id: "acessos", label: "Acesso dos alunos", icon: ShieldCheck, roles: ["admin"], description: "Vincule uma conta própria e verificada à matrícula do aluno, sem usar a conta do responsável." },
  { id: "financeiro", label: "Financeiro", icon: Wallet, roles: ["admin"], kind: "finance", description: "Controle básico de receitas previstas e recebimentos registrados." },
  { id: "escola", label: "Nome da escola", icon: Settings, roles: ["admin"], description: "Altere a identificação desta escola sem modificar a marca da plataforma." },
  { id: "marca", label: "Nome da plataforma", icon: Settings, roles: ["admin", "teacher", "family", "student"], description: "Confira a marca e altere o nome público com autorização do dono do projeto." },
  { id: "aparencia", label: "Personalizar fundo", icon: ImagePlus, roles: ["admin", "teacher", "family", "student"], description: "Publique a logo da escola no fundo do login com autorização global e ajuste a transparência." },
  { id: "implantacao", label: "Guia de implantação", icon: Rocket, roles: ["admin", "teacher", "family", "student"], description: "Passos para testar, validar e publicar com segurança." },
];
