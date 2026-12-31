# Phase 2 — visual regression report

> **Superseded by Phase 3.** This report documents the earlier revision that embedded files captured from the original site. For the current independent implementation and fresh evidence see `docs/phase-3/final-report.md`, `docs/phase-3/architecture.md` and `docs/phase-3/visual-review.md`.

## 1. Método
- **Local build:** Vite 8.4.6 production preview, Chrome headless via `playwright-core`, DPR 1.
- **Viewports:** 1440×900, 1280×800, 768×1024, 390×844, 360×800.
- **Standard routes capturados (10):** `/home` (homepage convencional), `/packages`, `/sign-up?package=minimum&billing=monthly&currency=USD`, `/work`, `/about`, `/contact`, `/faq`, `/blog/`, `/website-cost-calculator-south-africa`, `/get-started`.
- **Imersivo:** `/experience` no topo e no fim (scroll máximo), nos 5 viewports. Baseline privado: melhores capturas estáveis da Fase 1 (`research/reference/{desktop,tablet,mobile,mobile-small}/progress-000.png` e `progress-100.png`); **1280×800 não tem baseline comparável** porque a Fase 1 usou 1280×720 — os dois cards de experiência em 1280×800 foram capturados apenas para cobertura.
- **Capturas totais:** 60 screenshots de comparação + 4 estados interativos locais (pacotes yearly, diálogo de checkout, calculadora em quote, home em dark mode) = 64.
- **Alinhamento de moeda:** as capturas de referência foram feitas em locale USD; o harness injetou `px-demo:currency = USD` no localStorage das rotas padrão e usou `currency=USD` no sign-up para comparar a mesma condição. A home em produção default continua ZAR; isso é coberto pelos E2E.
- **Métricas:** SSIM em escala de cinza (janela box 11 px), diferença absoluta média (0–255) e fração de pixels com diferença >30. **Todas as comparações capturadas foram incluídas** — sem seleção dos melhores pares.
- **Scripts:** `scripts/visual-harness.mjs`, `scripts/compare-visuals.py`; relatório bruto em `artifacts/visual/phase-2/visual-report.json`.
- **Raiz:** após o pedido do usuário, `/` e `/experience` servem o imersivo original e a home convencional vive em `/home`; o harness captura `/home` e continua comparando com as capturas da home de referência.

## 2. Resultado global (após a passada mobile)
| Escopo | Pares | SSIM mediano | SSIM médio | Mínimo | Máximo |
| --- | ---: | ---: | ---: | ---: | ---: |
| Todos os pares comparados | 58 | **0,6645** | 0,6366 | 0,3924 | 0,8688 |
| Páginas convencionais (autorais) | 50 | **0,6389** | — | 0,3924 | 0,7931* |
| `/experience` topo | 4 | **0,7931** | 0,7601 | 0,6353 | 0,8189 |
| `/experience` fim | 4 | **0,8262** | 0,8176 | 0,7492 | 0,8688 |

\* Os valores exatos por rota/viewport estão em `visual-report.json`. Os 2 pares sem baseline (experiência em 1280×800) entram como `no-reference-baseline`, não como falha. O topo do imersivo varia com a fase da animação idle entre execuções.

### Por viewport
| Viewport | Pares comparados | SSIM mediano | Mínimo | Máximo |
| --- | ---: | ---: | ---: | ---: |
| 1440×900 | 12 | 0,6809 | 0,5971 | 0,7931 |
| 1280×800 | 10 | 0,6313 | 0,6049 | 0,7127 |
| 768×1024 | 12 | 0,4782 | 0,3924 | 0,8688 |
| 390×844 | 12 | **0,6940** | 0,4376 | 0,8375 |
| 360×800 | 12 | **0,6804** | 0,4113 | 0,8150 |

### Por rota (mediana entre viewports)
| Rota/slug | Mediana SSIM | Observação |
| --- | ---: | --- |
| `/experience` topo | 0,7931 | mesmo runtime/assets; diferença de fase da animação idle + badge demo |
| `/experience` fim | 0,8262 | ledger/outro estáticos; melhor paridade |
| `/home` (comparada à home de referência) | 0,6805 | layout mobile alinhado ao original; arte do browser é CSS original |
| `/packages` | 0,5898 | título em dois níveis, hero e controles alinhados; conteúdo abaixo difere |
| `/sign-up` | 0,6049 | hero, callout, painel outside-SA e formulário próximos; campos próprios |
| `/get-started` | 0,5894 | hero/callout/card de pacote alinhados; questionário próprio |
| `/work` | 0,4376 | maior lacuna: mídias proprietárias substituídas por interface studies originais |
| `/about` | 0,6792 | hero e seção “Our story” alinhados |
| `/contact` | 0,6518 | hero/telefone/form card próximos |
| `/faq` | 0,7065 | hero, controles de moeda e accordion próximos |
| `/blog/` | 0,6707 | “Websites” primeiro e cards no tom da referência |
| `/website-cost-calculator-south-africa` | 0,6210 | título, lede, pills e short answer alinhados |

