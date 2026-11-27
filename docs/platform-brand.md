# Nome da plataforma

O nome inicial permanece Portal Academy. Um único registro público em `portal_brand_settings` (`id = main`, campo `name`) fornece o nome para apresentação, login, painéis, título da aba, metadados atualizados no navegador e novos relatórios em PDF.

## Alterar imediatamente pelo dono do projeto

1. Abra Cloud → Dados → `portal_brand_settings`.
2. Edite `name` na linha `main` e salve (2 a 60 caracteres, sem quebras de linha).
3. O navegador consulta novamente o nome em até 30 segundos. Recarregar o site também busca o valor atual.

## Alterar pelo painel

1. Entre na conta que será autorizada e abra `/painel/marca` (Nome da plataforma). Não é necessário criar uma escola.
2. Copie o identificador da própria conta mostrado na aba.
3. Como dono do projeto, abra Cloud → Dados → `portal_brand_managers`, adicione uma linha com esse `user_id` e `active = true`.
4. Volte à aba de marca e aguarde até 30 segundos ou recarregue. Digite o novo nome, confira a prévia e selecione Salvar nome.
5. Para revogar, use o Cloud para desativar `active`.

Não autorizamos automaticamente o primeiro visitante, quem escolhe Administrador no login, nem os administradores de escolas. As autorizações globais são concedidas exclusivamente pelo operador do Cloud. Não há permissão de escrita direta das tabelas para clientes. O RPC valida novamente a autorização e o nome em cada salvamento.

## Histórico privado de alterações

A aba `/painel/marca` mostra o histórico apenas para contas com autorização global ativa em `portal_brand_managers`. Cada mudança real do nome gera automaticamente uma linha em `portal_brand_history` com nome anterior, nome novo, autor e data/hora. A lista mostra as mudanças mais recentes primeiro, usa horários de Brasília e permite carregar mais registros em páginas de 20.

- O trigger de banco `portal_brand_name_history` captura alterações tanto pelo painel quanto pelo Cloud, na mesma transação do salvamento. Se o registro de auditoria falhar, a mudança também não é confirmada.
- O autor é obtido no servidor a partir da conta autenticada e seu nome de exibição é preservado como fotografia do momento. Não são enviados e-mails ou dados escolares ao histórico.
- Quando o Cloud não fornece identidade de conta da aplicação, o registro informa **Operador do Cloud (identidade não fornecida)**. Não é possível atribuir essa operação a uma pessoa específica sem um identificador fornecido pelo Cloud. Se a conta for excluída pelo operador, seu identificador fica nulo e o nome de exibição registrado é preservado.
- O histórico começa na ativação da migração `2026110905_platform_brand_history.sql`. Não são inventadas ou reconstruídas mudanças anteriores. Salvar o mesmo nome não gera uma alteração; prévias de demonstração também não geram registros.
- A tabela tem RLS e apenas uma política de leitura para gestores globais ativos. Clientes não podem inserir, editar ou excluir registros de auditoria. O RPC de consulta valida novamente a autorização em cada página e limita consultas a 50 registros.
- O histórico não é incluído em Sofia, relatórios acadêmicos, metadados públicos ou demonstrações. O cache é vinculado à conta, não persiste no navegador e é descartado ao sair da área ou perder autorização. Em caso de falha na consulta, registros anteriores não são exibidos.

### Filtrar pelo nome do autor

Na área de histórico, digite o nome ou parte dele em **Buscar pelo nome do autor** e selecione **Buscar**. A busca é por trecho literal, sem diferenciar maiúsculas de minúsculas; acentos são preservados. Ela considera o nome de exibição registrado no momento da mudança, não o nome atual da conta. Para operações não identificadas no Cloud, busque por `Operador do Cloud`.

