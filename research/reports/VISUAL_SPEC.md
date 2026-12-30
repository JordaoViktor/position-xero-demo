# VISUAL_SPEC — sistema visual observado

> Base: capturas desktop/mobile e medições computadas em E-003, E-005–E-013, E-016, E-019.
> Cores em `rgb()`/hex são valores computados; medidas em px CSS; DPR 1.
> `observed` = visto/medido; `inferred` = leitura sustentada; `unknown` = não medido; `proposed` = decisão futura.
> Nomes de classes da referência aparecem apenas como rótulos de evidência; a implementação deve usar nomenclatura e CSS próprios.

## 1. Fundamentos

### 1.1 Paleta observada (E-012, E-016, amostras de pixel das capturas)

| Token descritivo | Valor | Uso observado |
| --- | --- | --- |
| Fundo escuro | `#05070A` (`rgb(5, 7, 10)`) | `html`, `body`, ledger, header transparente sobre o fundo |
| Texto primário | `#F2F5F7` (`rgb(242, 245, 247)`) | títulos, nav ativa, texto sobre escuro |
| Texto suave | `#D6DDE3` (`rgb(214, 221, 227)`) | parágrafos de apoio, descrições, hint de scroll |
| Texto muted | `#A3AEB8` (`rgb(163, 174, 184)`) | links de nav em repouso, textos secundários |
| Texto dim | `#74818C` (`rgb(116, 129, 140)`) | rods, labels e metadados |
| Ciano de destaque | `#2EE6FF` (`rgb(46, 230, 255)`) | foco, kicker, skip link, acentos de luz |
| Laranja de ação | `#FF6A1F` (`rgb(255, 106, 31)`) | CTA primário, label de seção, nota da calculadora, setas |
| Texto sobre claro | `#10161C` (`rgb(16, 22, 28)`) | títulos e valores sobre painel branco |
| Texto secundário sobre claro | `#46525C` (`rgb(70, 82, 92)`) | rótulos e textos da calculadora/seções claras |
| Painel claro | `#FFFFFF`, com bordas/ambient `#F2FFFF`/`#F0FEFF` | cartões e painéis das seções claras; centro medido branco puro |
| Transição verde-água (mobile) | faixa `#BBFDE1`–`#E5FEFF` em 45% | lavagem luminosa entre “90 days” e serviços |

**Regras observadas de contraste:** a página alterna blocos escuros e claros por transição de overlay e o header troca de tema junto: sobre escuro, wordmark `#F2F5F7` e nav `#A3AEB8`; sobre os painéis claros (ex.: 34%, 42% e 48% no desktop; 34% no mobile), o wordmark fica `#05070A`, a nav fica `rgba(5, 7, 10, 0.55)` e o texto do CTA de WhatsApp fica `#05070A` (E-005/E-006, estado capturado em `progress-desktop-2.json`/`progress-mobile-2.json`). **unknown:** o instante exato de troca e a implementação (classe/tema por progresso). Tokens semânticos internos não foram expostos; as cores acima são valores computados.

### 1.2 Tipografia observada (E-012, E-003, E-010)

