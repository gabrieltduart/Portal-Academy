# Acessos separados — Portal Academy

## Entrada

A tela de login mantém o fundo branco e verde, a logo personalizável, senha, cadastro com OTP de 4 dígitos e recuperação de senha. Agora permite escolher Aluno, Professor, Responsável ou Administração. Essa escolha é uma preferência de navegação, nunca uma permissão.

A opção “Conhecer este painel com dados fictícios” abre uma demonstração do perfil selecionado, sem exigir autorização para registros reais.

## Painéis

| Perfil | Endereço | Escopo real |
| --- | --- | --- |
| Aluno | `/aluno` | Sua matrícula, notas, presenças, atividades da turma e suas entregas |
| Professor | `/professor` | Somente turmas atribuídas à conta; lançamento de notas, presenças e atividades |
| Responsável | `/responsavel` | Somente matrículas vinculadas à conta; seleção de aluno sem misturar resultados |
| Administração | `/administracao` | Gestão da própria escola, equipe, turmas, matrículas, acessos e financeiro administrativo |

`/painel` continua funcionando como entrada compatível e encaminha ao painel autorizado. Acesso direto a outro perfil não concede permissões e apresenta um aviso com retorno ao painel autorizado.

Os painéis seguem as referências: fundo azul-escuro, texto branco, ícones de contorno ciano, cartões com bordas e símbolo escolar. Professor e administração têm navegação lateral no computador. Aluno e responsável têm identidade escolar central e navegação inferior. Em telas amplas, os indicadores e a agenda ocupam colunas distintas.

A identificação usa o nome configurado da escola e da plataforma. Não foram copiados nomes, fotos, matrículas ou contadores das imagens de referência.

## Autorizar pessoas

1. Cada pessoa cria e confirma sua própria conta por e-mail.
2. A administração vincula professores e responsáveis em **Equipe e famílias**.
3. A administração atribui as turmas aos professores e as matrículas às contas dos responsáveis.
4. Em **Acesso dos alunos**, a administração seleciona uma matrícula e informa o e-mail verificado da conta própria do aluno.
5. O aluno entra pelo perfil **Aluno**, sem usar as credenciais do responsável.

A tabela `schoolai_student_accounts` mantém os vínculos de aluno separados dos perfis legados de `schoolai_memberships`. Nenhuma conta existente foi convertida automaticamente e nenhuma restrição antiga precisou ser removida. Cada vínculo de aluno tem uma conta por matrícula e uma matrícula por conta na escola.

Os RPCs verificam o papel administrativo na escola, a confirmação do e-mail e vínculos existentes. Bloqueios transacionais serializam solicitações concorrentes para a mesma escola/conta. A substituição automática de vínculos não é permitida.

## Funcionalidade e limites

- Boletim, frequência e tarefas reutilizam os registros autorizados e existentes.
- Alunos podem responder tarefas em texto; as respostas ficam disponíveis ao professor da turma e ao responsável autorizado.
- O calendário é navegável por mês e data e usa prazos reais de tarefas, provas e projetos. Não pressupõe uma grade de horários ainda inexistente.
- O contador do sino representa comunicados publicados, não mensagens não lidas.
- Mensagens abre o canal privado existente em modo de conversa. Atendimento exige profissional ativo e verificado; a demonstração usa personagens fictícios.
- Psicopedagogia mantém agendamentos e orientação em área própria. Saúde e mensagens não passam a integrar o contexto da Sofia.
- O atalho da Sofia abre o chat escolar existente, identificado como simulado. Não foi adicionada uma nova integração de IA nem enviada informação privada a um provedor.
- Não foram inventados dados de ocorrências ou cobranças para a família. O financeiro administrativo permanece exclusivo da administração.
- Nome da escola, marca global e personalização de fundo mantêm as respectivas autorizações independentes.
- O tema do fundo do login não foi substituído pelo tema escuro dos painéis; a prévia da aparência continua clara.

## Verificação

As verificações SQL de RLS, permissões, exigência de e-mail confirmado, bloqueios de concorrência e rejeição de acesso sem identidade foram executadas no Cloud sem alterar registros de usuários.

`src/lib/profileAccess.test.ts` fornece verificações invocáveis de isolamento dos exemplos, entregas, calendário, rotas e seleção de perfil sem elevação de privilégios. Esses testes de módulo e a navegação autenticada por diferentes contas devem ser executados em um ambiente de teste; não foram considerados testes de navegador já realizados.

Para homologar, use quatro contas autorizadas e matrículas distintas: tente abrir o painel de outra função e consultar aluno não vinculado; valide uma entrega de tarefa, a seleção de aluno do responsável e a troca de escola. Verifique também o fluxo de OTP e recuperação e a demonstração em uma janela sem sessão.
