# Cadastro acadêmico pessoal

Depois de entrar com e-mail e senha, abra **Cadastrar registros**.

1. Cadastre nome do aluno, série, turma, escola e primeiro mês ou trimestre. Informe as datas e a referência de notas recebida da escola. O aluno fica vinculado automaticamente apenas à conta que o cadastrou.
2. Selecione **Nota por matéria** para copiar a nota do boletim, em escala de 0 a 10. Há uma nota por matéria por período; nenhuma nota existente é substituída.
3. Em **Tarefa ou prova**, informe matéria, título, tipo, prazo e situação atual. Pendentes não têm nota ou entrega; avaliadas precisam de nota. A data de entrega é opcional quando desconhecida.
4. Em **Presença em sala**, registre uma entrada por matéria e data, tanto presenças quanto ausências. As datas precisam pertencer ao período e não podem ser futuras.
5. **Participação em sala** aceita uma avaliação numérica de 0 a 100 que a escola tenha informado; não deve ser estimada a partir das notas.
6. As abas de acompanhamento, notas, tarefas e frequência são atualizadas após salvar. Também verificam novos registros a cada 60 segundos enquanto abertas. O detalhamento de frequência inclui presença por matéria e lista de aulas.
7. Para continuar em outro período, selecione **Novo período**. Períodos pessoais não podem sobrepor datas.

## Origem e cálculos

O cadastro é persistido no backend, não no navegador. Não há dados escolares demonstrativos pré-preenchidos. Registros pessoais são identificados por `academy_students.record_origin = 'guardian'`; registros anteriores continuam com origem escolar. A interface, o contexto da Sofia e o PDF identificam a origem pessoal e não apresentam esses dados como boletim oficial ou verificação da escola.

Para alunos pessoais, a média exibida é a média aritmética simples das notas cadastradas no período, sem pesos. A presença é o percentual de presenças entre as aulas efetivamente cadastradas, não a frequência escolar completa. Sem notas ou aulas, os indicadores continuam nulos. Notas de atividades não são automaticamente convertidas em médias de matérias.

## Segurança

`academy_record_owners` mantém a propriedade pessoal e tem RLS habilitado. Usuários autenticados podem ler somente a própria associação, sem permissões diretas de escrita. Todas as demais tabelas mantêm as políticas de leitura do vínculo do responsável.

`register_academy_student(jsonb)` cria aluno pessoal, propriedade, vínculo e primeiro período em uma única transação, após verificar a sessão e o perfil. Não pesquisa nem vincula alunos de outras contas.

`add_academy_record(uuid, uuid, text, jsonb)` permite apenas inserir registros em alunos pessoais pertencentes ao usuário. Valida propriedade, período, datas, escala e opções no servidor e serializa inserções por aluno para rejeitar duplicatas. Não oferece edição ou exclusão e não concede permissão de escrita sobre registros oficiais.

`get_academy_journey(uuid, uuid)` continua com `security invoker`, RLS e verificação explícita do vínculo. A origem vem do aluno e os cálculos são consultas, sem modificar médias ou percentuais oficiais. As RPCs de cadastro não são executáveis pelo papel anônimo.

Foram verificados no banco: RLS da propriedade pessoal, ausência de escrita direta para autenticados, proibição de execução anônima, consulta não autorizada retornando nulo e bloqueio das funções sem usuário autenticado. Testes de criação em navegador requerem uma sessão de responsável e dados fornecidos pelo usuário; não foram criados registros de exemplo.