| Papel | Desktop 1440 | Mobile 390 | Fonte / peso / tracking |
| --- | --- | --- | --- |
| H1 hero (`hero__claim`) | 63,36 / 64,63 px | 34 / 34,68 px | Archivo 700; -1,2672 px desktop; -0,68 px mobile |
| Stakes (`stakes__line`) | 30,24 / 39,31 px | 21 / 27,3 px | Archivo 600; -0,4536 px / -0,315 px |
| Título de trabalho | 40 / 40 px | 30 / 30 px | Archivo 600; -0,6 px / -0,45 px |
| Título de serviço | 43,2 / 45,36 px | 40 / 42 px | Archivo 700; -0,864 px / -0,8 px |
| Título de ledger | 48 / 51,84 px | 26 / 28,08 px | Archivo 700; -0,96 px / -0,52 px |
| Linhas de Position Zero | 28,8 / 43,2 px | 15 / 22,5 px | Archivo 700; -0,288 px / -0,15 px |
| Título da calculadora | 26 / 28,6 px | 19 / 20,9 px | Archivo 700; -0,52 px / -0,38 px |
| Total anual | 48 / 48 px | 30 / 30 px | Archivo 700; -1,44 px / -0,9 px |
| Valores dos sliders | 22 px | 17 px | Archivo 700; -0,44 px / -0,34 px |
| Título do CTA final | 41,76 / 44,27 px | 28 / 29,68 px | Archivo 700; -0,8352 px / -0,56 px |
| Corpo padrão | 16 px | 16 px | Inter 400 |
| Hero sub | 15 / 25,5 px | 15 / 25,5 px | Inter 400 |
| Hero define | 13 / 22,1 px | 15 / 25,5 px | Inter 400 |
| Descrição de trabalho | 14 / 22,4 px | 14 / 22,4 px | Inter 400; 0,07 px |
| Descrição de serviço | 15 / 26,25 px | 15 / 26,25 px | Inter 400; 0,075 px |
| Lede de ledger | 15 / 27 px | 15 / 27 px | Inter 400 |
| Estatística (`dt`) | 38 px | 26 px | Archivo 700 |
| Kicker/eyebrow | 10 px, tracking 2,2–3,36 px | 13 px, tracking 1,56–3,64 px | IBM Plex Mono 400/700, uppercase |
| Label do rail | 9 px, tracking 1,98 px | oculto | IBM Plex Mono 400 |
| Botão primário | 12 px, tracking 1,92 px | 14 px, tracking 1,12 px | IBM Plex Mono 400 |
| Subresultado da calculadora | 11 px, tracking 1,1 px | 13 px, tracking 0,52 px | IBM Plex Mono 400 |
| Nota da calculadora | 9 / 16,65 px | 13 / 18,85 px | IBM Plex Mono 400 (desktop) / Inter 400 (mobile) |
| Footer links | 14 px | 14 px | IBM Plex Mono 400 |

- **observed:** as três famílias declaradas/computadas são `Archivo`, `Inter` e `IBM Plex Mono`; os arquivos WOFF2 carregados pelo REA são Archivo 600/700, Inter 200/300/500/600 e IBM Plex Mono 300/400 (E-002).
- **observed:** a escala do H1 é fluida no desktop (63,36 px em 1440; 48,4 px em 1100; 45,056 px em 1024) e fixa em 34 px para ≤768 px (E-020, E-010).
- **proposed:** auto-hospedar as três famílias via fontes oficiais OFL, usando os pesos observados; não baixar os WOFF2 da referência.

### 1.3 Botões, links e foco

| Estado | Ação primária (`hero__cta`) | Nav/links |
| --- | --- | --- |
| Repouso | fundo `#FF6A1F`, texto `#05070A`, pill `border-radius: 999px`, padding 14×26 px | nav `#A3AEB8`; link de marca `#F2F5F7` |
| Hover observado | fundo muda para `#F2F5F7`, texto escuro permanece; `transform: none` (E-014) | link muda de `#A3AEB8` para `#F2F5F7` |
| Foco | outline `2px solid #2EE6FF`, offset `3px` (Tab 1–7; E-014) | mesmo outline ciano |
| Skip link | aparece em `top:6px`, fundo ciano, texto escuro, IBM Plex Mono 12 px, padding 10×16 | — |
| Links de texto | `works-more a` e `calc__cta-link` em mono, sublinhado/underline offset; CTA da calculadora em laranja | `calc__note-link` discreto no texto da nota |

- **observed:** o CTA de WhatsApp no header desktop fica à direita, pill laranja, e muda para claro no hover.
- **inferred:** o foco ciano é o tratamento global de foco; validar em menu móvel e sliders na implementação (os controles nativos de range têm foco próprio do browser, não medido isoladamente).

## 2. Shell global e navegação

### 2.1 Header (E-010, E-012, E-018, E-020)

