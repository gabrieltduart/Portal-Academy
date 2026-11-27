# Atendimento profissional e comunicação escolar

## Funcionalidades

- Abas autenticadas `Atendimento psicológico` e `Contato com a escola` no painel do responsável.
- Diretório real de contatos ativos e verificados, separado do aluno e da escola fictícios usados nas notas de exemplo.
- Agenda publicada pelo próprio profissional; solicitação, confirmação, recusa, cancelamento e registro de realização.
- Mensagens individuais persistidas no banco e atualizadas por polling a cada 15 segundos. Não usam IA e não prometem atendimento imediato.
- Aba `Área da equipe` aparece apenas para contas explicitamente vinculadas a um canal no banco. Todas as funções revalidam a permissão; a URL não concede acesso.
- Horários são exibidos e publicados no fuso `America/Sao_Paulo` (Brasília). O formulário de publicação usa o deslocamento -03:00.

## Ativação dos canais reais

Não foi cadastrado nenhum profissional fictício. Para habilitar o serviço, o operador autorizado da escola precisa:

1. Pedir que a pessoa da equipe crie sua própria conta por e-mail, código e senha no Portal Academy.
2. Em **Cloud → Data → user_profiles**, identificar o `id` da conta profissional correta.
3. Em **Cloud → Data → academy_support_contacts**, cadastrar `user_id` com esse id, `display_name`, `school_name`, `role` e `description`.
4. Papéis aceitos: `psychologist` (psicólogo), `coordinator` (coordenação), `teacher` (professor), `office` (secretaria).
5. Para psicólogos, informar `crp` e conferir externamente o registro profissional no conselho competente. O sistema não consulta nem valida o conselho automaticamente.
6. Após conferir identidade, vínculo com a escola e CRP quando aplicável, marcar `verified = true` e `active = true`.
7. A conta profissional acessa **Área da equipe**, publica horários e responde às solicitações e mensagens recebidas.

O cadastro de contatos pelo navegador é proibido. Não use metadados de usuário para promover contas. Se o canal não estiver ativo e verificado, mensagens e reservas ficam bloqueadas; os responsáveis veem uma orientação honesta de indisponibilidade.

## Privacidade e limites

As tabelas `academy_support_contacts`, `academy_support_slots`, `academy_support_appointments`, `academy_support_threads` e `academy_support_messages` têm RLS. Não há acesso anônimo ou permissão de escrita direta para usuários. Escritas usam RPCs autenticadas e verificam participante ou proprietário do canal.

Conversas psicológicas são acessíveis somente ao responsável participante e à conta do profissional destinatário pelo aplicativo, nunca aos demais funcionários da escola. Operadores do Cloud continuam tendo acesso administrativo ao banco: o portal não oferece criptografia ponta a ponta. A escola deve limitar administradores, definir retenção e obter as autorizações necessárias ao atendimento de menores antes de utilizar o serviço.

Este módulo é de agendamento e comunicação administrativa, não de consulta clínica online, diagnóstico, prontuário, triagem de urgência, videoconferência ou pagamento. Não enviar laudos, dados clínicos ou documentos de terceiros. O profissional deve combinar um canal clínico apropriado. Orientações de emergência informam SAMU 192 e CVV 188 no Brasil.

Uma solicitação não equivale a consulta confirmada. A agenda esconde reservas ativas sem revelar a identidade de outras famílias; bloqueio por linha e índice único impedem reserva dupla. Publicação impede sobreposição de horários por profissional. Mensagens são limitadas a 2000 caracteres, 10 por minuto e a interface mostra as 200 mais recentes. Há um limite de 10 solicitações por hora por conta.

## Verificação manual depois da configuração

1. Conta A (responsável) vê um canal ativo, envia mensagem e solicita um horário publicado.
2. Conta B (profissional vinculado) vê exclusivamente seus pedidos e conversas, responde e confirma a solicitação.
3. Conta A recebe a resposta e a confirmação na atualização automática, podendo cancelar.
4. Conta C, sem vínculo com o canal, não consegue ler conversas ou pedidos de A nem confirmar encontros.
5. Duas contas tentam reservar o mesmo horário: apenas uma reserva é aceita.
6. Canal psicológico não aparece no diretório de professores e coordenação. Outros canais escolares não ganham acesso a ele.
7. Conta sem sessão não acessa nenhuma das abas; mudar manualmente `view=support-inbox` não atribui permissões profissionais.

As sete verificações SQL de RLS, bloqueio de escrita direta, acesso anônimo, RPCs autenticadas, isolamento de conversas e prevenção de reserva dupla passaram. O roteiro somente de leitura está em `supabase/tests/professional_support.sql`.

Os testes completos de ponta a ponta e no navegador dependem de contas reais e da ativação dos canais. Não foram inseridos registros pessoais para simular profissionais ou atendimentos.
