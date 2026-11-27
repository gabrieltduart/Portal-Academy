# Apresentação e roteiro de testes do Portal Academy

## Como começar

1. Entre normalmente com e-mail e senha na conta de responsável.
2. O painel abre em modo real, sem preencher dados ausentes com exemplos. Para testar dados fictícios, clique em "Ativar simulação com exemplos".
3. O aviso "Simulação para testar as abas" distingue os exemplos dos serviços reais. Para apresentar registros autorizados da escola, consulte docs/real-presentation.md.
4. Abra "Roteiro de testes" e navegue por cada item.
5. Os itens visitados não são aprovados automaticamente. Confira o comportamento e marque a aba como conferida.
6. Em "Voltar aos registros reais", voltam os fluxos reais e suas exigências de vínculo, autorização e serviços configurados.

## Roteiro manual

| Aba / ação | O que conferir |
| --- | --- |
| Acompanhamento escolar | Nome fictício, média 8,3 e frequência de 93,8% na amostra; somente indicadores e acessos às abas, sem repetir as tabelas de notas, tarefas ou frequência. Mudança de período mantém a identificação da cobertura parcial. |
| Notas por matéria | Expansão das disciplinas; Tecnologia e Robótica 9,4 e Matemática 6,5; professores, comparação e comentários fictícios. |
| Tarefas e provas | Expansão de tarefas pendentes, entregues e avaliadas, com datas e comentários. |
| Frequência e sala | Aulas por matéria, uma ausência em Matemática e os registros de participação. |
| Sofia | Enviar uma pergunta, usar atalhos e testar resumo, Matemática, Tecnologia, frequência, tarefas e apoio em casa. Respostas devem indicar que são programadas, sem IA generativa. |
| Relatório PDF | Baixar na aba Sofia; verificar oito notas, frequência, recomendações, origem demonstrativa, cobertura parcial e aviso de documento não oficial. |
| Saúde | Usar "Preencher com um exemplo fictício"; alternar condições, alergias, medicamentos e recursos; tentar salvar sem autorização para conferir erro; autorizar o teste e salvar. Voltar à aba e conferir retenção apenas nesta sessão. Autorizar o compartilhamento fictício, conferir a ficha na aba Equipe · fichas de saúde, revogar e salvar novamente para conferir a ocultação. |
| Lembrete de saúde | Antes de salvar, aparece no acompanhamento; após salvar o exemplo, desaparece nesta sessão. |
| Atendimento psicológico | Pedir um horário; conferir histórico; horário solicitado não pode ser reservado novamente. Não há CRP nem profissional real simulado como verificado. |
| Contato com a escola | Solicitar reunião e enviar uma mensagem fictícia. |
| Equipe · comunicação | Alternar canais; confirmar ou recusar pedido; publicar horário futuro; responder à mensagem; voltar ao painel da família para ver a atualização. Cancelamento ou recusa libera o horário. Não deve mostrar a ficha de saúde. |
| Equipe · fichas de saúde | Aba própria: mostra apenas a ficha fictícia autorizada para compartilhamento; não inclui conversas ou agenda. |
| Avisos semestrais | Confirmar simulação, aplicar preferências e gerar prévias de e-mail e WhatsApp. Desativar um canal, aplicar e simular novamente: o novo teste gera somente o canal restante. Nenhuma prévia deve dizer que foi entregue. |
| Reiniciar | Confirmar reinício; pedidos, mensagens, ficha fictícia, prévias e marcações são descartados. |
| Sessão | Recarregar ou sair apaga o estado da apresentação; login continua obrigatório para todas as abas. |
| Mobile / teclado | Conferir navegação, formulários, expansão de detalhes, foco visível, ausência de corte horizontal e alvos de pelo menos 44 px. |

## Isolamento

- Os dados demonstrativos não são inseridos no banco nem enviados à Sofia, Resend ou Twilio.
- A apresentação não usa localStorage, sessionStorage ou outros meios de persistência para o conteúdo dos testes.
- Consultas de permissões e de alunos ficam desativadas na apresentação. A autenticação real continua funcionando independentemente.
- A visão fictícia da equipe não muda papéis, permissões ou políticas RLS. A ficha fictícia só aparece nesse perfil de teste após autorização de compartilhamento na própria ficha.
- A ficha de saúde não alimenta o resumo acadêmico, o chat ou as prévias semestrais.
- Saúde e mensagens fictícias ficam no contexto React de apresentação e são descartadas ao desativar a apresentação, recarregar, encerrar a sessão ou reiniciar os exemplos.
- O seletor da simulação mostra apenas Alex. Para escolher um aluno real, clique em "Voltar aos registros reais"; nunca associe uma ficha fictícia a um aluno real.
- Cada aba tem endereço próprio. Navegar entre elas preserva o aluno, período e modo; URLs antigas com ?view= continuam aceitas.
- O acesso real da equipe à comunicação e à saúde é verificado de forma independente.

## O que não é um teste de produção

Os testes são interações demonstrativas e não comprovam envio de e-mail/WhatsApp, funcionamento de um psicólogo, autorização de equipe real, disponibilidade da IA ou conclusão de atendimentos reais. Esses casos exigem dados, serviços e responsáveis configurados.

O roteiro está disponível para conferência pelo usuário. Nesta implementação não foi executado um navegador automatizado nem um comando de build, pois este ambiente não fornece ferramentas de execução local.