- **Desktop ≥769 px:** `position: fixed; z-index: 99; height: 120,5 px` em 1440 (121 px em 1100/1024); padding `40px 50px`; display flex. Fundo transparente. Esquerda: marca “X” + `POSITION XERO` (Archivo 700, 17 px, tracking 1,02 px no logotipo, dentro de link de 182×19 px). Centro: `PACKAGES BLOG WORK ABOUT COGNEXA` em IBM Plex Mono ~11 px, uppercase, tracking 1,76 px, cor `#A3AEB8` no escuro / `rgba(5,7,10,0.55)` no claro. Direita: CTA pill de WhatsApp (`127×41 px` em 1440), que mantém fundo laranja e texto escuro nos dois temas. **Tema:** o header muda de claro-para-escuro conforme o capítulo (wordmark e CTA passam a `#05070A` sobre painéis claros), observado em 34/42/48% desktop e 34% mobile.
- **Tablet/mobile ≤768 px:** nav desktop e CTA somem; header `height: 90 px` (91 px em tablet 768), padding `30px 16px`; logo à esquerda e botão hamburger `44×44 px` à direita (`aria-label="Open menu"` ↔ `Close menu`, `aria-expanded=false/true`).
- **observado (E-020):** a troca nav desktop → hamburger acontece exatamente entre **768 px (colapsado)** e **769 px (expandido)**; rail e news HUD acompanham o colapso.
- **unknown:** posição exata do logo em outros viewports, comportamento em `env(safe-area-inset-*)` e iOS real.

### 2.2 Menu lateral móvel (E-014, E-018)

- Overlay `position: fixed; inset: 0; z-index: 999; visibility: hidden/visible`; aberto cobre a viewport, mas o painel escuro translúcido começa ~47 px à esquerda (faixa estreita do hero aparece atrás); backdrop com blur/escurecimento.
- Mantém logo no topo e troca hamburger por X; lista vertical de 12 links principais (Home, Packages, How we work, Web Development, SEO, Something more?, Ads, Blog, Work, About, Cognexa, WhatsApp us), depois Blog, Instagram, Facebook, TikTok, LinkedIn.
- **observed:** abrir → `body { overflow: hidden }`; roda com menu aberto não altera `scrollY`; Escape fecha; segundo toque no hamburger fecha; `aria-expanded` muda; foco permanece em `BODY` ao abrir (não há foco programático observado no primeiro instante).
- **inferred:** o menu é modal visual, mas o comportamento de foco não implementa focus trap aparente; o rebuild deve melhorar acessibilidade sem alterar o visual (proposta: focar primeiro link/fechar, prender Tab, devolver foco ao botão).

### 2.3 Rail de capítulos e HUD de notícias

- **Desktop:** `.rail` fixo em `left: 48–58 px`, `bottom` ~791/839 px (depende do viewport), `z-index: 100`, display flex; itens `DEMAND`, `PROOF`, `POSITION ZERO`, `CALCULATOR`, `METHOD`, `SERVICES` em IBM Plex Mono 9 px, tracking 1,98 px. Aparece a partir de ~0,5% do scroll e some em ~67,5% desktop (E-011). No mobile/tablet `display:none`.
- **News HUD:** desktop, `360×275,7 px`, `left≈1022`, `top≈594` em 1440, fundo `rgba(5,7,10,0.78)`, padding 16, raio 2, z-index 100; três itens de notícias com data e link; visível apenas no estado inicial (0–~1%). Oculto em ≤768 px.
- **Scroll hint:** fixo inferior central; IBM Plex Mono uppercase, 11 px/2,42 px no desktop, 13 px/2,34 px no mobile; visível só no início (0–1,5%).
- **KV intro:** bloco fixo à esquerda inferior (desktop `480×212` em x≈58/y≈642; mobile `343×238` em x=23,4/y=505), com kicker, título branco/ciano, parágrafo e CTA; visível só no estado 0–0,5% (em 0,5% já está em fade).

## 3. Layout, grades e espaçamento (E-010, E-012)

