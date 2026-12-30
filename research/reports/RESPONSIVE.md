# RESPONSIVE — matriz de viewports, breakpoints e adaptações

> Fase A, Gate A. Medições de E-010/E-020/E-022; capturas E-005–E-009; timeline E-011; reduced motion E-017.
> Todos os viewports foram emulados em Chrome 159 no macOS com DPR 1; **não** são aparelhos reais.

## 1. Matriz de perfis medidos

| Perfil | CSS viewport | Modo de navegação | Altura do header | H1 | Documento | `maxScroll` | `main` | Ledger | Outro (topo / altura) | Footer (topo / altura) | Captura |
| --- | --- | --- | ---: | --- | ---: | ---: | ---: | ---: | --- | --- | --- |
| desktop | 1440×900, DPR 1 | nav + rail + HUD | 120,5 px | 63,36 px | 32.149 | 31.249 | 25.030 | 5.949,0 | 30.979 / 1.170 | 31.847,5 / 301,5 | passo 2% (61 PNGs) |
| desktop-small | 1280×720, DPR 1 | nav + rail + HUD | 120,5 px | 56,32 px | 26.667 | 25.947 | 20.044 | 5.687,0 | 25.731 / 936 | 26.253 / 414 | passo 5% (21 PNGs) |
| tablet | 768×1024, DPR 1, touch emulado | header colapsado + hamburger | 90–91 px | 34 px | 38.862* | 37.838* | 28.464,7 | 8.611,2 | 37.075,9 / 1.024 | 38.099,9 / 761,8 | passo 5% (21 PNGs) |
| mobile | 390×844, DPR 1, touch emulado | header colapsado + hamburger | 90 px | 34 px | 37.160 | 36.316 | 23.478,7 | 12.017,8 | 35.496,6 / 844 | 36.340,6 / 819,6 | passo 2% (61 PNGs) |
| mobile-small | 360×800, DPR 1, touch emulado | header colapsado + hamburger | 90 px | 34 px | 36.331 | 35.531 | 22.260 | 12.432,6 | 34.692,6 / 800 | 35.492,6 / 838,1 | passo 5% (21 PNGs) |

\* Leitura canônica de `structure/tablet.json`: 38.861 / 37.837; o resize ao vivo arredondou 38.862 / 37.838 (1 px). A diferença é subpixel/arredondamento.
\* No desktop, o `footer` começa abaixo de `maxScroll` (topo 31.847,5 > 31.249), mas aparece no viewport final sobreposto à base do bloco final.

## 2. Breakpoints e navegação

- **observed (E-020):** a troca de navegação ocorre entre **768 px (colapsado)** e **769 px (expandido)**, confirmada por busca binária: em 768 px `headerNav display:none`, `.rail display:none`, `.hamburger display:flex`; em 769 px `headerNav display:flex`, `.rail display:flex`, `.hamburger display:none`. O news HUD acompanha o colapso (hidden ≤768).
- **Desktop ≥769 px:** nav central, CTA de WhatsApp à direita, rail de capítulos no canto inferior esquerdo, HUD de notícias no canto inferior direito. Header com padding 40×50.
- **≤768 px:** só marca + hamburger; header 90–91 px, padding 30×16; menu overlay dá acesso a 12 links principais + 5 links sociais/secundários (E-014).
- **Rail/news HUD:** `display:none` em ≤768 px. O rail não reaparece em 390/360.
- **Menu mobile:** ver `INTERACTIONS.md` §4; cobre a viewport com painel translúcido deslocado ~47 px da esquerda, blur/backdrop, scroll do body travado.
- **H1 fluido:** 63,36 px @1440; 48,4 px @1100; 45,056 px @1024; 34 px @≤768 (E-020).
- **Outros breakpoints internos** (ex.: quando o grid do ledger muda, quando o texto de serviço empilha) não foram mapeados em px exatos; `unknown`. Os grids medidos indicam a transição entre desktop-small (3 colunas) e tablet (2), e tablet (2) e mobile (1), mas o ponto exato de cada regra CSS não foi isolado.

