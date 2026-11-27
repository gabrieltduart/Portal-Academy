# Registros reais da Sofia

A Sofia está disponível exclusivamente na aba **Sofia · assistente**, após autenticação com e-mail e senha. Não há acesso público nem entrada por contas demonstrativas. A conversa educativa geral funciona sem aluno ou boletim cadastrado. Consultas individuais de notas, tarefas, frequência e boletim exigem os vínculos e registros da escola no OnSpace Cloud.

## Login e recuperação de acesso

Para o primeiro acesso, use **Criar conta**, informe seu e-mail e senha e confirme o código de 4 dígitos recebido por e-mail. A escola não precisa vincular um aluno para permitir o login ou a conversa educativa geral; o vínculo libera os registros escolares e o acompanhamento personalizado.

O botão **Esqueci minha senha** abre `/recuperar-senha`, com confirmação por e-mail e formulário de nova senha. Sessões de recuperação não abrem o painel: depois de salvar a senha, entre novamente com suas credenciais. Consulte [Login real e recuperação de senha](./password-recovery.md) para configuração de URLs/e-mail e roteiro de testes.

## Acesso à conversa com Sofia

- A entrada mantém o formulário de e-mail e senha, o cadastro por OTP e o design escolar. Não há botão de conversa pública nem painéis de demonstração.
- `/sofia` é uma rota protegida: sem uma sessão autenticada, o navegador é redirecionado para `/login`. Sessões demonstrativas antigas no armazenamento local não autorizam acesso.
- Após entrar, escolha **Sofia · assistente** na navegação do painel. Chat, resumo automático e download de PDF aparecem somente nessa aba, inclusive no celular.
- Acompanhamento escolar, notas, tarefas e frequência usam registros da escola, sem montar o chat ou disparar análises da IA nessas abas.
- Sem aluno vinculado ou registros do período, a aba Sofia mostra o chat educativo e informa que não há boletim carregado. Atalhos oferecem rotina de estudos, apoio em casa e instruções para solicitar o vínculo. Não há dados fictícios ou acesso público.
- `source: general` aceita somente chat com pergunta e histórico; rejeita IDs e contexto acadêmico. A função valida o JWT com `auth.getUser` antes de chamar a IA ou oferecer respostas básicas. Nenhuma tabela acadêmica é consultada nessa modalidade.
- `source: real` exige IDs de aluno e período. A função valida a sessão e o vínculo via RLS antes de chamar a IA ou oferecer qualquer resposta básica. Não converte falhas de autorização em consultas reais.
- A análise automática do boletim não bloqueia o envio de perguntas. Durante a resposta do chat, o campo fica bloqueado para evitar envio duplicado; falhas exibem uma opção para tentar novamente.

## Disponibilidade da IA e modo básico

Os logs de 21/10/2026 mostraram respostas HTTP 402 do OnSpace AI. Esse status indica pagamento necessário; a situação de uso/créditos deve ser verificada pelo suporte em **contact@onspace.ai**. Uma alteração de código não libera esse bloqueio. O modelo continua sendo `google/gemini-3-flash-preview`, sem troca de provedor ou credenciais.

- Após validar a sessão e, para dados reais, o contexto autorizado, a função tenta consultar o OnSpace AI. Se houver bloqueio 402, limite 429, configuração ausente, falha do serviço ou timeout, responde com `responseMode: basic` e um aviso de disponibilidade.
- O modo básico usa regras determinísticas para consultar notas, próximos exames, tarefas pendentes, faltas, indicadores e sugestões gerais de estudo. Na conversa sem boletim, oferece somente orientações educativas gerais e instruções de acesso; não calcula nem informa dados do aluno. Não oferece interpretação livre, não inventa dados e não é IA generativa.
- Chat, resumo e PDF identificam a origem de cada resposta. Falhas de autenticação, vínculo ou validação não acionam o modo básico: continuam negando o acesso.
- O modelo e a conexão são compartilhados pelas duas modalidades, com timeout de 20 segundos e sem mudança de provedor. Cada nova consulta tenta usar a IA novamente. Quando o serviço estiver liberado, as novas respostas usarão `responseMode: ai`. Resumos básicos anteriores continuam identificados até atualizar o resumo.
- A disponibilidade do provedor é uma falha diferente de erros de rede entre o navegador e a função: erros de conexão continuam oferecendo a opção de reenviar.

## Cadastro pela escola

Use **Cloud > Data**, com acesso administrativo ao projeto. Usuários do aplicativo não podem criar vínculos ou alterar registros escolares.

