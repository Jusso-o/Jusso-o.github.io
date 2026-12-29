# Portfólio de Kauã de Paiva Rodrigues

Destino: **https://jusso-o.github.io/**. Portfólio em português, página única com capas CSS, temas claro/escuro e animações existentes.

## O que mudou

- A página inicial é pré-renderizada: o HTML inclui conteúdo, metadados e JSON-LD antes de executar JavaScript.
- GitHub Actions publica somente `dist/pages`, com HTML, CSS, JavaScript, favicon, sitemap e robots. Nenhum servidor é enviado ao Pages. TanStack Start e Nitro são usados apenas para gerar os arquivos durante a compilação.
- O formulário chama Web3Forms diretamente do navegador, com validação Zod, campo antispam, tempo limite e estados de envio/sucesso/erro. Não grava mais no Lovable Cloud nem usa notificações Lovable.
- Title, description, Open Graph textual, canonical e JSON-LD Person apontam para o endereço definitivo. Há apenas um h1, que inclui o nome completo em texto acessível, sem alterar a composição visual. Não foi inventada uma imagem social.
- As descrições indicam autoria ou participação nos projetos em equipe: Girassolis, Platypus VTT e Vitaju.
- Estilos, capas, layout e animações foram preservados; as mudanças visíveis são o texto de autoria solicitado e as mensagens do formulário.

## Publicar no GitHub, sem plano pago de hospedagem

1. Use sua conta **Jusso-o** e crie/use um repositório **público** chamado **jusso-o.github.io**. Esse nome é necessário para servir na raiz da URL solicitada, sem um caminho de projeto. Se ele já tiver conteúdo, faça uma cópia antes de substituir.
2. Envie o código deste projeto para a branch `main`, incluindo `.github/workflows/pages.yml`, `scripts`, `public`, `src`, `package.json`, `bun.lock` e arquivos de configuração. Não envie `.env`, `.git`, `node_modules`, `dist`, arquivos com credenciais ou dados dos contatos antigos. Se o repositório sincronizado pelo Lovable tiver outro nome, o envio para o repositório de destino é uma ação separada; o workflow não transfere repositórios.
3. No [Web3Forms](https://web3forms.com/), obtenha uma access key usando **kaua45914@gmail.com**, ou outro endereço seu escolhido como destinatário, e conclua a confirmação solicitada pelo serviço.
4. No repositório do GitHub, abra **Settings → Secrets and variables → Actions → Variables → New repository variable**. Nome: **VITE_WEB3FORMS_ACCESS_KEY**. Valor: a access key recebida do Web3Forms. A documentação do serviço define essa chave como pública e própria para uso no navegador; não use aqui chaves privadas de outros serviços. O workflow incorpora o valor durante a compilação e bloqueia a publicação se ele estiver vazio.
5. Abra **Settings → Pages → Build and deployment → Source** e escolha **GitHub Actions**.
6. Na aba **Actions**, execute **Publicar portfólio no GitHub Pages → Run workflow**, ou envie um novo commit para `main`. Aguarde os jobs `build` e `deploy` terminarem. A URL esperada é **https://jusso-o.github.io/**; não está publicada até o deploy concluir.
7. Confira no site publicado: navegação por seções, temas, detalhes dos projetos, link `https://platyvtt.com.br`, favicon, `/robots.txt` e `/sitemap.xml`. Envie uma mensagem real e confirme sua chegada no endereço associado à access key. Testes com respostas simuladas não comprovam recebimento de e-mail.

Documentação: [GitHub Pages com workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages), [Web3Forms: instalação](https://docs.web3forms.com/getting-started/installation) e [envio por JavaScript](https://docs.web3forms.com/how-to-guides/html-and-javascript).

## Sair do Lovable pago

Depois de confirmar o Pages e o recebimento de contato, faça o downgrade em **Workspace settings → Plans & credit usage → Manage → Downgrade to free**. O plano permanece ativo até o fim do período já pago; essa preparação não cancela a assinatura automaticamente.

O site exportado não precisa de Lovable Cloud, servidor Lovable nem assinatura Lovable para funcionar. Os contatos anteriores continuam no Cloud e não são migrados ou apagados por esta mudança: exporte os que quiser guardar antes de desativar serviços. O downgrade da assinatura não equivale a desligar a instância Cloud; confira os serviços e o uso da conta separadamente. Não foram alterados ou apagados dados existentes.

## Desenvolvimento e exportação local

Requisitos: Node.js 22 e Bun 1.4.5 (a mesma versão do workflow).

```sh
bun install --frozen-lockfile
bun run dev
bun run test --maxWorkers=2
bun run build:pages
```

Para testar o envio local, configure `VITE_WEB3FORMS_ACCESS_KEY` no ambiente ou em `.env.local` não versionado. Sem chave, o formulário mostra que ainda não está configurado e oferece o contato por e-mail. Reinicie a compilação/publicação após trocar a chave.

Para conferir o artefato sem nenhum servidor de aplicação:

```sh
python3 -m http.server 4173 --directory dist/pages
```

Abra `http://localhost:4173`. O servidor acima apenas entrega arquivos; não processa o formulário. Publique somente `dist/pages`, nunca `dist/server`.