- **Limpar filtro** retorna à primeira página de todos os autores. Trocar o filtro também reinicia a paginação, sem misturar resultados anteriores.
- O servidor filtra antes de ordenar e limitar a página. **Carregar mais** envia o mesmo filtro e o último identificador recebido, em páginas de 20, da mais recente à mais antiga. O número exibido é a quantidade já carregada, não o total de resultados.
- O filtro aceita até 160 caracteres, normaliza espaços e rejeita caracteres de controle. `%` e `_` são pesquisados literalmente, não são curingas. Nenhum SQL dinâmico é construído com a busca.
- A migração `2026110906_platform_brand_author_filter.sql` adiciona o RPC `get_portal_brand_history(bigint, integer, text)` com `p_author_name`. Cada busca e cada página verificam novamente a autorização global. O RPC antigo sem filtro continua protegido e compatível. RLS, registros de auditoria e concessões de gestores não são alterados.
- O cache é separado por conta e filtro; requisições obsoletas são canceladas. As pesquisas ficam apenas na sessão da aba e não são armazenadas em URL, armazenamento local, Sofia ou metadados públicos.

### Validar o histórico

1. Em um ambiente de teste, autorize uma conta gestora e altere o nome pelo painel. Confira autor, horário, nome anterior e novo no histórico.
2. Recarregue a aba: o registro deve permanecer. Salve o mesmo nome: não deve existir duplicata.
3. Faça uma alteração pelo Cloud: verifique o registro e a identificação disponível, sem supor um autor pessoal.
4. Com uma conta comum, professor, responsável ou administrador escolar sem autorização global, o histórico não deve aparecer; consultas diretas devem ser bloqueadas.
5. Revogue a autorização pelo Cloud. Após a nova verificação (até 30 segundos) ou atualização da aba, o histórico deve desaparecer. O banco bloqueia novas leituras imediatamente.
6. `/demonstracao/marca` não consulta nem escreve o histórico real. Use somente nomes de teste em validações.
7. Execute `supabase/tests/platform_brand_history.sql` e `supabase/tests/platform_brand_author_filter.sql` sem identidade de requisição para conferir trigger, RLS, permissões e filtragem com dados sintéticos, sem modificar dados reais. As verificações TypeScript sem dependências extras são exportadas por `runPlatformBrandHistoryChecks()` em `src/lib/platformBrandHistory.test.ts`.
8. Com uma conta gestora, busque por nome completo, trecho do nome e variação de maiúsculas. Confirme o filtro ativo, os estados de carregamento e a mensagem quando não há resultados. Busque `Operador do Cloud` para as operações sem identidade.
9. Com mais de 20 alterações correspondentes disponíveis em ambiente de teste, selecione Carregar mais. Todas as páginas devem manter o filtro, sem duplicação de identificadores. Troque o autor e depois limpe o filtro: cada ação retorna à primeira página. Não é necessário criar alterações reais apenas para validar paginação.
10. Revogue a autorização durante uma busca e confirme que novas consultas e páginas são bloqueadas; o histórico deixa de ser exibido após a verificação de permissão. Repita a tentativa direta ao RPC filtrado com uma conta sem autorização global.

## Demonstração e limites

`/demonstracao/marca` permite testar uma prévia somente na aba. Não altera o banco nem o nome público. Alterar o nome real não muda domínio, contas, registros acadêmicos ou a persona Sofia. Mensagens antigas e PDFs já baixados continuam com o nome usado no momento da criação. Plataformas sociais podem manter em cache os metadados estáticos de `index.html`; para prévias sociais sem JavaScript, ajuste esse arquivo no editor ao mudar a marca.

## Verificações manuais

- Visitante anônimo vê a marca, mas não consegue gravar pelo RPC.
- Usuário comum ou administrador escolar não consegue autorizar a si mesmo nem alterar a marca.
- Conta aprovada salva e outra janela vê a mudança após atualização.
- Nome vazio, com apenas um caractere, com controles ou acima de 60 caracteres é rejeitado.
- Prévia não afeta outros visitantes, nem a demonstração grava dados reais.
- Revogar a autorização bloqueia novos salvamentos mesmo que a página ainda mostre o botão habilitado.