- **Margens laterais:** desktop `72 px` nas seções de ledger e overlays de conteúdo (5% de 1440); mobile `23,4 px` (6% de 390); tablet `38,4 px` (5% de 768). A `runway` ocupa 100% da largura, mas o conteúdo textual usa inset lateral.
- **Header:** 120,5 px desktop / 90–91 px ≤768.
- **Ledger:** padding `126px 72px 90px` no desktop; `84,4px 23,4px 67,52px` no mobile. Fundo sólido `#05070A`, z-index 6. Largura útil: 1296 px desktop / 343,2 px mobile / 691,2 px tablet.
- **Outro:** bloco final de 1170 px de altura no desktop 1440, 936 px em 1280×720, 1024 px em tablet, 844 px mobile, 800 px mobile-small; `footer` fica na base (em 1440 o topo do footer em 31847,5 px, altura 301,5 px, doc 32149 px). O canvas de glow/lottie ocupa a viewport nesse bloco.
- **Footer:** no desktop `padding: 50px 0 26px`, links em 4 colunas; copyright em IBM Plex Mono 13 px, tracking 2,86 px, cor dim. No mobile vira blocos empilhados e quebra de linha.
- **Conteúdo textual animado (overlays fixos):** quase todo posicionado à esquerda com inset 60–72 px no desktop; no mobile inset 23,4 px. O `works-item` desktop tem info em `x=60, y=170` e largura ~537 px, deixando a metade direita para o visual 3D.
- **Layering:** ver `STACK.md` §4; a ordem relativa observada é: fundo/canvas → conteúdo/ledger/outro → `.calc` z8 → `main` z10 → overlays z20 → header/rail/hud z99–100 → menu z999 → loading z9999 → skip link z10001.

## 4. Inventário de capítulos visuais

### 4.1 Abertura / KV (0–~3,5%)

- Marca XERO em blocos brancos com textura/desgaste no centro-esquerda, emblema X, grade de corredor industrial ao fundo, brilho azulado; no mobile a marca fica centralizada e maior em relação à largura.
- Estado 0% (`kv-intro`): “SPECIALISTS IN” (mono, ciano/laranja), “Web design” branco + “and SEO.” ciano, parágrafo, CTA laranja “See the packages”, scroll hint.
- Estado 0,5–3,5% (`hero-layer`): headline H1 “Web design and SEO for South African businesses” em 2–3 linhas, subheadline, três serviços em mono (WEB DEVELOPMENT / SEARCH & AI VISIBILITY / LEAD SYSTEMS), definição de position zero, CTA laranja “Your website built free: see the packages”. No desktop, texto à esquerda e objeto cromado à direita.
- **unknown:** a marca XERO inicial é renderizada por WebGL, DOM ou Canvas 2D? Visualmente faz parte da cena; a camada exata não foi isolada sem source.

### 4.2 Demanda / stakes e entrada de Works

- Stakes: três frases grandes à esquerda + kicker ciano “POSITION ZERO IS WHERE THAT DECISION GETS MADE”; objeto X cromado/facetado à direita (ou abaixo/oculto no mobile).
- Fundo de tipografia WORKS repetida em perspectiva, roxo/azul; objeto radial metálico claro em 8% (desktop) abre a galeria.
- **observed:** no desktop 8% já mostra “SELECTED WORK” no canto inferior esquerdo; no mobile a entrada de Works ocorre antes em percentual (6,5%) e em 8% já aparece o primeiro item (Cognexa).

### 4.3 Selected work (7 itens)

Cada item usa o mesmo bloco de informação: linha de resultado (mono/pequena), título H2/link, descrição curta, 3 tags em pills. O visual de fundo é específico de cada projeto:

| # | Projeto | Rótulo de resultado | Paleta/visual aparente |
| --- | --- | --- | --- |
| 0 | Cognexa | AI systems · AUTOMATION + CUSTOM BUILDS | preto, azul elétrico/ciano, UI de automação |
| 1 | Tiny Homes SA | Online quotes · CONFIGURATOR + PAID SEARCH | interiores escuros, luz âmbar, madeira/casa |
| 2 | Otaku Kulture | Online orders · STORE + SOCIAL DEMAND | rosa/roxo neon, merch/anime, alto contraste |
| 3 | Cajee Botes | WhatsApp bookings · LOCAL SEO + BOOKING | azul/roxo, composição clínica/abstrata |
| 4 | Vital Socks | Online store · CUSTOM SHOPIFY + SEO | azul vibrante, tipografia VITAL grande |
| 5 | Austek Engineering | Quote requests · INDUSTRIAL SITE + LOCAL SEO | aço escuro, azul metálico, objeto industrial |
| 6 | Peak Leads | Booked calls · 3D SITE + SEO | preto/azul, UI escura, grande “02” em transição |

