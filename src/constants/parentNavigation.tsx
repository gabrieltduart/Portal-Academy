import { LayoutDashboard, Bot, BookOpen, ClipboardList, CalendarCheck, HeartHandshake, School, HeartPulse, Mail, MessagesSquare, ShieldCheck } from "lucide-react";
import type { ParentSection } from "@/types/navigation";

export const PARENT_SECTIONS: ParentSection[] = [
  { id: "dashboard", path: "/acompanhamento", label: "Acompanhamento escolar", group: "Vida acadêmica", area: "academic", icon: <LayoutDashboard size={20} />, description: "Visão geral do período. Consulte notas, tarefas e frequência em suas abas exclusivas." },
  { id: "subjects", path: "/notas", label: "Notas por matéria", group: "Vida acadêmica", area: "academic", icon: <BookOpen size={20} />, description: "Notas, evolução e comentários por disciplina, incluindo Tecnologia e Robótica quando houver registros." },
  { id: "tasks", path: "/tarefas", label: "Tarefas e provas", group: "Vida acadêmica", area: "academic", icon: <ClipboardList size={20} />, description: "Atividades, prazos, entregas e avaliações do período selecionado." },
  { id: "attendance", path: "/frequencia", label: "Frequência e sala", group: "Vida acadêmica", area: "academic", icon: <CalendarCheck size={20} />, description: "Presenças, ausências e participação, com a cobertura dos registros disponíveis." },
  { id: "sofia", path: "/sofia", label: "Sofia · assistente", group: "Vida acadêmica", area: "academic", icon: <Bot size={20} />, description: "Converse sobre os estudos e gere o relatório. A Sofia só analisa dados acadêmicos autorizados; não acessa a ficha de saúde." },
  { id: "pedagogy", path: "/pedagogia", label: "Pedagogia e apoio", group: "Apoio e comunicação", area: "support", icon: <HeartHandshake size={20} />, description: "Orientação de estudos, suporte socioemocional e seus próximos atendimentos. Mensagens profissionais e Sofia permanecem separadas." },
  { id: "health", path: "/saude", label: "Saúde e suporte escolar", group: "Apoio e comunicação", area: "health", icon: <HeartPulse size={20} />, description: "Ficha confidencial do aluno vinculado. O compartilhamento com profissionais exige autorização específica." },
  { id: "psychology", path: "/psicologo", label: "Atendimento psicológico", group: "Apoio e comunicação", area: "support", icon: <HeartHandshake size={20} />, description: "Solicite horários e converse em particular com profissionais ativos e verificados pela escola." },
  { id: "school-contact", path: "/escola", label: "Contato com a escola", group: "Apoio e comunicação", area: "support", icon: <School size={20} />, description: "Reuniões e comunicação com professores e coordenação, sem misturar o acompanhamento acadêmico ou a ficha de saúde." },
  { id: "semester-notices", path: "/avisos-semestrais", label: "Avisos semestrais", group: "Apoio e comunicação", area: "notices", icon: <Mail size={20} />, description: "Consulte a situação dos serviços de envio dos resultados por e-mail e WhatsApp. Uma prévia não comprova entrega." },
  { id: "support-inbox", path: "/equipe/comunicacao", label: "Equipe · comunicação", group: "Equipe autorizada", area: "staff", access: "support", icon: <MessagesSquare size={20} />, description: "Agenda, pedidos e conversas do canal da equipe. Esta área não permite consultar informações de saúde." },
  { id: "staff-health", path: "/equipe/saude", label: "Equipe · fichas de saúde", group: "Equipe autorizada", area: "staff", access: "health", icon: <ShieldCheck size={20} />, description: "Consulta confidencial separada, exclusiva para profissionais autorizados por aluno e pelo responsável." },
];

export const PARENT_NAV_ITEMS = PARENT_SECTIONS.filter(section => !section.access);
