# PERFORMANCE_BASELINE — referência observada e metas propostas

> Fase A. Medições em Chrome 159 isolado (headed), macOS, Apple M4 Pro, DPR 1, sem extensões de performance.
> **Não** é um relatório Lighthouse e **não** representa um celular real. O mobile/tablet foram emulados com device metrics + touch no mesmo Chrome/GPU.
> Evidências: E-002 (recursos/REA), E-016 (Navigation Timing, FPS, memória, WebGL), E-017 (reduced motion), E-015 (scroll suave).

## 1. Ambiente

| Item | Valor |
| --- | --- |
| Máquina/OS | Mac com Apple M4 Pro, macOS (Chrome 159.0.8154.113) |
| Browser | Chrome headed isolado, CDP em `127.0.0.1:9222`, perfil temporário; sem login |
| Viewports | Desktop 1440×900; “mobile” 390×844 (emulado no mesmo desktop) |
| DPR | 1 em ambos |
| WebGL | WebGL 2.0, ANGLE Metal Renderer Apple M4 Pro; canvas principal com `antialias:false` |
| rAF observado | ~8,33 ms por frame, compatível com display de 120 Hz; o modo de exibição não foi consultado separadamente |
| Rede | Sessão aquecida (recursos já em cache do perfil); TTFB inclui latência real até `positionxero.com` |
| Ferramentas não executadas | Lighthouse, WebPageTest, Spector.js, perfil de GPU/CPU detalhado, throttling de rede/CPU, dispositivo físico |

## 2. Carregamento (página limpa, sessão aquecida — E-016)

| Métrica | Desktop | Mobile emulado | Observação |
| --- | ---: | ---: | --- |
| TTFB (`responseStart - requestStart`) | 655,9 ms | 646,4 ms | inclui DNS/connect reais; varia com rede |
| First Paint / FCP | 936 ms | 748 ms | `performance.getEntriesByType('paint')` |
| DOMContentLoaded | 977,9 ms | 725,0 ms | relógio desde `navigationStart` |
| Load | 1.065,6 ms | 811,8 ms | inclui recursos |
| Recursos (Performance API) | 32 | 32 | 4 scripts, 5 links, 11 imagens, 8 CSS, 1 XHR, 3 outros |
| Elementos DOM | 765 | 765 | `document.getElementsByTagName('*')`; REA conta 2.111 nós DOM / 1.101 nós AX |
| Memória JS (usada/total) | 17,3 / 34,3 MB | 44,0 / 72,3 MB | `performance.memory`, aproximado e dependente da sessão/browser |
| Canvas | 5 | 5 | loading, WebGL, binary-trail, outro glow, outro lottie |

**Interpretação:** o carregamento inicial é dominado por TTFB/rede e não por parsing; DOM e load ficam ~0,3–1,1 s depois. A memória maior no mobile emulado pode refletir retenção/variação de sessão e não deve ser tratada como custo real de celular. **unknown:** carregamento frio (sem cache), 4G/3G simulado, CPU throttling e cold start do WebGL.

### 2.1 Peso dos recursos first-party (REA, E-002)

| Categoria | Qtde | Tamanhos aproximados |
| --- | ---: | --- |
| JS de rede | 4 | 0,7 KB + 1,9 KB + 3,1 KB + **751,4 KB** (experiência) |
| CSS | 3 | 1,6 KB + 57,8 KB + 10,1 KB |
| Fontes WOFF2 | 8 | 13,8–24,5 KB cada (~150 KB somando) |
| Imagens WebP | 10 | ~36–170 KB cada (~931 KB somando os tamanhos listados) |
| Manifest | 1 | 0,6 KB |

- **observed:** o script principal de experiência é o recurso mais pesado (≈751 KB). O rebuild deve evitar bundles equivalentes desnecessariamente grandes, mas o orçamento exato precisa ser decidido após o protótipo da cena.
- **observed:** as imagens de trabalhos/KV/outro são proprietárias; o rebuild não as reutilizará, então o peso real de assets próprios será diferente.

## 3. Scroll e frames (E-016)

Protocolo: após 4,2 s de espera, `requestAnimationFrame` move `window.scrollTo` linearmente de 0 até `maxScroll` em **6.000 ms** (desktop: 31.249 px; mobile emulado: 36.316 px), com `PerformanceObserver({entryTypes:['longtask']})`. É uma carga controlada no mesmo browser; não usa roda real nem throttling.

