import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { CircleAlert, ArrowRight, Building2 } from "lucide-react";
import { createSchool } from "@/lib/schoolaiApi";
import { schoolCreateSchema } from "@/lib/schoolaiSchemas";
interface Props { onCreated: (id: string) => void }
export default function SchoolCreateForm({ onCreated }: Props) {
  const client = useQueryClient();
  const [error, setError] = useState("");
  const form = useForm<{ name: string }>({ resolver: zodResolver(schoolCreateSchema), defaultValues: { name: "" } });
  const mutation = useMutation({ mutationFn: (values: { name: string }) => createSchool(values.name), onSuccess: id => { toast.success("Escola criada. Você administra somente este novo espaço."); void client.invalidateQueries({ queryKey: ["schoolai"] }); onCreated(id); }, onError: (failure: Error) => { setError(failure.message); toast.error(failure.message); } });
  return <form noValidate onSubmit={form.handleSubmit(values => { setError(""); mutation.mutate(values); })} className="school-card max-w-xl space-y-4"><Building2 className="text-primary" size={28} /><h2 className="font-heading text-xl font-semibold">Crie o espaço da sua escola</h2><p className="text-base leading-relaxed text-muted-foreground">Você será administrador apenas da escola que criar. Para acessar uma escola existente, peça o vínculo à direção.</p><div className="space-y-2"><label htmlFor="new-school-name" className="block text-sm font-semibold">Nome da escola</label><input id="new-school-name" className="school-field" maxLength={120} {...form.register("name")} disabled={mutation.isPending} aria-invalid={!!form.formState.errors.name} />{form.formState.errors.name && <p className="flex gap-2 text-sm text-destructive" role="alert"><CircleAlert size={16} />{form.formState.errors.name.message}</p>}</div>{error && <p role="alert" className="flex gap-2 text-base text-destructive"><CircleAlert className="shrink-0" size={20} />{error}</p>}<button className="school-button" type="submit" disabled={mutation.isPending}>{mutation.isPending ? "Criando escola…" : "Criar minha escola"}<ArrowRight size={18} /></button></form>;
}
