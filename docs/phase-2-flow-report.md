# Phase 2 — flow report

> **Superseded by Phase 3.** This report documents the earlier revision that embedded files captured from the original site. For the current independent implementation and fresh evidence see `docs/phase-3/final-report.md`, `docs/phase-3/architecture.md` and `docs/phase-3/visual-review.md`.

## 1. Escopo entregue
- **52 pathnames HTML** descobertos no crawl + **`/services`** (secundária do briefing) + **`/home`** (home convencional local realocada da raiz por pedido do usuário) = **54 rotas locais esperadas**.
- **54/54 implementadas, verificadas e alcançáveis**. 0 links internos quebrados, 0 desconhecidos, 0 placeholders (`docs/phase-2-navigation-audit.json`).
- **`/` restaurada como a primeira página original**: o showcase imersivo preservado (runtime original, 5 canvases, WebGL 1440×900 no desktop, documento de ~32,1 mil px, cenas e calculadora intactas), agora com os links dela abrindo as páginas novas da Fase 2. Foram adicionados apenas o badge persistente de demo e o guardião de links externos (`public/demo-guards.js/.css`).
- **`/experience`** é o alias direto do mesmo showcase imersivo.
- **Passada mobile:** após feedback, o layout mobile foi alinhado aos estilos computados da referência (header 60/65 px, H1 40,56/50,7 px, lede 19 px/1,5, botões 58 px/raio 14 px, gutters 16 px nas páginas internas, hero/callouts e título de pacote em dois níveis). SSIM mobile subiu de ~0,44 para **0,6940** (390×844) e **0,6804** (360×800); `/experience` fim 0,8375/topo 0,7930 no mobile. Restam diferenças em `work` (arte própria no lugar de mídias proprietárias) e seções abaixo da dobra.
- **`/home`** é a homepage convencional criada na Fase 2 (hero, how-it-works, planos com billing/moeda, comparação, portfólio, promessas, FAQ e CTA), acessível pela marca/links das páginas internas sem substituir a raiz.
- **24 conteúdos editoriais autorais** (21 slugs de artigo + 3 guias, todos com card no blog) com texto original e rotas próprias; nenhum texto longo original foi copiado.
- Páginas de portfólio, about, how-we-work, FAQ, contact, careers + 3 vagas, cognexa, SEO, web design, localizações, calculadora de custo, legal e 404 útil.

## 2. Real vs. demonstração
| Área | Dados reais da referência (datados) | Simulado/local |
| --- | --- | --- |
| Pacotes | Nomes, preços ZAR/USD, annualidade 11× mensal, mailboxes, minutos de mudança, posts, features (snapshot 29 Dez 2026) | Compra, cobrança, recibos |
| Portfólio | Nomes públicos, domínios, stacks divulgadas, 7 âncoras da experiência | Visuais “interface studies” originais; links externos só após confirmação |
| Blog/guias | Títulos, temas, URLs, ordem por categoria | Texto autoral condensado; sem cópia dos artigos originais |
| Calculadora de custo | Default R7.490–R11.812 / R4.490–R8.812 e faixa de pacotes | Fórmula demo documentada; freelancer/agency é aproximação explícita |
| Formulários | Campos e tópicos observados | Validação, sucesso/falha, rascunho em `sessionStorage`, arquivos só em preview local |
| Contato/WhatsApp/tel/e-mail/redes | Hrefs e números públicos | Guardião modal: nenhum envio, chamada, e-mail ou aba automática |
| Imersivo | Cena, timeline e calculadora de receita originais capturados | Mesmos assets autorizados; analytics removidos; badge de demo |
| Legal | Estrutura/tópicos públicos | Resumos locais não vinculantes; sem texto legal integral |

## 3. Jornadas e resultados (E2E — `docs/phase-2-test-results.json`)
**19/19 cenários obrigatórios passaram** no Chrome headless via Playwright sobre o build de produção, com auditoria por cenário de erros de página/console, requisições falhas, hosts externos e métodos não-GET.

