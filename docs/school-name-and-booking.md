# Nome da escola e agendamentos

## Alterar o nome

- Entre com uma conta realmente vinculada como administrador à escola. A seleção de perfil no login não concede esse acesso.
- Use **Alterar nome** no cabeçalho ou a aba **Nome da escola**, em `/painel/escola`.
- Se houver mais de uma escola, escolha a escola ativa antes de editar. A prévia não modifica os dados; **Salvar nome da escola** atualiza o nome e preserva os vínculos, registros e permissões.
- A marca global da plataforma continua independente. Sua edição e histórico permanecem na aba Nome da plataforma.
- `rename_schoolai_school` verifica a autorização administrativa daquela escola, valida de 2 a 120 caracteres e compara o nome anterior sob bloqueio de linha. Uma edição concorrente exige descartar a edição local e carregar o nome atual. Não foram concedidas permissões diretas de escrita na tabela.
- `/demonstracao/escola` permite testar com nomes fictícios. A alteração fica em memória, é compartilhada pelas telas dessa demonstração e é descartada ao reiniciar a demonstração ou recarregar.

## Solicitar atendimento

1. Abra `/painel/pedagogia` ou `/pedagogia` na área de acompanhamento.
2. Escolha **Agendar com psicóloga** ou **Agendar com pedagogia**. O diálogo abre diretamente no canal escolhido.
3. Psicologia mostra canais aprovados com perfil psychologist; pedagogia mostra coordenação e professores. A secretaria continua no canal geral da escola, sem ser apresentada como profissional de pedagogia.
4. Selecione o contato, escolha um horário publicado, informe um assunto administrativo e confirme as condições.
5. Ao receber sucesso do RPC, o portal mostra o comprovante da solicitação com contato, horário e modalidade. O pedido ainda depende de confirmação; o estado atualizado aparece em Minhas solicitações e na agenda privada.
6. A pessoa vinculada ao canal confirma ou recusa na área da equipe, `/equipe/comunicacao`. As atualizações usam polling, não Realtime.

## Preparar canais reais

Na verificação desta implementação, não havia psicólogos nem canais pedagógicos ativos e verificados. Nenhum profissional fictício ou horário real foi cadastrado automaticamente.

- A pessoa deve criar e verificar sua conta no portal.
- O operador autorizado da escola cadastra `academy_support_contacts` no Cloud com o user_id dessa conta, nome, escola e perfil psychologist, coordinator ou teacher. Psicólogos exigem CRP conferido externamente. Ative verified e active somente após a verificação.
- A pessoa vinculada ao canal publica seus próprios horários na área da equipe.
- A família atualiza o catálogo e solicita um horário. A interface mostra instruções quando faltam canais ou horários.
- Renomear uma escola não atualiza o texto school_name do diretório profissional nem cria vínculos adicionais. O catálogo mantém o escopo existente e não presume associação automática à escola ou ao aluno selecionado.

## Privacidade e validação

As autorizações de apoio existentes continuam intactas: pedidos privados por conta, mensagens individuais, confirmação somente pela equipe do canal e horários reservados pelo RPC. Saúde e conversas profissionais não são enviadas à Sofia.

As verificações SQL não destrutivas de RLS, grants e rejeição de renomeação anônima foram executadas. A suíte TypeScript opcional `runSchoolNameAndSchedulingChecks` verifica validação e separação de canais sem APIs; não foi executada automaticamente nesta sessão.

Antes de usar em produção, valide no navegador:

- Administrador renomeia a escola e vê o novo nome após recarregar; outra escola e a marca global não mudam.
- Professor, responsável e administrador de outra escola não conseguem renomear a escola sem vínculo administrativo.
- Dois administradores editando o mesmo nome recebem aviso de conflito, sem sobrescrever silenciosamente.
- Em demonstração, renomeie a escola e teste ambos os agendamentos, confirmação e cancelamento; nada deve ser enviado ao Cloud.
- Em contas reais distintas, publique um horário, solicite, confirme e confira que terceiros não leem o pedido.
- Sem profissionais/horários, a tela mostra indisponibilidade e instruções, sem confirmar uma reserva inexistente.
- Verifique navegação por teclado, Escape no diálogo, foco de retorno, celular e mensagens de erro de rede.
