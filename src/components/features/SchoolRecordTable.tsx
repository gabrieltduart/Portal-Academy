import { Pencil } from "lucide-react";
import { RECORD_HEADERS, schoolRows } from "@/lib/schoolaiRows";
import SchoolEmptyState from "@/components/features/SchoolEmptyState";
import type { RecordKind, SchoolView, SchoolEditorState } from "@/types/schoolai";
interface Props { kind: RecordKind; view: SchoolView; search: string; onEdit: (editor: SchoolEditorState) => void }
export default function SchoolRecordTable({ kind, view, search, onEdit }: Props) {
  const rows = schoolRows(kind, view.data).filter(row => row.cells.join(" ").toLocaleLowerCase("pt-BR").includes(search.toLocaleLowerCase("pt-BR")));
  const editable = kind !== "members" && (view.role === "admin" || view.role === "teacher" && ["grades", "attendance"].includes(kind));
  if (!rows.length) return <SchoolEmptyState title={search ? "Nenhum resultado encontrado" : undefined} description={search ? "Tente outro nome, turma, disciplina ou período." : undefined} />;
  return <section aria-label="Registros disponíveis" className="overflow-hidden rounded-2xl border border-border bg-card"><div className="overflow-x-auto" tabIndex={0} aria-label="Tabela de registros, deslize para ver todas as colunas"><table className="school-table"><thead><tr>{RECORD_HEADERS[kind].map(label => <th scope="col" key={label}>{label}</th>)}{editable && <th scope="col"><span className="sr-only">Ações</span></th>}</tr></thead><tbody>{rows.map(row => <tr key={row.record.id}>{row.cells.map((cell, index) => <td key={index} className={index === 0 ? "font-medium" : index === row.cells.length - 1 && ["grades", "finance"].includes(kind) ? "whitespace-nowrap font-semibold text-primary" : "text-muted-foreground"}>{cell}</td>)}{editable && <td><button className="school-button-secondary min-h-11 whitespace-nowrap px-3 py-2 text-sm" type="button" onClick={() => onEdit({ kind, record: row.record })} aria-label={`Editar registro de ${row.cells[0]}`}><Pencil size={16} />Editar</button></td>}</tr>)}</tbody></table></div><p className="border-t border-border px-5 py-3 text-xs text-muted-foreground">{rows.length} registro{rows.length !== 1 ? "s" : ""} · {view.demo ? "dados fictícios" : "somente dados autorizados"}</p></section>;
}
