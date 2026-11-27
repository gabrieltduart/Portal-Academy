# Portal Academy — implementação, validação e publicação

A marca da plataforma é Portal Academy. Os identificadores técnicos `schoolai` e os nomes de arquivos existentes são preservados para manter a compatibilidade das rotas, integrações e registros.

## O que foi entregue
Base SaaS escolar com React, TypeScript, Vite e Tailwind v3; landing page, autenticação por e-mail com OTP + senha, recuperação de senha, perfis autorizados por escola, registros persistentes e demonstração interativa independente. Não é uma certificação de prontidão comercial.

## 1. Rotas para testar
- `/`: apresentação comercial da plataforma.
- `/login`: escolha do perfil desejado, acesso e criação de conta.
- `/recuperar-senha`: recuperação existente por e-mail.
- `/painel` e `/painel/:section`: área real autenticada.
- `/demonstracao` e `/demonstracao/:section`: demonstração pública com informações fictícias em memória, sem acesso ao banco escolar.
- Seções: `inicio`, `alunos`, `equipe`, `turmas`, `notas`, `frequencia`, `tarefas`, `avisos`, `financeiro`, `implantacao`.
- `/acompanhamento`, `/sofia`, `/saude`, `/psicologo` e as demais rotas anteriores preservam o Portal Academy. Não ocorre migração automática de seus registros.

## 2. Organização do código
- `src/pages/SchoolLandingPage.tsx`: página comercial.
- `src/pages/SchoolDashboard.tsx`: composição da área interna por perfil.
- `src/components/layout/School*`: identidade, navegação e cabeçalho.
- `src/components/features/School*`: indicadores, tabelas, tarefas, comunicados, chat e guia.
- `src/components/forms/School*`: criação da escola, vínculos, lançamentos e respostas.
- `src/hooks/useSchoolWorkspace.ts`: React Query, seleção escolar, operações e demonstração.
- `src/lib/schoolaiApi.ts`: cliente das tabelas e RPCs, com verificação de erros.
- `src/lib/schoolaiSchemas.ts`: validação zod dos campos dinâmicos.
- `src/lib/schoolaiAssistant.ts`: serviço assíncrono simulado de secretaria virtual, baseado em dados autorizados.
- `src/constants/schoolaiDemo.ts`: exemplos fictícios sem persistência.
- `src/styles/schoolai.css`: tokens HSL, componentes e acessibilidade visual.
- `supabase/migrations/2026110901_*` a `2026110903_*`: exportação idempotente do novo esquema, permissões e RPCs, já configurados neste Cloud.

## 3. Primeira implantação real
1. Crie sua conta e confirme o código de 4 dígitos enviado ao e-mail; escolha senha com pelo menos 6 caracteres.
2. No painel, use “Configurar minha escola”. A escola nova será administrada pela conta criadora; o limite inicial é três escolas por criador.
3. Peça que professor e responsável criem e verifiquem suas próprias contas.
4. Na aba Equipe e famílias, vincule esses e-mails com os perfis adequados. Não são enviados convites automaticamente.
5. Crie uma turma e atribua uma conta de professor. O modelo inicial possui um professor responsável e uma disciplina de referência por turma.
6. Cadastre um aluno na turma e vincule a conta do aluno/responsável. Para irmãos, vincule a mesma conta aos respectivos alunos.
7. Com a conta do professor, lance notas, frequência, atividades e provas na turma atribuída.
8. Com a conta da família, consulte boletim, frequência e avisos; entregue uma resposta textual a uma tarefa ou projeto. Provas são apenas agendadas, não aplicadas online.
9. A administração registra receitas previstas e confirma baixas manuais no financeiro.

## 4. Segurança e isolamento
- A escolha de perfil no login não altera a autorização. `schoolai_memberships` é a fonte confiável e não permite escrita direta pelo navegador.
- Contas não ganham acesso à escola de terceiros ao criar uma escola própria.
- RLS em todas as dez tabelas. Famílias só consultam alunos vinculados; professores só trabalham com turmas atribuídas; financeiro e vínculos são administrativos.
- Chaves estrangeiras compostas impedem associar notas, frequência ou respostas a alunos/tarefas de outra escola ou turma.
- Triggers validam os vínculos professor/família e impedem transferência de registros entre escolas.
- Operações de exclusão estão negadas; para gerenciar dados use o painel Cloud com autorização adequada. Não foi implementado autosserviço de exclusão ou exportação de titulares.
- A demonstração não altera permissões, não envia informações a serviços externos e descarta seus dados ao recarregar/sair.
- O chat é local e programado. Não consulta saúde, prontuários, apoio psicológico ou mensagens anteriores. Não use informações sensíveis nas perguntas.
- Nenhuma credencial de provedor é necessária para este chat simulado. A integração generativa real da Sofia anterior é mantida na área antiga.