| ID | Fluxo | Resultado | Evidência principal |
| --- | --- | --- | --- |
| E01 | `/` imersivo original, `/experience`, `/home` convencional, links e scroll restoration | PASS | raiz com 5 canvases; PACKAGES da raiz abre a página nova; marca do SPA leva a `/home`; scroll restaurado em ~700 px após round trip |
| E02 | `/experience` topo→fim, capítulos, calculadora, CTA/footer | PASS | overlays de works/calc/service ativos; texto final e footer presentes |
| E03 | Menus desktop/mobile, More, hamburger, foco, Escape, overflow, tema | PASS | skip link é primeiro Tab; menu mobile devolve foco; dark/light alternam |
| E04 | Card/copy de trabalho → `/work#tiny-homes-sa`, preview e domínio externo | PASS | âncora posiciona a seção; modal de saída não abre aba automática |
| E05 | 4 planos × monthly/yearly, ZAR/USD, query, fallback e histórico | PASS | `R499…R4,999` → `R5,489…R54,989`; `$548.90…$5,498.90`; URL/back consistentes |
| E06 | Validação do sign-up e agreement | PASS | erros por campo + sumário; checkout não abre; sem chamada de pagamento |
| E07 | Checkout demo: falha, cancelamento, sucesso, retry, recibo | PASS | `DEMO-PAY-…`; “Demo payment — no charge”; zero campos de cartão |
| E08 | Onboarding: plano pré-selecionado, skip, preview local, falha/retry/sucesso | PASS | `DEMO-ONB-…`; imagem via object URL; nada enviado |
| E09 | Calculadora de receita do imersivo | PASS | default R135.000/R11.250/4,5; mínimo R150/R13/0,1; máximo R12.000.000; intermediário R551.310/R45.943/11 |
| E10 | Calculadora de custo do site | PASS | 6 grupos; Standard→Growth→quote; share URL restaura inputs; botões de cópia |
| E11 | Contato e candidatura | PASS | validação, falha/retry, `DEMO-MSG-…` e `DEMO-APP-…`; CV só nome local |
| E12 | Blog, serviços, FAQ e artigos distintos | PASS | ≥24 cards, 21 slugs únicos; 4 grupos de FAQ; accordeon abre via teclado |
| E13 | Legal/privacy e retorno ao sign-up | PASS | rascunho de negócio/nome/e-mail/agreement preservado |
| E14 | Segurança de CTA externo | PASS | WhatsApp preview, tel/mailto bloqueados, domínio de projeto com modal e cancelamento |
| E15 | URLs diretas, reload e histórico | PASS | todas as 54 rotas retornam 200 com `h1` e `#main`; reload/histórico OK |
| E16 | Auditoria de manifesto/links e 404 útil | PASS | 0 links internos desconhecidos/placeholder; rota inexistente explica e oferece saída |
| E17 | Mobile 390/360, skip link, reduced motion/fallback | PASS | sem overflow em 9 páginas-chave; `prefers-reduced-motion` usa `no-3d`, conteúdo legível |
| E18 | Segurança/noindex/badge | PASS | `noindex, nofollow, noarchive` em todas as rotas; badge persistente; sem requests externos/mutantes |
| E19 | Regressão imersiva e performance | PASS | 5 canvases, sem `no-3d`, 3 s de scroll: 30–60 fps conforme carga do host headless, sem canvas vazado no SPA |

### Métricas de performance da última execução (E19)
- Ambiente: Chrome headless via Playwright, macOS Apple M4 Pro, viewport 1440×900, DPR 1; não é aparelho móvel real.
- Scroll linear de 3 s até `maxScroll` 31.229 px (headless): última execução **30,0 fps médios**, 91 frames, frame médio 33,33 ms, pior 33,4 ms (host com load average ~7,9).
- Execuções idênticas anteriores variaram entre 57 e 60 fps, com pico de 16,8–166,7 ms — a variação mostra o ruído do ambiente headless. O baseline headed da Fase 1 foi 120 fps/0 long tasks.
- Build de produção final: Vite 8.4.6; `index.html` (imersivo) 53,71 KB, `experience.html` 53,71 KB, `home.html` 1,57 KB, CSS próprio 71,36 KB (gzip 14,50 KB), JS próprio 202,96 KB (gzip 59,82 KB), polyfill 0,66 KB; assets públicos copiados de `public/`.

## 4. Limites de implementação e decisões
- Compra/checkout/onboarding/contato/candidaturas são **100% locais e em memória/sessionStorage**. Nenhum adapter tenta rede, e-mail, WhatsApp, pagamento ou upload.
- `normalizePlanId` aceita `full-house` (id confirmado no crawl) e o formulário aceita `billing=yearly`; o crawl só observou hrefs `billing=monthly`, então o valor anual é suportado por UI e validado, documentado como comportamento derivado.
- Formulários longos de onboarding foram agrupados em 16 seções; campos condicionais de SEO (Standard+), Growth e Full House aparecem conforme o plano. Alguns campos opcionais raros podem ter sido consolidados; a lista observada de 120 controles está em `research/measurements/phase2-crawl.json`.
- A calculadora de custo usa aproximações explícitas para freelancer/agency e faixas de builder não totalmente observáveis; os defaults e o package-fit reproduzem os números públicos observados.
- O crawl não exercitou submissão real, checkout real, dark mode persistido nem share-link da calculadora; esses comportamentos foram implementados como demo e testados localmente.

## 5. Pontos para revisão de Jordão
1. Revisar o texto autoral das páginas comerciais, guias e artigos (não é cópia do original; densidade e tópicos foram aproximados).
2. Confirmar se o cliente autoriza manter no repositório os assets/bundle original do `/experience` e os nomes de projetos/clientes; o restante do site é implementação própria.
3. Avaliar se a home convencional e páginas internas precisam de maior fidelidade visual pixel-a-pixel (o harness mede SSIM ~0,47; ver `phase-2-visual-report.md`).
4. Confirmar o destino dos CTAs externos e telefone/e-mail quando o site for hospedado (continuam em modo demo/guarda).
5. Confirmar que IA foi permitida no assessment antes de qualquer envio; nada foi enviado ao recrutador.
