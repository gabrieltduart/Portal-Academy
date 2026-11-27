import { Wallet, CircleDollarSign, Clock3 } from "lucide-react";
import SchoolMetric from "@/components/features/SchoolMetric";
import { money } from "@/lib/schoolaiFormat";
import type { SchoolFinance } from "@/types/schoolai";
interface Props { records: SchoolFinance[] }
export default function SchoolFinanceSummary({ records }: Props) {
  const paid = records.filter(item => item.status === "pago").reduce((sum, item) => sum + Number(item.amount), 0);
  const pending = records.filter(item => item.status === "pendente").reduce((sum, item) => sum + Number(item.amount), 0);
  return <div className="space-y-4"><div className="grid gap-4 sm:grid-cols-3"><SchoolMetric label="Recebimentos registrados" value={money(paid)} detail="Baixas manuais, não transações bancárias" icon={CircleDollarSign} featured /><SchoolMetric label="A receber" value={money(pending)} detail="Lançamentos marcados como pendentes" icon={Clock3} /><SchoolMetric label="Total previsto" value={money(paid + pending)} detail="Soma dos registros disponíveis" icon={Wallet} /></div><p className="school-warning rounded-xl p-4 text-base leading-relaxed">Este módulo é um livro de receitas básico. Não emite boletos, não processa pagamentos e não confirma transferências. Marque “Recebido” somente após conferir o pagamento fora do portal.</p></div>;
}