## 5. Roteiro de validação
1. Demonstração: altere uma nota como professor; mude para família e confirme o resultado; responda uma tarefa e confira a entrega como professor.
2. Demonstração: crie comunicado, lançamento financeiro, turma e aluno; reinicie os exemplos e confirme o descarte.
3. Real: crie dados autorizados, recarregue a página e confirme a persistência.
4. Use duas contas de família e duas escolas: tente outros identificadores e URLs; nenhum acesso a dados de terceiros deve ocorrer.
5. Tente `perfil=admin` com conta de professor/família: a autorização deve continuar inalterada.
6. Teste notas fora de 0–10, datas inválidas, duplicatas e vínculos inexistentes. O sistema deve mostrar erros, sem salvar.
7. Teste login, cadastro, código expirado, recuperação, cancelamento e logout; confirme ausência de acesso após sair.
8. Teste navegação por teclado, diálogo com Escape, foco visível, abas em celular e tabelas com rolagem horizontal.
9. Chat: pergunte próxima prova, média para aprovação, tarefas, frequência e trancamento; confirme identificação de simulação e ausência de operações administrativas automáticas.

## 6. Testes e ferramentas
- `src/lib/schoolai.test.ts` e `src/lib/schoolaiRecordValidation.test.ts`: verificações nativas de TypeScript, sem dependências adicionais. Exportam `runSchoolaiChecks()` e `runSchoolaiRecordChecks()` para testar isolamento demonstrativo, vínculos, duplicatas, validação e respostas simuladas.
- `supabase/tests/schoolai_security.sql`: verificações SQL sem inserir ou modificar registros.
- Verificações SQL executadas neste Cloud: RLS em todas as tabelas, ausência de escrita direta em vínculos, bloqueio anônimo, funções sem identidade negadas e oito triggers de escopo.
- Não há terminal nem navegador automatizado neste ambiente; build, testes unitários e testes autenticados de ponta a ponta NÃO foram executados.
- Ao exportar o código, instale as dependências existentes e execute `npx tsc --noEmit -p tsconfig.app.json` e `npx vite build` em ambiente apropriado. Não é necessário instalar um framework de testes.
- No console do navegador durante desenvolvimento com Vite, execute `await import('/src/lib/schoolai.test.ts').then(m => m.runSchoolaiChecks())` e `await import('/src/lib/schoolaiRecordValidation.test.ts').then(m => m.runSchoolaiRecordChecks())`. Estes módulos só executam quando chamados e não são carregados pela aplicação.
- Preserve `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` geradas pelo projeto. Nunca exponha uma chave de serviço no cliente.

## 7. Publicação e limites comerciais
Antes de comercializar, valide recuperação de conta em domínio próprio, erros de rede, desempenho, acessibilidade, isolamento entre escolas e política de privacidade/LGPD. Defina contrato, finalidade de tratamento, base legal, retenção, direitos dos titulares, plano de incidentes, backups e restauração testada. A escola deve autorizar o uso de dados de menores.

Use Publicar no OnSpace após a validação; configure domínio próprio e URLs de redirecionamento de autenticação. Não foi adicionado Stripe, cobrança de assinatura, envio de WhatsApp/e-mail, emissão fiscal, contabilidade ou gateway bancário. O financeiro registra receitas e baixas manuais, sem movimentar dinheiro. Não há planos pagos fictícios anunciados como ativos.

A média padrão de referência é 7/10 e não determina automaticamente aprovação. A frequência usa somente registros presentes/ausentes e uma aula por aluno por data; não representa automaticamente o ano completo. A versão inicial não possui múltiplos professores por turma, auditoria completa de lançamentos, convites por e-mail ou MFA. Atualizações de dados usam consultas periódicas de 20 segundos, não Realtime.
