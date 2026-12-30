# SCROLL_TIMELINE — motor de scroll, trilhos e agendamento de overlays

> Fase A, Gate A. Percentuais = `scrollY / maxScroll × 100` (limitados a 100 quando a posição absoluta passa do scroll máximo).
> Faixas de overlay vêm de 201 amostras a cada 0,5% em desktop e mobile (E-011), limiar de opacidade > 0,05.
> `observed` / `inferred` / `unknown` / `proposed` são usados explicitamente.

## 1. Motor de scroll (observado)

### 1.1 Roda (wheel) — E-015

- `html` recebe `lenis`; durante a animação de roda aparecem `lenis-scrolling` e `lenis-smooth`. **observed.**
- Em página limpa, `wheel deltaY = 600` (desktop 1440×900) percorre **0 → 1200 px** (multiplicador efetivo ~2×) em ~**1,3 s**, com desaceleração:

| t (ms) | 31 | 50 | 101 | 151 | 201 | 301 | 402 | 601 | 801 | 1002 | 1302 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| scrollY | 59 | 167 | 435 | 634 | 780 | 970 | 1073 | 1162 | 1189 | 1197 | 1200 |

- Roda inversa `deltaY = -800` a partir de 1200 retorna a **0** em ~1,2 s (mesma suavização). **observed.**
- `window.scrollTo(0, 5000)` aplica **5000 px imediatamente**, sem animação. **observed.**
- **Cuidado de captura:** se `window.scrollTo` for chamado enquanto o Lenis ainda persegue um alvo de roda, o alvo interno pode restaurar o scroll em ~100 ms. Por isso as matrizes de captura sempre navegam para uma página limpa antes de usar `scrollTo` (scripts `capture-progress.mjs`, `probe-timeline.mjs`).

### 1.2 Rajada de roda — E-015

- Oito eventos `deltaY=800`, intervalo 35 ms, a partir de 0:

| t (ms) | 532 | 1001 | 1501 | 2001 | 2502 | 3001 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| scrollY | 9179 | 12580 | 12789 | 12800 | 12993 | 13060 |

- As duas execuções independentes terminaram em **13.060 px**, exatamente o topo de `runway--calc` no desktop. **observed:** alvo final consistente. **inferred:** pode haver snap/ajuste para limite de runway; o mecanismo não foi inspecionado. **unknown:** regra geral de snap para outras rajadas.

### 1.3 Toque (touch) — E-014

- Swipe para cima com 400 px de deslocamento (y 650→250) em mobile 390×844: `scrollY` acompanha o dedo quase 1:1 durante o movimento (0 → 335 px; +50 px ao finalizar o gesto → **385 px**). Depois de soltar, em 50/200/500/900 ms permanece **385** (sem inércia adicional detectável). **observed.**
- O gesto foi enviado por `Input.dispatchTouchEvent` no Chrome com emulação touch; não é um aparelho real. **limitação.**

### 1.4 Reversibilidade, resize e reduced motion

- **Paridade reversa (E-014):** após saltos programáticos em página limpa, o estado das camadas em 50% vindo de baixo (50→80→50) foi igual ao estado em 50% vindo de cima para `mission/vision/service/calc/cognexa` (paridade `true`). O wheel inverso também volta suavemente a 0. **observed.**
- **Resize ao vivo (E-014):** em `scrollY=13.067` (desktop 1440×900), redimensionar para 1280×720 mudou `docHeight` 32.149→26.667, `maxScroll` 31.249→25.947, `scrollY`→12.917 e recalculou overlays (`vision` 0.997, `service` 0.001); ao voltar a 1440×900, retornou a 13.059. **observed.**
- **Reduced motion (E-017):** com `prefers-reduced-motion: reduce`, `<html>` não recebe `lenis`; wheel `deltaY=600` move exatamente 600 px sem animação; não há canvas WebGL principal nem `binary-trail`; as 12 runways ficam com altura 0 e as camadas passam a fluxo normal (`works-layer`, `mv--mission`, `calc`, `mv--vision`, `service-layer`, `cognexa` `position: relative`), documento desktop **13.734 px**, `main` em y=1522, ledger em y=6858, outro em y=12564. **observed.**

## 2. Trilhos de scroll por viewport (E-010)

Cada `runway` mede o intervalo de scroll em que o capítulo correspondente ocupa o trilho. O conteúdo visual fica em overlays fixos; as alturas das runways mudam com o viewport.

### 2.1 Desktop 1440×900 — `maxScroll 31.249`

