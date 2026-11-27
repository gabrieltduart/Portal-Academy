# Personalização do fundo da tela de login

## Uso

1. Entre no Portal Academy e abra **Personalizar fundo** no menu do painel (`/painel/aparencia`). A aba pode ser aberta mesmo sem uma escola vinculada; a autorização global é independente do perfil escolar.
2. Se sua conta não estiver autorizada, siga as instruções da tela: o dono do projeto deve abrir Cloud → Dados → `portal_brand_managers`, adicionar o identificador da conta em `user_id` e ativar `active`. A seleção de perfil nunca concede autorização. O identificador está disponível para cópia na tela.
3. Escolha uma logo PNG, JPG ou WebP, até 2 MB, com dimensões máximas de 4096 × 4096 pixels. Recomenda-se PNG transparente.
4. Ajuste a intensidade entre 4% e 18% e o tamanho entre 30% e 85%. A prévia mantém a logo centralizada e sem cortes; campos e formulário permanecem opacos para preservar legibilidade.
5. Confirme que tem autorização para publicar a logo e que a imagem não inclui pessoas ou informações privadas. Clique em **Salvar fundo**.
6. Para remover a marca-d’água da tela, clique em **Voltar ao fundo original** e depois em **Salvar fundo**. Isso não exclui o arquivo do armazenamento.

A personalização aparece na página inicial para visitantes e na rota `/login`. Outras áreas, nomes da escola/plataforma, dados acadêmicos, login, cadastro OTP e recuperação de senha não são alterados. O fundo público é comum a toda a plataforma, não uma logo diferente por escola.

## Demonstração

Em `/demonstracao/aparencia`, a imagem selecionada fica apenas em uma URL temporária do navegador. **Testar prévia** não faz upload nem chama o RPC de publicação. Sair da aba descarta a seleção. A demonstração pode consultar o fundo público já publicado, mas não o modifica.

## Segurança e dados

- `portal_appearance_settings`: RLS habilitada, leitura pública somente de configurações decorativas; nenhuma permissão de escrita direta para clientes.
- `portal-background-logos`: bucket intencionalmente público, restrito a PNG/JPEG/WebP e até 2 MB. Não usar fotos de crianças, fichas, documentos ou qualquer dado privado.
- Uploads exigem `can_manage_portal_brand()` e caminho com prefixo UUID da conta autenticada. Cada imagem usa um nome novo, evitando substituição de objetos e cache incorreto.
- Publicação pelo RPC `save_portal_appearance` exige autorização global, confirmação de publicação, limites válidos e objeto existente no bucket correto.
- Controle otimista por `revision`, com bloqueio da linha, evita sobrescrita silenciosa por outra sessão. Em conflito, **Descartar prévia** carrega o estado atual.
- Gestores escolares não recebem permissões globais automaticamente. Conceder o acesso existente de gestão da marca também permite alterar o nome global da plataforma; o dono deve autorizar apenas contas de confiança.
- URLs temporárias são revogadas ao trocar/sair; arquivos inválidos não são enviados. Remover a configuração não apaga arquivos já publicados. O dono do projeto pode gerenciá-los em Cloud → Storage.
- Se o upload for concluído mas a publicação falhar, o objeto pode permanecer no bucket sem estar sendo exibido. Nenhum arquivo é excluído automaticamente.
- Não há IA, processamento de dados escolares ou serviços externos de envio neste recurso.

## Arquitetura

- `PortalAppearanceWorkspace`: visão geral, editor, prévia e instruções de autorização.
- `useAppearanceSettings`: validação de arquivo, estado do formulário, autorização, publicação e descarte.
- `appearanceApi`: upload no Storage e publicação por RPC, sem base64 no banco.
- `usePortalAppearance` / `LoginSchoolBackground`: consulta pública a cada 30 segundos e imagem decorativa não interativa atrás do login.
- `2026110908_portal_appearance.sql`: migração reproduzível do banco e bucket.

## Verificação

As verificações SQL foram executadas e confirmaram RLS, ausência de escrita direta, bloqueio de publicação anônima, permissão do RPC, limites do bucket e exigência de autorização no upload. `supabase/tests/portal_appearance.sql` reproduz esses checks sem alterar registros. O Live Preview não apresentou solicitações de rede com falha no momento da consulta.

`src/lib/portalAppearance.test.ts` contém testes de limites, caminhos, consentimento inicial e tipos de arquivo, executáveis com `runPortalAppearanceChecks()` em um harness de módulos. Esses testes e a compilação não foram executados nesta sessão. Validação final de navegador recomendada: login original sem logo, publicação autorizada, acesso não autorizado, imagem inválida, transparência/tamanho, restauração, conflito entre duas sessões, uso com teclado e tela móvel.
