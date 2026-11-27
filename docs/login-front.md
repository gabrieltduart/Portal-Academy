# Entrada do Portal Academy

A página inicial para visitantes e a rota `/login` exibem o layout inspirado na referência fornecida: fundo branco, símbolo acadêmico verde, nome dinâmico da plataforma em duas linhas, mensagem à esquerda, separador vertical no desktop, formulário com borda suave e onda verde no rodapé.

## Arquivos

- `src/pages/LoginPage.tsx`: composição da entrada e navegação após autenticação.
- `src/components/layout/LoginBrand.tsx`: nome global obtido pelo hook existente e símbolo em `src/assets/login-academy-mark.png`.
- `src/components/features/LoginWelcome.tsx`: mensagem e detalhe verde.
- `src/components/features/LoginBackdrop.tsx`: onda decorativa em SVG, sem dados pessoais.
- `src/components/forms/ParentAuthForm.tsx`: formulário existente redesenhado, sem alteração do serviço de autenticação.
- `src/styles/login.css`: tokens locais, layout responsivo e estados dos controles.

## Acesso preservado

O login usa e-mail e senha pelo AuthProvider existente. O cadastro continua exigindo verificação do código de quatro dígitos por e-mail; a recuperação permanece em `/recuperar-senha`. A senha pode ser mostrada ou ocultada pelo controle existente. Erros de campo e de autenticação permanecem visíveis, com feedback por toast para falhas de autenticação.

Contas autenticadas seguem para `/painel`; sessões de recuperação seguem para `/recuperar-senha`. Seleção de perfil por URL não concede permissões. As rotas protegidas e o isolamento dos registros não foram alterados. Parâmetros antigos de acompanhamento continuam sendo redirecionados à área existente.

A página institucional anterior permanece acessível em `/plataforma`. Seus links de seção foram atualizados para essa rota.

## Verificação manual recomendada

1. Abrir `/` e `/login` sem sessão e conferir a disposição em desktop e celular.
2. Conferir que o nome acompanha as configurações globais da marca.
3. Testar campos vazios, e-mail inválido, senha incorreta e o controle de visibilidade da senha.
4. Entrar com uma conta autorizada e verificar o redirecionamento ao painel.
5. Criar uma conta com OTP e testar a recuperação de senha existente.
6. Navegar com teclado e verificar foco, labels e mensagens de erro.

A verificação SQL confirmou que RLS de `user_profiles` permanece habilitada. Não houve alteração de registros, políticas ou credenciais. Testes de navegador e de compilação não foram executados nesta sessão.
