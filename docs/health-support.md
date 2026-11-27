# Ficha de saúde e suporte escolar

## Fluxo do responsável

- O cadastro de conta continua usando e-mail, OTP de quatro dígitos e senha; não coleta saúde.
- No painel autenticado, um lembrete opcional convida a preencher a ficha. Não bloqueia o acesso e pode ser dispensado durante a visita.
- A aba **Saúde e suporte escolar** está disponível em `/?view=health`.
- Cada responsável preenche sua própria ficha por aluno real vinculado, independentemente de boletins e períodos.
- Com nenhuma matrícula vinculada, a aba mostra as instruções e uma prévia desabilitada. Exemplos fictícios nunca recebem informações de saúde.
- Campos: condições/necessidades, outra condição, recomendações opcionais, alergias, medicamentos/cuidados e recursos de acessibilidade.
- “Nenhum” é exclusivo. Respostas “Sim” exigem detalhes. Todos os textos têm limite de 2000 caracteres.
- A ficha salva pode ser revisada. Atualizações concorrentes são rejeitadas para evitar sobrescrita silenciosa.
- Ao alterar informações, salve antes de trocar de aluno/aba. Fechar ou recarregar a página com alterações pendentes ativa o aviso do navegador quando suportado.

## Privacidade e autorização

- Dados sensíveis de menores ficam em `academy_health_sheets`, separados dos dados acadêmicos e das conversas.
- A autorização para armazenar é explícita. O compartilhamento com equipe é separado, opcional e desmarcado inicialmente.
- Sem compartilhamento, apenas a conta que criou a ficha e que continua vinculada ao aluno pode lê-la. Outro responsável vinculado não lê esta ficha automaticamente.
- Com compartilhamento, somente contas aprovadas individualmente em `academy_health_staff_grants` para o aluno conseguem consultar; ter uma função de professor/coordenador/psicólogo não basta.
- A remoção do vínculo do responsável que preencheu a ficha também impede novas consultas por profissionais, mesmo que uma autorização de equipe ainda exista.
- A equipe consulta em **Área da equipe**, sem edição. Acesso é conferido no servidor em toda leitura e revalidado por polling. Uma revogação impede novas consultas; não recupera informações já vistas pelo profissional.
- Para revogar o compartilhamento, desmarque a autorização e salve.
- `academy_health_audit` registra somente quem consultou/salvou, data e ação; não registra diagnósticos ou cópias de texto.
- RLS está habilitado em todas as tabelas. Clientes não têm acesso direto à tabela de fichas nem permissão para aprovar equipe; leitura e gravação passam por RPCs autorizados.
- Nenhum conteúdo da ficha é incluído no contexto da Sofia, no relatório acadêmico, nas mensagens ou em avisos externos.
- Sem armazenamento local de saúde e sem logging de campos. Cache em memória é removido quando fica sem observadores e na saída da sessão.
- Laudos/anexos não são coletados. Esta ficha não substitui prontuário, diagnóstico, prescrição nem autorização para administrar medicamento.

## Ativação pela escola

1. Cadastre alunos reais em Cloud → Data → `academy_students` e vincule responsáveis em `academy_guardians`, usando IDs de `user_profiles`. Não use IDs dos exemplos do painel.
2. Verifique a responsabilidade legal antes de efetuar o vínculo. A associação técnica não é uma prova automática de guarda legal.
3. Quando necessário, cadastre `student_id`, `user_id`, `role` (`pedagogical` ou `health`) e `active = true` em `academy_health_staff_grants`, somente após verificar necessidade de acesso e qualificação da conta.
4. O responsável precisa autorizar o compartilhamento; cadastrar uma permissão de equipe não ignora essa escolha.
5. Antes do uso com famílias, publique política de privacidade: finalidade, base legal aplicável a dados sensíveis de menores, instituição responsável, destinatários, retenção, contato para direitos de acesso/correção/exclusão e resposta a incidentes. O checkbox não estabelece conformidade legal sozinho.
6. Ajustes e exclusões de registros existentes são feitos por um operador autorizado no Cloud Dashboard. Não envie saúde para serviços externos para efetuar esses pedidos.

## Lembretes por e-mail

Não há envio por e-mail nesta implementação. O serviço de envio ainda depende da configuração solicitada anteriormente. Um futuro lembrete deve conter somente convite e link autenticado, nunca condições, medicamentos ou diagnóstico.

Texto sugerido:

**Assunto:** Conta criada! Complete as informações de suporte escolar

Olá, responsável,
Sua conta no Portal Academy está ativa. Quando o aluno estiver vinculado, você poderá preencher a ficha de saúde e necessidades específicas no painel. Essas informações ajudam a organizar o suporte na escola. O preenchimento é opcional e confidencial.

**Preencher ficha de saúde:** acesse seu Portal Academy, entre em sua conta e abra Saúde e suporte escolar.

Equipe da escola

## Verificações

Executadas consultas de permissões e validações sem inserir alunos ou dados de saúde: RLS, bloqueio de acesso anônimo, ausência de acesso direto a fichas, ausência de autoaprovação de profissionais, auditoria privada, opções exclusivas, rejeição de recursos desconhecidos/duplicados, consentimento obrigatório, detalhes condicionais e expiração do acesso da equipe após remoção do vínculo do autor. O contexto acadêmico continua excluindo tabelas de saúde.

Ainda requerem teste com contas reais autorizadas: salvar/editar, conflito entre sessões, isolamento entre responsáveis, consulta pela equipe, revogação e apresentação mobile/desktop. Não foi executado compilador ou teste automatizado do frontend nesta sessão.