## 3. Como os trilhos mudam de escala

- O comprimento de cada runway acompanha a altura do viewport, mas **não proporcionalmente** entre desktop e mobile. Exemplos (E-010):
  - `works`: 5.670 px em desktop 1440×900; 5.317 px em mobile 390×844 (altura semelhante em px, porém percentual de scroll muito menor no mobile: 14,6% vs 18,1%).
  - `mission`: 1.890 px desktop vs 1.772 px mobile.
  - `calc`: 2.340 px desktop vs 2.194 px mobile (≈2,6× a altura do viewport em ambos).
  - `vision`: 1.620 px desktop vs 1.519 px mobile.
  - `service`: 4.050 px desktop vs 3.798 px mobile.
- **Percentuais de capítulo mudam** porque o ledger e o footer crescem no mobile (ledger 5.949 px desktop → 12.018 px mobile; footer 301,5 px → 819,6 px). O ledger começa em `80,1%` no desktop e `64,7%` no mobile; a experiência 3D comprime-se nos primeiros ~65–80% no mobile (E-011/E-010).
- **Consequência para implementação (proposed):** a timeline não pode usar comprimentos fixos iguais em px nem percentuais globais iguais; usar trilhos por viewport/altura (tabela em `viewports.json`) e recalcular no resize.

## 4. Adaptações por capítulo (visual observado)

| Capítulo | Desktop ≥769 / 1280 | Tablet 768 / Mobile 390 / 360 |
| --- | --- | --- |
| Hero/KV | Marca e objeto 3D à direita; texto à esquerda; HUD e rail visíveis | Marca grande centralizada; texto ocupa a largura; sem HUD/rail; CTA em largura quase total; scroll hint central |
| Stakes / hero | Texto à esquerda, X/objeto à direita | Texto ocupa a largura; objeto fica atrás/abaixo; blocos empilhados |
| Works | Texto à esquerda (x≈60, largura ~537), painel/objeto à direita; 7 itens | Texto no topo, painel/objeto como fundo escurecido abaixo; itens mais compactos; ordem/tempos diferentes |
| Position Zero | Painel largo, três linhas alinhadas à direita, frase no rodapé | Painel em coluna; linhas 15 px; frase abaixo; menos espaço em branco |
| Calculadora | Cartão em duas colunas (campos à esquerda? ver E-012: inner 560 px), total anual grande | Cartão em coluna única; título 19 px; total 30 px; ranges ocupam largura |
| First 90 days | 3 colunas (340 px cada, gap 40) | 1 coluna (tablet 691 px; mobile 351/324 px), gap 24; blocos empilhados |
| Serviços | Itens com painel 3D à direita; camada azul/02 | Texto e painel empilhados; mesma ordem 01→02; entra/sai mais cedo em % |
| Cognexa | Cartão horizontal com conteúdo à esquerda e rótulos à direita | Cartão vertical; rótulos embaixo; kicker em 13 px |
| Ledger | Grid de 3 colunas (6 itens = 3×2), 4 colunas para indústrias, stats 4 colunas, footer 4 colunas (flex) | 2 colunas no tablet, 1 coluna no mobile; stats 2 colunas; footer em coluna |
| Outro / footer | Oferta à esquerda, X luminoso à direita; footer em 4 colunas | Oferta no topo, X abaixo; footer em blocos; altura do footer cresce ~2,7× |

## 5. Grades medidas (E-022)

