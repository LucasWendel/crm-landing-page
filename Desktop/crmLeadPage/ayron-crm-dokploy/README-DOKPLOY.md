# Ayron CRM para WhatsApp — pacote Dokploy

Este pacote contém o código-fonte da landing page e a configuração para construir uma imagem Docker que serve o site estático via Nginx. A logo está incluída no diretório público; os botões comerciais abrem o WhatsApp +55 61 92005-1259.

## Implantação

1. Extraia o ZIP e disponibilize esta pasta para a origem de implantação usada pelo seu Dokploy (por exemplo, um repositório conectado ou a pasta do projeto no servidor).
2. Crie uma aplicação no Dokploy usando **Dockerfile** e mantenha o contexto de build na raiz desta pasta, onde estão `Dockerfile` e `nginx.conf`.
3. Faça o deploy. O container compila o frontend com pnpm e serve os arquivos estáticos com Nginx na porta **80**.
4. Configure o domínio e o HTTPS no Dokploy apontando para a aplicação na porta 80.

Não são necessários banco de dados, domínio de API nem variáveis de ambiente para esta landing page. Para atualizar o site, altere o código e faça um novo deploy.

## SEO e domínio

O HTML inclui canonical, `og:url`, dados estruturados e URLs de compartilhamento para o domínio público atual: `https://conversaa-ayup9fcf.manus.space/`. Se esta cópia for publicada em outro domínio, atualize essas URLs em `client/index.html` para o domínio definitivo e configure um `robots.txt` e `sitemap.xml` para ele antes de solicitar indexação no Google.
