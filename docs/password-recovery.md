# Login real e recuperação de senha

## Fluxos implementados

- Primeiro acesso: **Criar conta**, e-mail, senha com no mínimo 6 caracteres, confirmação do OTP de 4 dígitos e entrada no painel. Não há contas fictícias ou senha universal.
- A verificação de cadastro não abre o painel antes de salvar a senha. Falhas nessa etapa encerram a sessão parcial; se não for possível encerrá-la, o marcador de cadastro mantém o painel bloqueado até um login válido.
- Login: e-mail e senha enviados ao OnSpace Cloud, mensagens em português e opção de mostrar/ocultar a senha. O e-mail é normalizado sem alterar a senha.
- Recuperação: **Esqueci minha senha**, solicitação por e-mail, link PKCE para `/recuperar-senha` ou OTP do tipo `recovery`, nova senha e confirmação. O envio não revela se o endereço possui uma conta.
- O link PKCE deve ser aberto no navegador que iniciou o pedido. Em Live Preview, se o link abrir em outra origem, use o código de recuperação no painel original quando ele estiver disponível no e-mail.
- Links com `token_hash` e `type=recovery` também são aceitos. Códigos de autorização são deduplicados para evitar dupla troca no React Strict Mode, e os parâmetros sensíveis são removidos da URL depois do processamento.
- Sessões de recuperação não autorizam a navegação ao painel ou à Sofia. Depois de salvar a senha, a sessão local é encerrada e o usuário retorna ao login.
- Um login válido abre o painel mesmo sem um aluno cadastrado. Os registros e a conversa acadêmica com a Sofia dependem de vínculo da escola em `academy_guardians` e de períodos/registros reais.

## Configuração de e-mail e URLs

O aplicativo reutiliza o cliente existente, `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`, sem expor credenciais de serviço nem alterar variáveis geradas pelo OnSpace.

Em **Cloud > Users > Auth Settings**, confira a URL do site e autorize o endereço de recuperação da aplicação publicada. Para domínio próprio, inclua `https://seu-dominio/**`, abrangendo `/recuperar-senha`. A autorização de URLs do ambiente de preview e da publicação padrão é administrada pela plataforma.

O e-mail padrão de recuperação usa o link de confirmação. Para também oferecer o código, em **Cloud > Emails**, quando esse recurso estiver disponível, mantenha `{{ .ConfirmationURL }}` e inclua `{{ .Token }}` no modelo de recuperação. O OTP atual tem 4 dígitos e expira em 3600 segundos. Códigos de cadastro não devem ser usados no formulário de recuperação.

Nunca compartilhe códigos, links de recuperação ou senhas com o suporte ou no chat. Caso não receba o e-mail, confira spam, endereço digitado e limites de envio; a configuração do provedor de e-mail depende do Cloud. Questões operacionais da plataforma: contact@onspace.ai.

## Verificação manual

Os logs consultados durante esta alteração não apresentaram erros de autenticação ou requisições recentes no Live Preview; a entrega real de e-mails e o login no navegador precisam ser verificados com uma conta do usuário.

1. Sem sessão, abra `/`, `/sofia` e confirme que exigem login. A recuperação deve estar disponível publicamente, mas não o painel.
2. Faça um cadastro com um e-mail real. Digite um código incorreto e confirme que o painel permanece bloqueado; depois conclua com o código correto e a senha definida.
3. Entre com senha incorreta: veja o erro em português e confirme que não há acesso. Entre com a senha correta: veja o painel, mesmo sem vínculo escolar.
4. Solicite recuperação. Confira e-mail/spam e abra o link no mesmo navegador. Teste separadamente a alternativa por OTP se o modelo de e-mail mostrar o código.
5. Durante a recuperação, tente abrir `/` ou `/sofia`: o aplicativo deve voltar à recuperação, não ao painel.
6. Teste link expirado, código incorreto, reenvio com intervalo, falta de conexão, senha curta e confirmação diferente.
7. Salve uma nova senha. Confirme retorno ao login e acesso com a nova senha. A senha antiga deve falhar.
8. Teste no celular, na publicação e em domínio próprio com os redirects autorizados. Nunca registre tokens, senhas ou URLs sensíveis no console.