| Runway | topo px | altura px | progresso início–fim |
| --- | ---: | ---: | --- |
| `runway--kv` | 0 | 900 | 0,0–2,9% |
| `runway--works-intro` | 1.000 | 2.340 | 3,2–10,7% |
| `runway--works` | 3.340 | 5.670 | 10,7–28,8% |
| `runway--works-outro` | 9.010 | 1.260 | 28,8–32,9% |
| `runway--mission-in` | 10.270 | 900 | 32,9–35,7% |
| `runway--mission` | 11.170 | 1.890 | 35,7–41,8% |
| `runway--calc` | 13.060 | 2.340 | 41,8–49,3% |
| `runway--vision` | 15.400 | 1.620 | 49,3–54,5% |
| `runway--vision-out` | 17.020 | 1.350 | 54,5–58,8% |
| `runway--service-in` | 18.370 | 900 | 58,8–61,7% |
| `runway--service` | 19.270 | 4.050 | 61,7–74,6% |
| `runway--cognexa` | 23.320 | 1.710 | 74,6–80,1% |
| `section.ledger` | 25.030 | 5.949 | 80,1–99,1% |
| `div.outro` | 30.979 | 1.170 | topo em 99,14% (até o fim) |
| `footer` | 31.847,5 | 301,5 | topo em 101,9% bruto — visível no viewport final |

### 2.2 Mobile 390×844 — `maxScroll 36.316`

| Runway | topo px | altura px | progresso início–fim |
| --- | ---: | ---: | --- |
| `runway--kv` | 0 | 844 | 0,0–2,3% |
| `runway--works-intro` | 944 | 2.194 | 2,6–8,6% |
| `runway--works` | 3.138 | 5.317 | 8,6–23,3% |
| `runway--works-outro` | 8.456 | 1.182 | 23,3–26,5% |
| `runway--mission-in` | 9.637 | 844 | 26,5–28,9% |
| `runway--mission` | 10.481 | 1.772 | 28,9–33,7% |
| `runway--calc` | 12.254 | 2.194 | 33,7–39,8% |
| `runway--vision` | 14.448 | 1.519 | 39,8–44,0% |
| `runway--vision-out` | 15.967 | 1.266 | 44,0–47,5% |
| `runway--service-in` | 17.233 | 844 | 47,5–49,8% |
| `runway--service` | 18.077 | 3.798 | 49,8–60,2% |
| `runway--cognexa` | 21.875 | 1.604 | 60,2–64,7% |
| `section.ledger` | 23.479 | 12.018 | 64,7–97,7% |
| `div.outro` | 35.496,55 | 844 | topo em 97,74% |
| `footer` | 36.340,55 | 819,6 | topo em 100,07% bruto |

### 2.3 Demais viewports (resumo; detalhe em `viewports.json`)

| Viewport | doc / maxScroll | main | ledger | outro topo/altura | footer topo/altura | h1 |
| --- | --- | ---: | ---: | --- | --- | --- |
| desktop 1440×900 | 32.149 / 31.249 | 25.030 | 5.949 | 30.979 / 1.170 | 31.847,5 / 301,5 | 63,36 px |
| desktop-small 1280×720 | 26.667 / 25.947 | 20.044 | 5.687 | 25.731 / 936 | 26.253 / 414 | 56,32 px |
| tablet 768×1024 | 38.861* / 37.837* | 28.464,7 | 8.611,2 | 37.075,9 / 1.024 | 38.099,9 / 761,8 | 34 px |
| mobile 390×844 | 37.160 / 36.316 | 23.478,7 | 12.017,8 | 35.496,6 / 844 | 36.340,6 / 819,6 | 34 px |
| mobile-small 360×800 | 36.331 / 35.531 | 22.260 | 12.432,6 | 34.692,6 / 800 | 35.492,6 / 838,1 | 34 px |

\* A leitura direta no resize ao vivo registrou 38.862/37.838 no tablet (diferença de 1 px por arredondamento/subpixel); as medidas canônicas de estrutura estão em `structure/tablet.json`.

## 3. Agendamento observado dos overlays (E-011)

Faixas em % de progresso global. Entrada/saída são fades de opacidade; a opacidade é atualizada por scrub. A interpolação/easing exata não foi ajustada (unknown).

| Camada | Desktop 1440×900 | Mobile 390×844 |
| --- | --- | --- |
| `kv-intro` | 0–0,5% | 0% (presente no topo; some antes de 0,5%) |
| `scroll-hint` | 0–1,5% | 0–1,5% |
| `news-hud` | 0–1% | não exibido |
| `rail` | 0,5–67,5% | não exibido (em 390) |
| `hero-layer` | 0,5–3,5% | 0,5–2,5% |
| `stakes-layer` | 4,5–7,5% | 3,5–6% |
| `works-layer` | 8–30,5% | 6,5–25% |
| `mv--mission` | 30,5–40% | 24,5–32,5% |
| `calc` | 39,5–47,5% | 32–38,5% |
| `mv--vision` | 46,5–52,5% | 38–42,5% |
| `service-layer` | 52–54% e 59–77% | 42–62% |
| `cognexa` | 73–77% | 59–62% |