1. O responsável cria a conta na tela de entrada usando e-mail, código OTP de 4 dígitos e senha com pelo menos 6 caracteres. O perfil é criado automaticamente em `user_profiles`.
2. Em `academy_students`, cadastre nome, série (`grade`), turma (`class_name`) e escola (`school_name`, opcional).
3. Em `academy_guardians`, vincule o `user_id` de `user_profiles` ao `student_id` de `academy_students`. Mais de um responsável pode acompanhar o mesmo aluno.
4. Em `academy_periods`, cadastre um período por aluno: `label`, `kind` (`month` ou `quarter`), datas inicial/final e os indicadores oficiais. Valores ausentes devem permanecer nulos, nunca zero por conveniência.
5. Em `academy_subject_results`, inclua as notas por período, professor e justificativa pedagógica (`teacher_note`). `previous_grade` só deve ser preenchido se existir referência histórica comprovada.
6. Em `academy_activities`, cadastre matéria, título, tipo, prazo, status, nota e comentário do professor. `submitted_at` é o instante da entrega com fuso horário. Sem esse campo não é possível comprovar pontualidade.
7. Em `academy_attendance`, registre data, presença/ausência, matéria opcional e observação. Registros podem representar aulas, não necessariamente dias inteiros.
8. Em `academy_engagement`, registre avaliações de participação em escala 0–100, com data, matéria e observação. Não preencha scores inferidos das notas.

A agenda exibida é filtrada pelo prazo dentro do período escolhido. Provas de outros períodos não aparecem nesse recorte. A presença geral usa o percentual oficial do período, não é recalculada a partir de registros possivelmente parciais. A pontualidade usa atividades vencidas até hoje, com pendências no denominador; se faltar data de qualquer entrega, o indicador fica indisponível. Datas de entrega e prazos são comparados no horário de Brasília.

## Proteção de dados

- Todas as tabelas acadêmicas usam RLS; responsáveis só leem alunos vinculados.
- Nenhuma política de escrita é concedida aos usuários do aplicativo. Vínculos devem ser administrados exclusivamente pela escola.
- A função `get_academy_journey` é `security invoker`, verifica `auth.uid()` e não pode ser executada pelo papel anônimo.
- No modo real, a Edge Function recebe apenas IDs de aluno/período, valida o JWT e relê os dados com o cliente do responsável. Notas enviadas pelo navegador não são aceitas.
- No modo geral, a Edge Function valida o JWT e não consulta alunos ou períodos. O prompt proíbe confirmar informações individuais e interpretar o histórico como registro oficial. Não há geração de boletim ou PDF sem dados autorizados.
- O modelo recebe o primeiro nome, os dados escolares e observações necessárias, nunca e-mail, documento ou contato do responsável. Não registre informações pessoais desnecessárias nos comentários pedagógicos.
- A conversa permanece na memória da aba Sofia e é reiniciada ao sair dessa aba ou trocar aluno/período. O cache é apagado ao sair da conta.
- Resumos automáticos têm cache de dez minutos para evitar chamadas duplicadas ao alternar abas. O botão de atualização permite refazer a análise.
- O PDF é baixado no dispositivo do usuário; não é publicado em Storage.

## Verificação antes de disponibilizar registros reais

Em uma janela sem sessão, acesse `/sofia` e confirme o redirecionamento ao login. Verifique que uma senha incorreta não abre o painel e que não existem botões de entrada demonstrativa. Confirme também que chamadas sem JWT válido, com chave anônima ou com `source: demonstration` não retornam respostas da Sofia, tanto para orientação geral quanto para dados reais. Após autenticar, confirme que o chat aparece somente na aba Sofia e que sair da conta volta a bloquear `/sofia`.

Sem aluno vinculado, envie ‘Olá Sofia’, ‘Como organizar uma rotina de estudos?’ e ‘Qual a nota do meu filho?’. Verifique que o chat responde, que não inventa notas e que erros do provedor deixam as respostas identificadas como básicas. A integração real com o provedor e a entrega de mensagens precisam ser verificadas no navegador; testes com respostas simuladas não comprovam disponibilidade da IA.

Os testes `supabase/functions/_shared/sofiaGeneral.test.ts` cobrem contratos de entrada, ausência de contexto, sucesso simulado da IA e fallback simulado por HTTP 402. Os testes existentes `sofiaBasic.test.ts` cobrem os registros acadêmicos. Execute em ambiente Deno com permissões de ambiente; estes testes não foram executados pelo editor.

Com duas contas de responsáveis, vincule cada uma a alunos diferentes e confirme que seletores, chamadas da API e RPC nunca retornam o aluno da outra conta. Remova o vínculo pelo painel administrativo e confirme que novas análises retornam acesso negado. Confira OTP, PDF, ausência de dados, comentários pedagógicos e leitura em dispositivos móveis. Confirme as políticas de consentimento e uso de dados escolares da instituição antes de enviar registros de menores ao serviço de IA.