- **observed:** os três primeiros itens aparecem em 10/12/14% (desktop) e 10/12/14% (mobile), mas os intervalos exatos de opacidade estão em `chapters.json`.
- **observed:** os visuais públicos de trabalhos/KV/serviços são proprietários e não podem ser reutilizados. O REA listou 10 imagens WebP first-party (6 com nomes de trabalhos, KV, `cognexa-reel` e 2 de serviço); Tiny Homes SA aparece nas capturas, mas seu arquivo não constava no inventário pós-anexo do REA (provável lazy-load fora da janela). O rebuild precisa de visuais autorais equivalentes em composição/paleta, sem copiar as imagens.

### 4.4 Transição X → Position Zero

- X gigante de lâminas/prismas metálicos, feixes diagonais e luz âmbar; depois uma cunha branca desloca o quadro escuro para fora.
- **observed:** a transição dura ~3–4% do scroll (desktop 28,8–32,9%; mobile 23,3–26,5%).
- **inferred:** o wipe é uma combinação de geometria 3D + máscara/clip DOM; a técnica exata é unknown.

### 4.5 Position Zero (painel branco)

- Fundo branco, grade de pontos finos e cruzetas nos cantos/centro; glow ciano muito claro nas bordas; wordmark **POSITION ZERO** desenhado em SVG (não é só texto HTML; há `span.visually-hidden` para leitor).
- Três linhas numeradas, alinhadas à direita no desktop (03/02/01), em Archivo 700 28,8 px/43,2 px; no mobile empilham, 15 px, e o painel fica mais compacto.
- Frase inferior esquerda em Inter 13,5 px/21,6 px `#3A454F` (“Position zero is the answer above the answers…”), com opacidade controlada.
- **observed:** a camada ativa começa em ~30,5% e termina em ~40% no desktop; no mobile ~24,5–32,5%.

### 4.6 Calculadora

- Overlay fixo `.calc` com fundo claro e cartão central; desktop conteúdo útil em `x=440..1000` (560 px de largura), padding do overlay `128px 0 45px`; mobile em coluna, padding `62px 0 18px`.
- Cartão: kicker laranja “FREE TOOL”; título Archivo 700 26/19 px; descrição; 3 campos com label, output grande e range; bloco de resultado com total anual em 48/30 px, label e subresultado mono; nota em letra pequena; CTA laranja.
- Cores do cartão: texto `#10161C`; secundário `#46525C`; subresultado/nota com alfa 0.55/0.48; superfície visual branca com ambient ciano (`#F0FEFF`/`#F2FFFF`). Não há `background-color` computado no `.calc__inner` (transparente); o branco vem de camada/artefato visual em pseudo-elemento/canvas [unknown].
- **observed:** faixa ativa ~39,5–47,5% desktop; ~32–38,5% mobile; nenhum submit, apenas `input`/`change`.

### 4.7 The first 90 days

- Painel branco com mesmas marcas de registro; wordmark THE FIRST 90 DAYS em SVG; 3 colunas com rótulos mono “01 / AUDIT”, “02 / BUILD”, “03 / COMPOUND” e parágrafos; frase inferior “Written down before you sign. No twelve-month lock-in.”.
- Saída: lavagem ciano/branco (desktop) ou campo verde-água (mobile 45%), com grid/linhas brilhantes; depois escurece.
- Faixa ativa ~46,5–52,5% desktop / ~38–42,5% mobile.

### 4.8 Serviços

- Fundo escuro, grade/lâminas e painéis de UI/código; item 01 `01 / WEB DEVELOPMENT` → “Websites built for leads” (Archivo 700 43,2/40 px); item 02 `02 / AI + TRADITIONAL SEO` → “Search & AI visibility”.
- Cada item tem descrição (Inter 15/26,25) e linha “EN” em IBM Plex Mono 10/13 px, tracking 2,2/1,04 px, cor dim.
- Depois do item 02, a cena vira azul profundo com um grande “02” e transição para Cognexa.
- Faixas: item 01 ~59,5–64% desktop / 46,5–52% mobile; item 02 ~64–68,5% / 52–55,5%; camada de serviço permanece até ~77% / 62% (transição azul).

### 4.9 Cognexa

- Cartão escuro emoldurado por linhas finas e cruzetas nos quatro cantos; kicker ciano “WHERE OUR AI SEARCH WORK COMES FROM”; wordmark Cognexa grande com X; texto à esquerda; link/domínio; três rótulos mono à direita (AUTOMATION / AI SEARCH OPTIMISATION / CUSTOM AI BUILDS).
- Ativo ~73–77% desktop / 59–62% mobile; fade para preto em ~78% / 63%.
- **observed:** o cartão todo é DOM/CSS sobre canvas escuro; a palavra gigante tem SVG/wordmark próprio.