**Leitura:** os capítulos se sobrepõem em fades curtos (ex.: mission→calc em 39,5–40% desktop; calc→vision em 46,5–47,5% desktop; vision→service em 52–54% desktop; service→cognexa em 73–77% desktop). No mobile as faixas são deslocadas para mais cedo e mais estreitas em alguns capítulos (ex.: works 6,5–25% vs 8–30,5%; calc 32–38,5% vs 39,5–47,5%).

## 4. Selected work — agenda por item (E-011)

| Item | Projeto | Desktop | Mobile |
| ---: | --- | --- | --- |
| 0 | Cognexa | 9,5–12,5% | 7,5–10,5% |
| 1 | Tiny Homes SA | 12–15% | 10–12,5% |
| 2 | Otaku Kulture | 14,5–18% | 12–14,5% |
| 3 | Cajee Botes | 17,5–20,5% | 14–16,5% |
| 4 | Vital Socks | 20–23% | 16–18,5% |
| 5 | Austek Engineering | 22,5–25,5% | 18–21% |
| 6 | Peak Leads | 25–30,5% | 20,5–25% |

- Os itens se sobrepõem parcialmente em fades (janela de ~0,5–1%). O último item permanece enquanto a camada `works-layer` ainda está ativa. **observed** (E-011).
- O selo/link “SELECTED WORK” fica visível durante toda a camada `works-layer` (E-011/E-013).

## 5. Serviços — agenda por item (E-011)

| Item | Rótulo | Desktop | Mobile |
| ---: | --- | --- | --- |
| 0 | 01 / WEB DEVELOPMENT — Websites built for leads | 59,5–64% | 46,5–52% |
| 1 | 02 / AI + TRADITIONAL SEO — Search & AI visibility | 64–68,5% | 52–55,5% |

- Desktop: a camada `service-layer` também aparece em 52–54% (handoff da transição clara) e permanece ativa de 59% a 77%; depois de 68,5% ela exibe a transição azul/“02” sem um terceiro item textual. **observed.**
- Mobile: camada ativa em 42–62%; o item 1 termina em 55,5%, restando a transição azul até a Cognexa. **observed.**

## 6. Entrada, saída e movimento

- **Overlays:** entram e saem por opacidade (ex.: `calc` em 40% já está em 0,943 e em 42% está em 1; `mv--vision` em 52% = 0,713, 52,5% = 0,364), sem `transform` detectável nas camadas principais. **observed** (E-011; transform `none` nos snapshots).
- **Conteúdo interno:** em `works`, `service` e nos painéis, itens individuais usam opacidade (e possivelmente escala/posição em elementos internos; a timeline de `.service-item`/`.works-item` mostrou opacidade variável, mas não transform em todos). **observed/inferred.**
- **Header:** muda de tema em blocos claros (texto/logo escuros). **observed nas capturas;** o instante exato de troca é unknown.
- **Scroll reverso:** testado por saltos programáticos em página limpa; a paridade de opacidades em 50% foi `true`. O comportamento de roda inversa também retorna suavemente a 0. **observed.**
- **Rapid scroll:** rajada de roda termina em 13.060 px no desktop em duas execuções; possível snap para `runway--calc` (inferred). O rebuild deve reproduzir uma chegada suave a alvos coerentes, sem travar o scroll manual.

## 7. Implicações para a implementação (proposed)

1. Modelar o scroll como uma fonte normalizada 0–1 + tabela por viewport de trilhos em px (não comprimentos fixos iguais). Usar os valores de `viewports.json`/`chapters.json` como referência inicial.
2. Mapear capítulos por interseção de `scrollY` com as faixas medidas; manter um “stage” fixo para overlays e um `<main>` de trilhos sem conteúdo visual (ou estrutura equivalente) para gerar o range.
3. Centralizar scroll suave + timelines num único ticker (GSAP ScrollTrigger + Lenis sincronizado ou equivalente); nunca dois RAFs competindo.
4. Expor `progress` reversível; toda timeline deve suportar ida e volta e saltos programáticos após assentar.
5. Oferecer alternativa reduced-motion em fluxo linear (sem Lenis, sem canvas principal) — replicando o comportamento observado, com calculadora e links acessíveis.
6. Testar: roda, toque, rajada, resize ao vivo, foco/teclado, reinício/loader e reduced-motion. Quantificar auto-variância de frames em vez de exigir paridade pixel-perfect de animação contínua.

## 8. Limitações

- As amostras de captura usam saltos `window.scrollTo` em página limpa e espera de 600–750 ms; não medem a curva do Lenis em cada capítulo.
- A timeline de 0,5% só foi coletada em desktop e mobile; os demais viewports têm amostras de 5%.
- Não foi medido tempo de resposta de scroll em aparelho móvel real.
- Snap/rapid wheel, easing exato, thresholds de tema do header e regras de negociação de resize são inferidos ou desconhecidos.
