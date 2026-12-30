# INTERACTIONS — inventário funcional observado

> Fase A, Gate A. Todos os testes foram feitos em Chrome isolado 159, DPR 1, sem contar com cookies/credenciais, sem submeter formulários e sem clicar em links que sairiam da página de referência.
> `observed` = medido; `inferred` = leitura; `proposed` = decisão para o rebuild; `unknown` = não testado/determinado.
> Evidências: E-005–E-006 (capturas), E-010 (controles/estrutura), E-011 (timeline), E-014 (testes de interação), E-015 (roda + calculadora), E-019 (conteúdo).

## 1. Inventário de controles (desktop, E-010)

- **98 controles no DOM:** 94 `<a href>`, 3 `<input type="range">`, 1 `<button>` (hamburger; oculto no desktop).
- **Distribuição:** 75 fora de `<section>` (header, camadas fixas, overlay/calculadora, outro, footer) e 23 em `ledger__section`.
- **Links:** 42 `href` únicos; por categoria: 74 same-origin/internos, 14 externos, 3 `https://wa.me`, 2 `tel:`, 1 âncora `#main`.
- **Nenhum `<form>`, `<select>`, `<textarea>` ou input textual** foi observado. A calculadora usa somente três ranges nativos com listeners de `input`/`change`.
- **No mobile:** nav desktop oculta; hamburger visível. O menu aberto expõe 17 links (12 principais + 5 secundários/redes).

## 2. Catálogo de interações

| ID | Elemento/ação | Comportamento observado | Evidência | Classificação |
| --- | --- | --- | --- | --- |
| `skip-link` | Primeiro Tab no desktop | Foco vai para “Skip to content” (`#main`), aparece no topo (y=6, 140×36), fundo ciano e outline 2px ciano offset 3 | E-014 | observed |
| `keyboard-tab` | Tab 1–7 no desktop | Ordem: Skip → POSITION XERO → PACKAGES → BLOG → WORK → ABOUT → COGNEXA; todos com outline `solid 2px rgb(46,230,255)`, offset 3px | E-014 | observed |
| `header-nav-hover` | Hover em PACKAGES | Cor muda de `#A3AEB8` para `#F2F5F7`; sem mudança de background/transform | E-014 | observed |
| `header-cta-hover` | Hover no CTA de WhatsApp | Fundo laranja→`#F2F5F7`; texto segue escuro; `transform:none` | E-014 | observed |
| `scroll-wheel` | Roda para baixo/cima | Scroll suavizado pelo Lenis; ver `SCROLL_TIMELINE.md` §1; reversível | E-015 | observed |
| `rapid-wheel` | 8 eventos de roda em 35 ms | Sem travamento; alvo final consistente em 13.060 px no desktop | E-015 | observed (mecanismo de snap inferred) |
| `touch-swipe` | Swipe 400 px para cima no mobile | Scroll acompanha o dedo (≈1:1); após soltar, +50 px e sem inércia detectável; y final 385 | E-014 | observed (emulado) |
| `reverse-jump` | 50%→80%→50% por saltos programáticos | Opacidades das camadas em 50% idênticas às da ida (paridade `true`) | E-014 | observed |
| `mobile-menu-open` | Toque/clique no hamburger | `side-menu` visibility hidden→visible; `aria-expanded=false→true`; `aria-label=Close menu`; body overflow hidden; foco permanece em BODY | E-014, E-018 | observed |
| `mobile-menu-scroll-lock` | Roda com menu aberto | `scrollY` permanece 0 | E-014 | observed |
| `mobile-menu-close-escape` | Escape com menu aberto | Menu volta a `visibility:hidden`; `aria-expanded=false`; body scroll destravado | E-014 | observed |
| `mobile-menu-close-button` | Segundo clique/toque no hamburger | Fecha; retorna label “Open menu” | E-014 | observed |
| `calc-worth` | Slider de valor do cliente | Range nativo 250–20.000, step 250, default 2.500 | E-010, E-015 | observed |
| `calc-leads` | Slider de leads qualificados/mês | Range 5–100, step 1, default 30 | E-010, E-015 | observed |
| `calc-close` | Slider de taxa de fechamento | Range 1–50%, step 1, default 15 | E-010, E-015 | observed |
| `calc-keyboard` | Teclado no slider de leads | ArrowRight 30→31; End→100; Home→5; ArrowLeft em 5 permanece 5; `scrollY` não salta enquanto o slider focado está visível | E-015 | observed |
| `calc-note-link` | Link “how to count your enquiries” | `href=/blog/conversion-tracking-for-lead-generation` | E-010, E-013 | observed (clique não exercitado) |
| `calc-cta-link` | “Talk through your numbers →” | `href=/contact`; cor laranja, mono, underline offset | E-010, E-013 | observed (clique não exercitado) |
| `works-item-link` | Título de cada trabalho | `href=/work#cognexa`, `#tiny-homes-sa`, `#otaku-kulture`, `#cajee-botes`, `#vital-socks`, `#austek-engineering`, `#peak-leads` | E-010, E-013 | observed (clique não exercitado) |
| `selected-work-link` | “SELECTED WORK” | `href=/work` | E-010, E-013 | observed |
| `cognexa-link` | Marca/logo Cognexa | `href=https://www.cognexa.co.za` (e `/` na versão do ledger) | E-010, E-013 | observed |
| `outro-cta-phone` | CTA/telefone final | “See the packages” → `/packages`; telefone → `tel:+27662412155` | E-010, E-013 | observed |
| `ledger-links` | Cards/CTAs do ledger | Links internos e externos (`SEOptimer`, `wa.me`, etc.) conforme inventário de conteúdo | E-010, E-019 | observed (cliques não exercitados) |
| `footer-links` | Footer | Links internos, `tel:`, redes sociais externas, política/termos | E-010, E-019 | observed |
| `live-resize` | 1440×900 → 1280×720 com scroll ativo | Layout/alturas recalculados; ver `SCROLL_TIMELINE.md` §1.4 | E-014 | observed |
| `loader` | Reload com intro já vista | Ver §5 | E-014 | observed |
| `reduced-motion` | `prefers-reduced-motion: reduce` | Sem Lenis, sem canvas WebGL principal, conteúdo em fluxo linear; wheel nativo | E-017 | observed |

