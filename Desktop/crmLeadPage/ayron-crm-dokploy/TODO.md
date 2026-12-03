# TODO — Landing page Ayron CRM para WhatsApp

## Design e conteúdo da landing page
- [x] Manter o designer aprovado, baseado na referência Callbell, com identidade própria da Ayron, animações, layout responsivo e interações.
- [x] Apresentar o produto como Ayron CRM para WhatsApp e explicar CRM, automações e IA de conversação com linguagem clara.
- [x] Manter H1 e conteúdo visível relevantes para CRM para WhatsApp, automação para WhatsApp e IA para WhatsApp.
- [x] Usar a logo Ayron Tecnologia incluída em `client/public/ayron-tecnologia.png` no site e no favicon.

## Planos, valores e IA
- [x] Exibir os planos na ordem Pro (R$ 179,90/mês), Premium (R$ 249,90/mês) e Ultra (R$ 590,90/mês), com explicação breve dos recursos.
- [x] Informar disparos, contas de WhatsApp e usuários ilimitados nos planos, conforme as condições apresentadas na página.
- [x] Informar que a IA de conversação é Anthropic Claude Sonnet 5; o Premium inclui limite mensal de gasto em IA e o Ultra respostas de IA sem limite.
- [x] Usar “Quero esse plano” nos três botões comerciais, manter o destaque pulsante do preço Premium e o efeito de aumento dos cards no hover.
- [x] No mobile, manter os cards lado a lado com rolagem horizontal.

## Navegação e chamadas para ação
- [x] Direcionar as CTAs comerciais ao WhatsApp +55 61 92005-1259; “Encontrar meu plano” e “Conhecer recursos” levam, respectivamente, a `/#planos` e `/#recursos`.
- [x] Exibir “Login” no menu e usar o caminho literal `/login`.

## SEO técnico e conteúdo inicial
- [x] Definir título, descrição, termos de busca, metadados Open Graph/Twitter, canonical da URL pública atual e JSON-LD `SoftwareApplication` com os preços dos planos.
- [x] Pré-renderizar a landing page no build estático para que conteúdo, H1, planos e FAQ estejam no HTML inicial; hidratar esse conteúdo para preservar interações.
- [x] Manter a geração pública de `robots.txt` e `sitemap.xml` do domínio Manus e documentar que as URLs canônicas/social precisam ser ajustadas se o pacote for implantado em outro domínio.
- [x] Corrigir inconsistências herdadas de marca e preço na FAQ.

## Entrega
- [x] Sincronizar a fonte com o pacote Dokploy e validar o build estático do pacote.
- [ ] Publicar a versão SEO atualizada após solicitação explícita do usuário.