| Container | Desktop (1440/1280) | Tablet 768 | Mobile 390 | Mobile-small 360 |
| --- | --- | --- | --- | --- |
| `.ledger__grid` | 3 colunas × 338,664 px, gap 32 | 2 × 329,6 px, gap 32 | 1 × 343,2 px, gap 32 | 1 × 316,8 px, gap 32 |
| `.ledger__grid--6` | 3 colunas (2 linhas) | 2 colunas (3 linhas) | 1 coluna (6 linhas) | 1 coluna (6 linhas) |
| `.ledger__grid--4` | 4 × 246 px | 2 × 329,6 px | 1 × 343,2 px | 1 × 316,8 px |
| `.ledger-stat` | 4 × 249 px, gap 28 | 2 × 331,6 px, gap 28 | 2 × 157,6 px, gap 28 | 2 × 144,4 px, gap 28 |
| `.mv__cols` | 3 × 340 px, gap 40 | 1 × 691,2 px, gap 24 | 1 × 351 px, gap 24 | 1 × 324 px, gap 24 |
| `.footer__top` | flex row, gap 40 | flex column, gap 34 | flex column, gap 34 | flex column, gap 34 |
| `.calc__fields` | block (campos em coluna; layout desktop medido em 560 px) | block | block | block |

- O ledger usa largura útil ~1080 px no desktop (3×338,664 + 2×32), 691,2 px no tablet (5% de margem) e 343,2 / 316,8 px no mobile (6% de margem).
- Ajustes de tipografia acompanham o breakpoint: H2 de ledger 48 px → 26 px; H2 de trabalho 40 px → 30 px; H2 de serviço 43,2 → 40 px; total da calculadora 48 → 30 px; H2 do CTA final 41,76 → 28 px.

## 6. Conteúdo que muda de posição/ordem

- **Não** foi observada reordenação do conteúdo principal no mobile; a ordem de rolagem é a mesma (hero → stakes → works → Position Zero → calculator → 90 days → services → Cognexa → ledger → CTA/footer). O que muda é a **duração relativa** de cada capítulo e a composição (coluna única, menos overlay lateral).
- O canvas/objeto 3D muda de escala/enquadramento para caber em 390/360; a marca XERO é proporcionalmente maior no mobile.
- O bloco de notícias (news HUD) não aparece no mobile; a informação de blog continua no ledger (Latest posts).
- O menu mobile acrescenta itens (“Home”, “How we work”, “Web Development”, “SEO”, “Something more?”, “Ads”) que não estão na barra desktop (que tem Packages, Blog, Work, About, Cognexa).

## 7. Reduced motion (observed, E-017)

- Em `prefers-reduced-motion: reduce`, o layout desktop colapsa as 12 runways para altura 0 e transforma as camadas em fluxo normal: `.works-layer` vira bloco relativo em y=1522 (altura 1.849), `.mv--mission` em y=3370, `.calc` em y=4063, `.mv--vision` em y=4983, `.service-layer` em y=5624, `.cognexa` em y=6437, `.ledger` em y=6858, `.outro` em y=12564, footer em y=13433; documento 13.734 px.
- Sem Lenis, sem canvas WebGL principal nem `binary-trail`; wheel nativo (delta 600 → y=600); rail display none; `loading` hidden.
- **unknown:** reduced motion em mobile/tablet e em dispositivos reais; a implementação deve estender o fallback linear a todos os breakpoints (proposed).

## 8. Lacunas e propostas

- **Lacunas:** DPR 2/3 real, iOS Safari (safe-area, dynamic viewport, touch), Android Chrome, orientação paisagem, fontes do sistema, zoom 200%, contraste em modo de alto contraste e leitores de tela não foram testados.
- **Propostas:** layout fluido com `clamp()` para display e breakpoint estrutural em 768 px (para manter a troca de navegação observada); fallback de canvas/qualidade por DPR e `prefers-reduced-motion`; safe-area com `env(safe-area-inset-*)`; testar no mínimo iPhone real + Android real antes do deploy; capturar novamente o original em DPR 2/3 apenas se o recrutador permitir e sem reutilizar assets.
- **Não copiar:** os breakpoints e os nomes de classe acima descrevem o original; a implementação deve usar CSS próprio com os mesmos comportamentos observáveis.

## 9. Evidências

- Perfis e alturas: E-010 (`viewports.json`).
- Breakpoint 768/769: E-020 (`breakpoints.json`).
- Grades: E-022 (`grids.json`).
- Capturas: E-005–E-009.
- Timeline: E-011 (`chapters.json`).
- Reduced motion: E-017.