**Não exercitado por clique:** nenhum link de navegação, CTA de WhatsApp, e-mail, telefone ou link externo foi acionado; apenas os destinos/hrefs foram lidos do DOM. Nenhum dado foi enviado a endpoint da empresa.

## 3. Calculadora — especificação comportamental (E-015)

### 3.1 Controles e rótulos

| Controle | `id` | Label acessível | min | max | step | default | Output |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| Valor de um novo cliente | `calc-worth` | “What’s a new customer worth to you?” | 250 | 20.000 | 250 | 2.500 | `calc-worth-out` → `R2,500` |
| Leads qualificados/mês | `calc-leads` | “How many qualified leads a month?” | 5 | 100 | 1 | 30 | `calc-leads-out` → `30` |
| Taxa de fechamento | `calc-close` | “What share of those do you close?” | 1 | 50 | 1 | 15 | `calc-close-out` → `15%` |

- Os três são `<input type="range">` nativos, com `<label>` associado; os valores em R$ são formatados com separador de milhar e vírgula, sem centavos.
- O texto literal observado (nota) diz: “This is arithmetic on the three numbers you set above (customer value × leads × close rate), not a projection of what we would deliver. If you don’t know your close rate yet, that’s the first thing worth measuring. See how to count your enquiries for realistic starting inputs.”
- CTA observado: “Talk through your numbers →” (`/contact`).

### 3.2 Fórmulas observadas

\[
\text{clientes/mês} = \text{leads} \times \frac{\text{close}}{100}
\]
\[
\text{receita mensal exibida} = \operatorname{round}\left(\text{valor} \times \text{clientes/mês}\right)
\]
\[
\text{receita anual exibida} = \operatorname{round}\left(\text{valor} \times \text{clientes/mês} \times 12\right)
\]

- O total anual usa o produto **não arredondado** de clientes (confirmado em casos fracionários: 47×23% = 10,81 clientes; anual `R324,300` = 2500×10,81×12).
- O subtítulo é `R{monthly}/mo · {customers} new customers/mo`.

### 3.3 Casos medidos

| Caso | Valor | Leads | Close | Clientes exibidos | Mensal exibido | Anual exibido |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| default | 2.500 | 30 | 15 | `4.5` | `R11,250` | `R135,000` |
| mínimo | 250 | 5 | 1 | `0.1` | `R13` | `R150` |
| máximo | 20.000 | 100 | 50 | `50` | `R1,000,000` | `R12,000,000` |
| intermediário | 4.250 | 47 | 23 | `11` | `R45,943` | `R551,310` |
| arredondamento ≥10 clientes | 2.500 | 47 | 23 | `11` (10,81) | `R27,025` | `R324,300` |
| arredondamento <10 clientes | 2.500 | 33 | 23 | `7.6` (7,59) | `R18,975` | `R227,700` |
| fronteira de exibição | 2.500 | 44 | 23 | `10` (10,12) | `R25,300` | `R303,600` |

**Regra de arredondamento observada para clientes:** com produto bruto `< 10`, exibe no máximo uma casa decimal (`0,05→0,1`, `0,75→0,8`, `4,5→4,5`, `7,59→7,6`); com produto bruto `>= 10`, exibe inteiro (`10,12→10`, `10,81→11`). **Inferred:** essa distinção é deliberada para manter uma casa decimal em volumes pequenos; a regra exata de implementação é desconhecida, mas os casos medidos a delimitam.

**Arredondamento monetário:** mensal arredonda para o Rand inteiro (`12,5→R13`, `45.942,5→R45.943`); anual e mensal não exibem centavos.

### 3.4 Teclado e acessibilidade