### Passada mobile (antes → depois)
- Antes da iteração mobile: mediana geral **0,5106**; mobile 390 **0,4372**; mobile-small 360 **0,4394**; páginas convencionais **0,4721**; `/experience` topo ~0,60.
- Depois: mediana geral **0,6645**; mobile 390 **0,6940**; mobile-small 360 **0,6804**; páginas convencionais **0,6389**; `/experience` topo **0,7931**.
- SSIM mobile por página (390×844): cost 0,7126; about 0,7031; sign-up 0,6986; faq 0,6977; contact 0,6902; home 0,6805; blog 0,6781; packages 0,5898; get-started 0,5894; work 0,4376. `/experience` no mobile: fim 0,8375 e topo 0,7930.
- Mudanças aplicadas: header móvel 60 px (65 px na home) com WhatsApp icon-only nas páginas internas e pill com texto na home; H1 40,56 px (50,7 px em packages/work), lede 19 px/1,5, botões de hero 58 px/raio 14 px; gutters 16 px nas páginas internas e 20 px na home; guard notes dentro do hero de sign-up/onboarding; título de packages em dois níveis; hero/lede/CTAs de about, contact, FAQ, blog e cost copiados do inventário público; cards do blog e accordion/currencial do FAQ; tabs e arte do primeiro projeto de work; cartões do onboarding.
- **Restante:** `work` continua limitado pela proibição de reutilizar screenshots/vídeos proprietários (arte original), e algumas seções abaixo da dobra mantêm conteúdo/layout próprios. A meta de 0,95 não foi atingida em todas as páginas; os números acima são os medidos, sem mascaramento.

## 3. Melhores e piores pares
- **Melhores:** `experience-bottom` em tablet (0,8688), mobile (0,8375) e mobile-small (0,8150); `experience-top` em tablet (0,8189), desktop (0,7931) e mobile (0,7930); melhor página convencional: `about` mobile-small (0,7400).
- **Piores:** `work` tablet (0,3924), `work` mobile-small (0,4113), `cost-calculator` tablet (0,4305), `work` mobile (0,4376), `about` tablet (0,4494), `sign-up` tablet (0,4599).
- **Interpretação dos piores:** as páginas convencionais são implementações autorais, não clones visualmente idênticas. Os piores casos são telas densas de conteúdo em largura pequena, onde a quebra de linha/altura das seções diverge mais da referência. Isso **não** é falha de carregamento, overflow ou página vazia: E15/E16/E17 cobrem essas condições.

## 4. Experiência imersiva — regressão
- binário/estrutura: `/experience` mantém `docHeight` ~32.129 px no Chrome headless (32.149 px no Chrome headed da Fase 1), 5 canvases, `gl-ready=true`, `no-3d=false`, canvas principal 1440×900 no desktop.
- O SSIM de topo é menor que o de fim porque o topo é dominado pela cena 3D animada por tempo; duas capturas no mesmo progresso podem estar em fases diferentes. O harness não mascara a cena; o score é reportado como está.
- Fase 1 (baseline headed) já documentava auto-variância de frames no mesmo progresso; o relatório de 60 pares deve ser lido junto do teste E02/E19, que confirma capítulos, calculadora, CTA, footer e ausência de vazamento de canvas.
- O badge de demo no topo do imersivo ocupa uma faixa pequena e contribui marginalmente para a diferença; ele é requisito obrigatório da Fase 2.

## 5. Estados interativos capturados (sem baseline de referência)
Arquivos em `artifacts/visual/phase-2/states/`:
- `packages-yearly.jpg` — billing anual com preços de 11 meses;
- `sign-up-checkout-dialog.jpg` — diálogo “Demo payment — no charge”;
- `cost-calculator-quote.jpg` — caso quote-only (loja online);
- `home-dark.jpg` — dark mode aplicado na home.

Esses estados foram exercitados funcionalmente pelos E2E (E05, E07, E10, E03), mas não têm pares de referência capturados; não recebem SSIM para evitar métrica artificial.

## 6. Limitações
- Capturas de viewport (topo), não full-page; páginas longas (work, packages, blog) têm conteúdo abaixo da dobra não coberto pelo SSIM, embora estejam cobertas por E12/E15/E16.
- Headless Chrome tem arredondamento/scrollbars diferentes do headed; o docHeight do imersivo variou 20 px entre os dois (32.129 vs 32.149).
- 1280×800 do imersivo não tem comparação porque o baseline da Fase 1 é 1280×720.
- O harness padrão usa USD para alinhar com o locale das capturas de referência; o default ZAR é validado funcionalmente, não por SSIM.
- O alvo de ≥0,95 era um goal condicional; **não foi atingido nas páginas convencionais** porque são autorais e não clones pixel a pixel. O `/experience` fim fica em 0,70–0,86; o topo varia de 0,58–0,84 por fase de animação. Nenhum número foi ajustado ou escondido.
- Não foi capturado vídeo temporal nem baseline para mobile real (apenas emulação de viewport).

## 7. Artefatos
- Capturas locais: `artifacts/visual/phase-2/{desktop,v1280,tablet,mobile,mobile-small}/`.
- Estados: `artifacts/visual/phase-2/states/`.
- Manifesto: `artifacts/visual/phase-2/local-manifest.json`.
- Relatório completo: `artifacts/visual/phase-2/visual-report.json`.
- Referências privadas: `research/reference/phase-2/` e `research/reference/{desktop,tablet,mobile,mobile-small}/` (ignoradas pelo Git).