| Métrica | Desktop | Mobile emulado |
| --- | ---: | ---: |
| Frames coletados | 721 | 720 |
| Duração medida | 6.000 ms | 6.000 ms |
| FPS médio | 120,0 | 119,8 |
| Frame médio | 8,33 ms | 8,34 ms |
| Mediana | 8,30 ms | 8,30 ms |
| p95 | 8,90 ms | 9,30 ms |
| p99 | 9,20 ms | 9,40 ms |
| Frame máximo | 9,30 ms | 17,50 ms |
| Frames > 33,4 ms | 0 | 0 |
| Long tasks (>50 ms) | 0 | 0 |
| Long task total / máxima | 0 / 0 | 0 / 0 |
| Posição final | 31.249 | 36.316 |

**Leitura:** no ambiente de teste (GPU Apple M4 Pro, 120 Hz), a referência manteve 120 fps sem long tasks durante 6 s de scroll linear. Isso **não** estabelece desempenho em celulares reais nem com CPU/GPU throttling. O idle animation contínuo pode alterar o custo; ver E-016 e capturas repetidas.

## 4. Comportamento de scroll e custo percebido

- Roda: 1 evento `deltaY=600` anima 1.200 px em ~1,3 s; rajada de 8 eventos termina em 13.060 px em ~3 s (E-015). O Lenis mantém um RAF próprio? **unknown** na referência; o rebuild deve usar um ticker único.
- Reduced motion (E-017): sem Lenis, sem WebGL principal, documento desktop 13.734 px e conteúdo em fluxo normal; wheel nativo. Esse fallback é também uma estratégia de baixo custo para dispositivos sem WebGL/baixo desempenho.
- O canvas de loading executa antes da experiência; em reload já visto, o loader some em ≈1,22 s (E-014). **unknown:** custo do loader não visto/cold.

## 5. Metas propostas para o rebuild (proposed — não são critérios do empregador)

| Área | Meta proposta | Como medir |
| --- | --- | --- |
| Desktop capaz | 60 fps alvo (idealmente acompanhar 120 Hz se disponível); p95 de frame ≤16,7 ms em 60 Hz; nenhum long task >50 ms durante scroll de 6 s | Chrome Performance/rAF no mesmo protocolo E-016, com hardware explicitado |
| Mobile real | ≥30 fps, idealmente 60, em iPhone/Android de porte médio; sem travamentos em scroll/toque | Dispositivo real ou DevTools CPU 4× + GPU estrangulada; registrar modelo/OS |
| Carregamento | FCP/LCP e load comparáveis ou melhores que a referência em rede semelhante; orçamento inicial de JS próprio a definir após protótipo (não copiar 751 KB por padrão) | Lighthouse + WebPageTest local; relatar rede/cache |
| Rede | Assets autorais otimizados (AVIF/WebP, geometry buffers, fontes subset WOFF2); evitar texturas grandes sem necessidade | Bundle analyzer, tamanho de transferência |
| Memória | Sem crescimento monotônico em ciclo de scroll ida/volta; liberar listeners, texturas, geometrias e render targets no teardown | DevTools Memory, 5 ciclos completos |
| Resiliência | WebGL fallback/reduced-motion funcional; recuperação de perda de contexto sem quebrar DOM/calculadora | Testes e2e + simulação de perda de contexto |
| Acessibilidade | Teclado completo, foco visível, menu com focus trap proposto, ranges rotulados, resultados anunciáveis | Axe/Lighthouse + testes manuais |
| Harness | SSIM mediano ≥0,95 como stretch em estados estáticos primários, após matching; pior caso sempre investigado; auto-variância documentada | Fase C, `research/reports/IMPLEMENTATION_PLAN.md` |

**Importante:** os números da referência são uma linha de base observacional, não uma promessa de que o rebuild terá o mesmo FPS ou SSIM. Não usar capturas/vídeo da referência como substituto da cena viva.

## 6. Limitações e próximos passos de medição (Fase B/C)

- Não foram feitos Lighthouse (referência ou rebuild), medições em aparelho real, throttling de rede/CPU ou gravação de vídeo.
- Não foi medido o custo de cada capítulo/canvas isoladamente; uma próxima sessão pode coletar time series de frame time por faixa de progresso (0–10%, 10–30%, etc.) e memória após 5 ciclos.
- A referência carrega scripts de terceiros (ex.: Clarity) que não serão reproduzidos; comparações de rede devem separar first-party de third-party.
- Medir sempre com o mesmo browser/viewport/DPR/rede e registrar GPU; usar cache explicitamente ou desabilitado no relatório.
- Evidência bruta: `research/measurements/performance/desktop.json`, `performance/mobile.json` (intervalos de frame, long tasks, timings); recursos em `rea-inspect-initial.json`.