- Com `#calc-leads` focado e o cartão visível (`scrollY≈13.060`), ArrowRight → 31, End → 100, Home → 5, ArrowLeft no mínimo → 5. O scroll não se move enquanto o slider está focado/visível. **observed.**
- O foco global (skip link/nav) usa outline ciano 2 px; o outline específico do thumb do range não foi medido isoladamente (**unknown**).
- **proposed:** manter ranges nativos com labels explícitos, `aria-valuetext` opcional em R$, e testes unitários para todas as combinações/limites/arredondamento acima.

## 4. Menu móvel e foco (E-014, E-018)

- **Abrir:** clique/toque em `.hamburger` → overlay escuro translúcido com blur; faixa esquerda de ~47 px mostra o hero; logo no topo e X no canto; lista principal de 12 itens + blog/redes. `aria-expanded=true`, `aria-label=Close menu`.
- **Scroll lock:** `body { overflow: hidden }`; roda com menu aberto não altera `scrollY` (0 permanece 0).
- **Fechar:** Escape ou segundo clique no hamburger; overlay volta a `visibility:hidden`, `body` destrava, `aria-expanded=false`.
- **Foco:** no snapshot imediatamente após abrir, `document.activeElement` permaneceu `BODY`; não foi observado foco automático no primeiro link nem handler de foco. **Inferred:** não há focus trap implementado ou ele não foi acionado pelo clique programático; o rebuild deve tratar isso como requisito de acessibilidade proposto (foco inicial, Tab preso, Escape devolve foco ao botão).
- **No desktop:** o hamburger está `display:none`; o menu lateral não é acessível por Tab (fora do fluxo visual). Navbar principal é o caminho de navegação.

## 5. Loader / recarga (E-014)

- Em reload no mesmo perfil (intro já vista), cronologia observada desde `Page.navigate`:

| Tempo (ms) | `readyState` | Loader | Opacidade | Visibilidade | Canvases | Fontes |
| ---: | --- | --- | ---: | --- | ---: | --- |
| 811 | interactive | visível, `aria-hidden=true` | 1 | visible | 5 | loaded |
| 914 | complete | visível | 0,42 | visible | 5 | loaded |
| 1016 | complete | visível | 0,08 | visible | 5 | loaded |
| 1118 | complete | visível | 0 | visible | 5 | loaded |
| 1220 | complete | visível no DOM | 0 | hidden | 5 | loaded |

- **observed:** o loader faz fade de ~0,3 s e é ocultado em ≈1,22 s; `aria-hidden=true`; o HTML já tem `intro-seen` no primeiro snapshot capturado (≈811 ms).
- **unknown:** carregamento frio (sem `px-intro-seen`), animação visual do canvas de loading e tempo em rede lenta.

## 6. Links e destinos principais (E-010, E-019)

| Grupo | Exemplos observados |
| --- | --- |
| Header desktop | POSITION XERO `/`; PACKAGES `/packages`; BLOG `/blog/`; WORK `/work`; ABOUT `/about`; COGNEXA `/cognexa`; WhatsApp `https://wa.me/27662412155?text=…` |
| Menu mobile | Home `/`; Packages `/packages`; How we work `/how-we-work`; Web Development `/web-design-south-africa`; SEO `/seo-south-africa`; Something more? e Ads `/packages#more`; Blog `/blog/`; Work `/work`; About `/about`; Cognexa `/cognexa`; WhatsApp; redes sociais |
| Hero/KV | “See the packages” e “Your website built free: see the packages” → `/packages` |
| Works | 7 âncoras `/work#<slug>`; Cognexa → `https://www.cognexa.co.za`; SELECTED WORK → `/work` |
| Calculadora | nota → `/blog/conversion-tracking-for-lead-generation`; CTA → `/contact` |
| Ledger | “here’s your first 90 days” → `/how-we-work`; “Our Full Story” → `/about`; “Work With Us” → `/contact`; serviços → `/web-design-south-africa`, `/seo`; pacotes → `/packages#more`; SEOptimer → `https://www.seoptimer.com`; etc. |
| Footer | links internos, `tel:+27662412155`, Instagram, Facebook, TikTok, LinkedIn, Sortlist, `/privacy`, `/terms` |

**Regra do rebuild (proposed):** preservar rótulos e destinos observáveis onde fizer sentido; não apontar CTAs para serviços reais de envio sem aprovação; nunca conectar formulários ao backend da empresa.

## 7. Erros e limitações

- **Erros JS/console:** `errors: []` durante os testes de interação (E-014). Não foi observado crash de WebGL.
- **Limitações:** mobile/tablet emulados; teclado testado no Chrome desktop; comportamento de leitor de tela não avaliado; clique em links externos não exercitado; estado de foco do thumb dos ranges não medido isoladamente; loaders em rede lenta não testados.
- **Propostas de acessibilidade para o rebuild:** focus trap e foco inicial no menu, retorno de foco ao fechar, outline visível em todos os controles, labels/`aria-valuetext` nos ranges, anúncio do resultado (`aria-live` discreto), fallback reduzido em fluxo linear, `prefers-reduced-motion` respeitado e navegação por teclado completa.
