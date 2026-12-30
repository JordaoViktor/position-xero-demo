# Phase 2 — reverse-engineering de rotas e fluxos

## Método
- Crawl BFS somente leitura, sequencial, em Chrome 159 isolado via CDP, a partir de `/` e `/experience`, em 1440×900, com pausa de 350 ms, profundidade máxima 4 e limite de 70 páginas.
- Nenhum formulário foi submetido, nenhum pagamento foi iniciado e nenhum link externo foi aberto durante o crawl.
- O crawl visitou **59 URLs**: **56 páginas HTML** (52 pathnames únicos; `/sign-up` apareceu em 5 variantes) + 3 arquivos texto (`robots.txt`, `llms.txt`, `pricing.md`) que não são rotas de página.
- Evidência bruta: `research/measurements/phase2-crawl.json` (P2-E001), screenshots privados em `research/reference/phase-2/desktop/`, tokens em `research/measurements/phase2-styles.json` (P2-E003). Inventário estruturado: `phase-2-route-inventory.json`.
- O grafo fechou: todos os `toKey` de arestas internas foram visitados; não houve erros de navegação nem exceções de runtime no crawl.

## Inventário observado
- **P0:** `/` (homepage convencional separada) e `/experience` (showcase imersivo). A home tem header sticky azul, hero claro, planos, prova social, promessas, FAQ e CTA; não é alias da experiência.
- **P1 (24 rotas de página, incluindo artigos):** `/packages`, `/sign-up` (4 variantes `billing=monthly&package=<id>` observadas), `/get-started`, `/work`, `/about`, `/contact`, `/how-we-work`, `/faq`, `/blog/`, `/cognexa`, `/seo`, `/web-design-south-africa`, `/seo-south-africa`, `/website-cost-calculator-south-africa`, `/subscription-agreement`, `/terms`, `/privacy` e 21 artigos `/blog/<slug>`.
- **P2:** localizações (`/web-design-pretoria`, `/web-design-johannesburg`, `/seo-pretoria`, `/seo-johannesburg`), `/ai-seo-south-africa`, guias (`/web-design-prices-south-africa`, `/free-website-vs-website-builder`), `/south-africa-small-business-website-statistics`, `/careers/` + três vagas (`ads-manager`, `sales-closer`, `full-stack-developer`).
- **Secundária:** `/services` é citada no briefing como página pública observada fora do crawl; será implementada como hub de serviços, sem contar como destino verificado do crawl.

## Semântica de navegação
- **Header padrão:** logo → `/`; links Packages, Work, About, Contact, CTA WhatsApp; menu “More” (details) com How it works, FAQ, Blog, Careers, Experience e controles de moeda/tema; em mobile, botão de menu expansível.
- **Home:** nav com âncoras internas (`#how-it-works`, `#packages`) e links para `/work`, `/experience`, `/about`, `/packages`; cards de plano apontam para `/sign-up?package=<id>&billing=monthly`.
- **Experience:** header, menu lateral mobile e footer apontam para rotas locais; os seis rótulos de capítulo (Demand, Proof, Position Zero, Calculator, Method, Services) são navegação de progresso/rail, não rotas separadas; o CTA de contato é `/contact`; links de trabalhos usam `/work#<slug>` observados (`tiny-homes-sa`, `otaku-kulture`, `cajee-botes`, `vital-socks`, `austek-engineering`, `peak-leads`); “Something bigger”/Ads apontam para `/packages`.
- **WhatsApp/telefone/e-mail/redes/sites de clientes:** são destinos externos e serão tratados por um guardião de CTA com prévia local e cancelamento; nenhum envio ou abertura automática.

## Packages e sign-up
- Planos observados (ZAR, 29 dez 2026): `minimum` R499/mês ou R5.489/ano; `standard` R999/R10.989; `growth` R1.499/R16.489; `full-house` R4.999/R54.989. Anual = 11× mensal. A página de packages no crawl exibiu USD por causa do locale/timezone do browser; o brief registra ZAR e os valores USD observados ($49,90/$99,90/$149,90/$499,90). O demo permitirá escolha sintética ZAR/USD com fixture explícita, sem buscar taxas.
- Features públicas usadas como referência: até 5 páginas e build incluído em todos; Minimum = 1 mailbox, 30 min/mês; Standard = 2 mailboxes, 60 min, 2 posts/mês, SEO e Google profile; Growth = 3 mailboxes, 120 min, 4 posts/mês, call tracking, reviews, listings; Full House = 5 mailboxes, 240 min, 8 posts/mês, SEO completo/local pages/same-day changes.
- IDs de query confirmados no crawl: `minimum`, `standard`, `growth`, `full-house`; `billing=monthly` observado em links; anual será aceito como `billing=yearly` (UI de billing) e validado com fallback documentado.
- O crawl encontrou 15 controles em `/sign-up` e 120 em `/get-started`; o formulário de onboarding tem seções condicionais e uploads; nenhum envio real será feito.

## Calculadoras
- **Receita (dentro de `/experience`)**: preservada do runtime existente; casos já validados na Fase 1 (default R2.500 × 30 × 15% → 4,5 clientes, R11.250/mês, R135.000/ano; faixa 250–20.000/5–100/1–50).
- **Custo do site (`/website-cost-calculator-south-africa`)**: seis grupos observados — páginas (5/10/25/mais), shop/bookings, domínio novo/existente, mailboxes 0–5, rota DIY/freelancer/package, horas de build/upkeep e valor-hora (defaults 10/1/R300; presets R300, R30,23, R600). Default observado: primeiro ano R7.490–R11.812; anos seguintes R4.490–R8.812. A matemática própria será uma aproximação documentada em fixture, com package fit (mailbox/tempo) e casos quote-only para shop/bookings/>5 páginas.

## Contato, careers e legal
- `/contact` observado com formulário e CTA de WhatsApp; o brief pede first/last name, email, phone, business, website, interest, budget e mensagem — o demo seguirá essa versão mais completa, com validação e resultado mockado.
- `/careers` lista três vagas; cada vaga tem formulário de candidatura mockado; sem upload real.
- `/subscription-agreement`, `/terms`, `/privacy` serão resumos locais não vinculantes, com links de volta ao sign-up preservando rascunho em `sessionStorage`.

## Achados visuais/tokens (P2-E003)
- Home/páginas convencionais: fundo azul `#62A7EA`, tinta azul-marinho `#0C1B48`, superfícies claras `#A9CDF3`/`#BFDCF7`, CTA amarelo `#F2EA1E`, header sticky, footer navy `#0C1B48`.
- Tipografia: General Sans 600 nos títulos (H1 ~68–116 px; H2 ~44–72 px), Satoshi 300–900 no corpo (17 px), botões em General Sans/Satoshi 600/700. Fontes públicas baixadas para `public/fonts/` (GeneralSans-Semibold.woff2 e Satoshi-Variable.woff2), sem copiar CSS/JS da referência.
- A experiência imersiva existente (runtime capturado + 3D) é a base P0 e não será substituída.

## Lacunas antes de implementar
- O crawl não observou comportamento dinâmico de checkout/pagamento, FAQ accordion, validação condicional do onboarding, dark mode persistido e share-link da calculadora; esses comportamentos serão derivados de interação local e documentados como proposta/demo.
- `/sign-up` anual não apareceu como href no crawl; será aceito por query validada e testado localmente.
- Nenhuma rota de account/admin foi incluída (fora de escopo).
