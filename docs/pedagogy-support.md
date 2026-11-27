# Núcleo de Pedagogia e Apoio Psicológico

## Acesso

- Painéis escolares: `/painel/pedagogia`, para contas autenticadas. Não é necessário criar uma escola para consultar os canais disponíveis à conta.
- Acompanhamento dos responsáveis: `/pedagogia`. As abas Psicólogo, Contato com a escola e Saúde continuam independentes.
- Demonstração pública: `/demonstracao/pedagogia`. A demonstração autenticada também funciona em `/pedagogia?presentation=on`.

## Fluxos reais

1. **Agendar com psicóloga** e **Agendar com pedagogia** abrem um diálogo acessível diretamente no canal escolhido. No núcleo, pedagogia lista somente coordenação e professores; o canal geral da escola continua disponível separadamente.
2. O catálogo, horários, pedidos e mensagens reutilizam as tabelas e RPCs de apoio existentes. Somente canais ativos e verificados podem receber novos pedidos. Psicólogos precisam de CRP conferido pela escola.
3. Selecione o profissional, um horário publicado, informe apenas um assunto administrativo e confirme as condições. Após sucesso do RPC, um comprovante mostra contato, horário e modalidade. O pedido fica aguardando confirmação. A pessoa autorizada confirma ou recusa na área da equipe; um administrador de escola não ganha acesso ao atendimento por selecionar um perfil.
4. **Canal direto com a orientação** abre o modo de mensagens. É possível alternar para Psicologia, mantendo conversas independentes por destinatário.
5. **Orientação de estudos** abre a Sofia autenticada com escopo `general`, sem contexto de aluno. Reutiliza `sofia-assistant` e o modelo existente do OnSpace AI. Perguntas rápidas ajudam a planejar revisões, memorização e rotina.
6. **Seus próximos atendimentos** mostra até cinco pedidos futuros, em ordem cronológica, da própria conta: solicitado ou confirmado. Cancelados, recusados, realizados e horários passados não aparecem. A agenda é consultada a cada 30 segundos e após ações nos canais. Abra o canal para histórico e cancelamento.

## Privacidade

Não foram criadas novas tabelas nem ampliadas permissões. Os agendamentos são filtrados por `user_id` e permanecem protegidos por RLS; mensagens e horários seguem as autorizações dos RPCs existentes. A agenda usa os canais da conta e não presume que o catálogo corresponda à escola selecionada no painel.

Nenhuma informação de saúde, conversa profissional ou agendamento é passada à Sofia. O usuário deve enviar apenas informações de estudo ao chat. O chat não realiza atendimento clínico, diagnóstico ou terapia; conversas administrativas não são prontuários. Em caso de erro, dados anteriores da agenda não são mostrados como atuais.

## Demonstração

Usa somente `PresentationProvider`, personagens fictícios e estado em memória. Os componentes de apoio e de IA reais não são montados nesse modo. Pedidos não são enviados, não há API de IA e não são consumidas permissões profissionais.

- Simule um pedido no modal e abra **Simular resposta da equipe neste canal** para confirmar, recusar ou responder como um personagem.
- Feche o modal para conferir a agenda atualizada. Pedidos não são pré-criados automaticamente.
- A orientação demonstrativa gera uma rotina por regras locais a partir de matéria fictícia e tempo disponível; os blocos totalizam a duração escolhida.
- No painel público de demonstração, sair do núcleo ou recarregar reinicia seu estado local. Na apresentação autenticada, o estado segue a sessão do contexto de apresentação existente.

## Configuração dos canais

Se não houver profissionais ou horários ativos, a interface apresenta **Como disponibilizar atendimentos**, com o cadastro verificado no Cloud e o acesso à área da equipe para publicação da agenda. Não foram criados profissionais nem reservas reais automaticamente. Veja também `docs/school-name-and-booking.md`.

## Verificação manual

1. Em `/demonstracao/pedagogia`, teste agendamento, mensagem, resposta da equipe, confirmação, cancelamento e rotina de estudos. Confira que nada foi enviado a profissionais reais.
2. Teste em celular, teclado e desktop. O modal bloqueia o fundo, recebe foco, fecha com Escape ou Fechar e devolve o foco ao botão de origem.
3. Com conta real, confira catálogo vazio sem profissionais inventados; sem agenda publicada, nenhum horário pode ser reservado.
4. Com canal e horário autorizados, solicite um atendimento, confira o status aguardando e confirme usando a conta profissional na área da equipe.
5. Com duas contas, os pedidos de uma não devem aparecer na outra. Selecionar o perfil Administrador não concede acesso clínico ou à caixa da equipe.
6. Verifique a Sofia com uma pergunta educacional. O corpo da requisição contém escopo geral, pergunta e histórico do próprio chat, nunca os dados dos canais de apoio.
7. Desconecte a rede e confira estados de erro e nova tentativa. Em falha de serviço, a Sofia mantém a pergunta para reenviar e pode identificar uma resposta básica sem IA.

Verificações TypeScript sem pacotes adicionais são exportadas em `src/lib/pedagogy.test.ts`. Os cenários de interface e de entrega real dependem de validação no navegador e de canais autorizados; não foram simulados como testes de produção.