### 4.10 Ledger escuro

8 subseções em fluxo normal (ordem): Founders & open-book stats; “Where the leads go missing” (3 cards numerados); “The website and the search come first” (grid de 6 serviços); “Why businesses work with us” (3 razões); “Up and running in 3 steps” (3 passos); “Industries we serve” (4 cards); “Where we work” (6 mercados); “Latest posts” (3 cards com thumbnail).

- Labels de seção em IBM Plex Mono ~12/13 px, uppercase, tracking 3,36/3,64 px, laranja.
- Títulos de seção Archivo 700 48/26 px; lede Inter 15/27 px; corpo em cards Inter 15 px; estatísticas `dt` Archivo 700 38/26 px.
- Imagens observadas: retrato dos fundadores (320×573 px) e três thumbnails de blog (336,66×176,74 px no desktop; 341,2×179,13 px no mobile). Todas proprietárias.
- **observed:** não há animação de câmera dedicada; o ledger tem fundo sólido e fica sobre o canvas.

### 4.11 CTA final e footer

- CTA final à esquerda: headline branca “Your free website, built in code.”; texto “We build it free, then from $49.90 a month to host it…” (preço em USD observado); botão laranja “See the packages”; telefone `+27 66 241 2155`; linha final em mono “CENTURION, GAUTENG · WE REPLY WITHIN 24 HOURS”.
- À direita: X luminoso grande com halo ciano/azul, reflexo no piso e duas camadas canvas (`outro__glow`, `outro__lottie`); SVG `#outro-mark` com polígono.
- Footer: 4 colunas no desktop; links de páginas, contato/redes, política/termos; copyright “© 2026 POSITION XERO · CENTURION, GAUTENG, SOUTH AFRICA”.

## 5. Estados visuais e microinterações observadas

- **Menu mobile:** overlay escuro translúcido + blur; lista com traços à esquerda; links grandes claros; rodapé social menor; logo branco e X; `visibility` alterna sem transição de opacidade detectada no snapshot (opacidade 1 em ambos).
- **Header:** hover de nav e CTA medido em E-014; foco ciano 2 px; skip link funcional para `#main`.
- **Calculadora:** sliders nativos com track customizado; mudança de valores atualiza três outputs e o total em tempo real; nenhuma submissão de formulário; link de nota e CTA são âncoras.
- **Loader:** véu escuro com canvas de loading e texto acessível “Web development & SEO for service businesses.” (elemento oculto); em reload já visto, fade de ~0,3 s; fechamento em ≈1,22 s.
- **Reduced motion (observed, E-017):** sem Lenis e sem canvas WebGL principal; as 12 runways colapsam para altura 0; as camadas viram blocos em fluxo normal (`works-layer` relative, `mission` relative, `calc` relative, `service` relative, `cognexa` relative), com `main` em `y=1522` e ledger/outro empilhados; `rail` display none; roda usa scroll nativo. **proposed:** reproduzir um fallback linear acessível equivalente, com conteúdo e calculadora funcionais.

## 6. O que permanece desconhecido nesta especificação visual

- Shaders, pós-processamento, parâmetros de materiais, texturas e modelos originais (não inspecionados por política).
- Se cada visual de projeto é geometria 3D, plano texturizado ou composto híbrido; direção exata de câmera vs objeto.
- Comportamento em DPR 2/3 real, iOS Safari, Android Chrome, notch/safe-area e orientação paisagem.
- Detalhes de transição em hover/focus de links de texto e sliders (apenas o estado de foco global e hover de header foi medido).
- Aparência e animação do loader em carregamento frio (o teste de reload ocorreu com `px-intro-seen` já presente; o `px-intro-seen` foi observado em `sessionStorage`).

## 7. Evidências principais

- Matrizes visuais: E-005 (desktop), E-006 (mobile), E-007–E-009 (demais viewports).
- Estrutura e estilos: E-010, E-012, E-013.
- Timeline e interações: E-011, E-014, E-015.
- Conteúdo/textos: E-019.
