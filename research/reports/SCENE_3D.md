# SCENE_3D — inventário visual e comportamental da cena

> Fase A. Baseado em capturas (E-005–E-009), timeline (E-011) e metadados (E-002/E-016).
> **Não** foram inspecionados shaders, modelos, texturas, cenas Three.js ou source maps. Spector.js não foi executado.
> `observed` = visível/medido; `inferred` = leitura da imagem/comportamento; `unknown` = não determinado; `proposed` = escolha futura para o rebuild.

## 1. Renderização observada

| Item | Observação | Evidência | Classificação |
| --- | --- | --- | --- |
| Canvas principal | Um canvas em `#gl-canvas`, `1440×900` no desktop DPR 1, `390×844` no mobile DPR 1; WebGL 2.0 via ANGLE Metal (Apple M4 Pro); `antialias: false` | E-016 | observed |
| Canvas de loading | `#loading-canvas` (300×150 iniciais; oculto após o loader), `aria-hidden` no container | E-010, E-014, E-016 | observed |
| Trilha binária | `canvas.binary-trail` fixo, `inset: 0`, `z-index: 5`, 2D; aparece como pontos curtos/faíscas claras sobre várias cenas | E-010, E-005/E-006 | observed (2D inferred pelo tipo/nome) |
| Outro | `outro__glow` e `outro__lottie` (canvas 720×450 escalados para a viewport), `position:absolute`, no bloco final; SVG `#outro-mark` por cima/ao lado | E-003, E-010, E-013 | observed |
| Canvas count | 5 canvases no modo normal. Em `prefers-reduced-motion`, apenas loading + outro glow/lottie (3 canvases; sem canvas WebGL principal nem trilha binária) | E-016, E-017 | observed |
| Renderer/FPS | 120 fps no Chrome/M4 Pro durante 6 s de scroll linear (E-016): mediana 8,3 ms, p95 8,9–9,3 ms, 0 frames >33 ms, 0 long tasks | E-016 | observed no ambiente de teste, não aparelho móvel real |

**Organização das camadas (observed):** o canvas WebGL fica atrás (`#gl-stage`, z0); os overlays de capítulo (`.hero-layer`, `.stakes-layer`, `.works-layer`, `.mv--mission`, `.mv--vision`, `.service-layer`, `.cognexa`, `.calc`) são elementos fixos `z-index: 20` (calculadora `z-index: 8`) e não ficam dentro das runways. As runways no `<main>` funcionam como “trilhos” de comprimento de scroll (E-010/E-013).

## 2. Linguagem visual comum

- **Paleta:** preto quase absoluto `#05070A` como base; objetos metálicos branco/prata com brilho especular; luz fria azul/ciano (`#2EE6FF` e variações), acentos roxo/violeta e âmbar/laranja (`#FF6A1F`) em explosões de luz e transições. Painéis claros são branco puro com ambient ciano (`#F2FFFF`).
- **Materiais aparentes:** superfícies metálicas escovadas/cromadas, prismas facetados, placas finas, grades e tipografia extrudada; painéis de trabalho entram como superfícies retangulares iluminadas. Não foi possível confirmar PBR, reflexos, transparência, bloom, DOF ou pós-processamento (`unknown`).
- **Atmosfera:** fundo com grade/corredor, profundidade em perspectiva, névoa escura, faíscas/pontos binários; câmera em movimento contínuo e idle.
- **Tipografia como objeto:** “WORKS”, XERO/X, “POSITION ZERO”, “THE FIRST 90 DAYS”, “Cognexa”, “02” e o X final funcionam como marcos visuais; parte é SVG/DOM, parte aparenta estar integrada à cena (não foi possível separar sem fonte).
- **Continuidade:** cada capítulo tem um quadro dominante, mas as transições são parte da cena (X → branco → calculadora → branco → luz ciano/verde → escuro → azul → Cognexa → preto).

## 3. Inventário por capítulo

| Capítulo | Faixa ativa (desktop / mobile) | Mundo/objetos aparentes | Composição, câmera e movimento | Camadas/overlay | Estratégia proposta para o rebuild |
| --- | --- | --- | --- | --- | --- |
| `kv` | 0–~3,5% / 0–~2,5% | Parede/corredor tipográfico escuro; XERO em blocos brancos; X central; grade de piso/teto; partículas | Aparente aproximação/atravessamento da parede; marca em destaque no centro e depois deslocada; leve idle/parallax; texto entra à esquerda em ~0.5–3.5% | `kv-intro`, hero H1, scroll hint, news HUD desktop; trilha binária | Procedural: corredor/grade, blocos/tipografia extrudada ou sprites 3D, luz direcional fria; texto em DOM; sem marca original copiada |
| `works-intro` | stakes 4,5–7,5% / 3,5–6%; works inicia 8% / 6,5% | Parede de letras WORKS em perspectiva, X metálico facetado, peças cromadas; objeto radial de lâminas claras no fim | Câmera acompanha a escala do X e desloca para o objeto radial; “leque” abre a galeria; direção de câmera vs objeto `inferred` | Stakes (3 linhas + kicker ciano), depois works-layer | Procedural: parede tipográfica em profundidade, X low-poly/facetado, lâminas metálicas; blooms contidos; âmbar como contraponto |
| `works` | 8–30,5% / 6,5–25% | Sete painéis de projeto (Cognexa, Tiny Homes SA, Otaku Kulture, Cajee Botes, Vital Socks, Austek Engineering, Peak Leads) em enquadramento inclinado; letras WORKS ao fundo | Painéis entram em sequência, com rotação/deslocamento e mudança de cor por projeto; câmera vs objeto `unknown` | 7 `works-item` com rótulo, título, descrição, 3 tags; SELECTED WORK persistente | Sete “cenas-poster” autorais (shader/grade/imagem gerada) em planos 3D; manter a mesma ordem, rótulos e paletas aproximadas; não usar as imagens originais |
| `works-outro` | ~28,8–32,9% / ~23,3–26,5% | X monumental em barras/lâminas diagonais; feixes de luz laranja/azul; cunha branca invadindo | Aproximação/rotação do X; wipe branco em diagonal; corte para painel claro | works até 30,5/25%; mission começa 30,5/24,5% | Procedural: novo X de lâminas + wipe por máscara/geometria; ensaiar transição reversível |
| `mission-in` | ~32,9–35,7% / ~26,5–28,9% | Painel branco em formação; cunha/ângulo escuro residual; marcas de registro | Câmera estática; luz clara consolidada; sem novo objeto 3D dominante | mission-layer | Bloco DOM/CSS claro com marcas de registro e gradiente/glow; sem 3D obrigatório |
| `mission` | 30,5–40% / 24,5–32,5% (layer) | Grade de pontos, cruzetas, brilho ciano nas bordas; wordmark POSITION ZERO (SVG) | Estático com scrub de revelação de linhas; câmera não muda de forma visível | 3 linhas numeradas (03/02/01), frase EN, header em tema escuro | Overlay DOM; SVG/tipografia própria; bordas com glow leve; texto e linhas em DOM acessível |
| `calc` | 39,5–47,5% / 32–38,5% | Cartão branco sobre campo de luz branco-azulado; sem cena 3D própria | Overlay fixo; fade in/out; calculadora funcional | Formulário de 3 ranges, 3 outputs, total anual, subresultado mensal/clientes, nota e CTA | DOM + CSS, sem 3D; cálculos unitários independentes; gradiente/glow leve no fundo |
| `vision` | 46,5–52,5% / 38–42,5% | Painel branco com grade de pontos/cruzetas e brilho ciano; wordmark THE FIRST 90 DAYS em SVG; três colunas | Estático; saída dissolve em luz/bandas | 01/02/03 + textos + linha final | DOM/CSS + SVG próprio; sem 3D obrigatório |
| `vision-out` | ~52,5–58,8% / ~42,5–47,5% | Lavagem de luz ciano/branca com faixas/riscos desfocados; no mobile campo verde-água em 45% | Sem câmera de cena; transição de luz e cor; volta ao escuro | vision some; service começa a entrar | Shader procedural de gradiente/feixes (ou CSS com blur) para transição; manter faixa esverdeada no mobile |
| `service-in` | ~58,8–61,7% / ~47,5–49,8% | Volta ao escuro: grade, placas de UI/código flutuantes, lâminas; rótulo HAND-BUILT | Câmera avança sobre painéis; item 01 entra | service-layer começa; item 01 | Planos 3D autorais de “UI/código” (retângulos, linhas, chips) + texto DOM |
| `service` | 52–54% e 59–77% / 42–62% (layer) | Dois blocos de serviço; após o item 02, painel azul profundo com numeral gigante 02 | Painéis deslizam/avançam; câmera parece mergulhar no azul na transição | 01 WEB DEVELOPMENT, 02 AI + TRADITIONAL SEO, depois transição azul | Cenário procedural: placas em perspectiva, grid e numeral; overlays de texto |
| `cognexa` | 73–77% / 59–62% | Cartão escuro emoldurado por linhas finas e cruzetas; wordmark Cognexa com X; sem cena 3D distinta | Estático/scale sutil; fade para preto | Kicker ciano, logo, texto, domínio e três rótulos | DOM/CSS + SVG/tipografia própria; sem 3D obrigatório |
| `ledger` + `outro` | 80,1–99,1%+ / 64,7–97,7%+ | Ledger sem cena; CTA final com X luminoso, halo ciano/azul e piso reflexivo; canvas glow/lottie | Sem câmera de cena; X final com glow/animacão contínua | Ledger DOM; outro com `outro__glow`, `outro__lottie`, SVG; footer | Ledger DOM estático; X final em SVG + shader/canvas de glow próprio; não copiar o SVG/animacão original |

## 4. O que é procedural vs. modelado (proposta para a Fase B)

| Elemento | Pode ser procedural? | Observação |
| --- | --- | --- |
| Grade/corredor do hero | Sim | Planos, linhas e luz direcional; barato e reversível |
| Letras WORKS / XERO / X | Sim (tipografia extrudada/low-poly) ou geometria autoral | Usar Archivo e modelagem autoral; não extrair nem copiar o wordmark XERO original |
| X facetado e leque radial | Sim | Prismas/barras repetidas, material metálico e luz; calibrar silhueta contra capturas |
| Painéis de projetos | Sim, com assets gerados | Sete pôsteres/cenas abstratas originais; as imagens originais são proprietárias |
| UI/código dos serviços | Sim | Planos com textura procedural/canvas ou SVG próprio |
| Painéis brancos e calculadora | Não precisam de 3D | DOM/CSS e SVG; menos risco e melhor acessibilidade |
| Glow/feixes/transição de luz | Sim (shader) | Shader autoral de gradiente/ruído/feixes; sem copiar GLSL |
| X final luminoso | Híbrido | SVG/tipografia + shader/canvas de bloom/glow próprio |

## 5. Riscos e incertezas

- **Unknown crítico:** a geometria real, os materiais e a coreografia de câmera não podem ser derivados com precisão sem inspeção de render (Spector) ou mais capturas temporais. As descrições acima são observação visual e proposta de recriação, não reconstrução exata.
- **Fidelidade de assets:** como não é permitido reutilizar imagens/texturas/modelos originais, o rebuild deve criar cenas equivalentes quanto a composição, paleta, luz e movimento, aceitando diferença pixel-level nos objetos 3D e nas imagens de projeto.
- **Mobile:** cenas parecem usar a mesma narrativa em ordem/percentuais diferentes (ex.: works começa em 6,5% mobile vs 8% desktop; service 46–62% mobile). A otimização de geometria/shadows/DPR para mobile real ainda é unknown.
- **Idle animation:** há variação entre capturas no mesmo progresso (ex.: `desktop-initial.png` vs `progress-000.png`); o harness deve quantificar auto-variância antes de comparar.
- **Próxima observação opcional:** gravações curtas de 3–5 s por capítulo para estimar direção/velocidade relativa; Spector.js (se aprovado) apenas para características de render do próprio rebuild, nunca para copiar shader da referência.

## 6. Evidências

- Capturas e contact sheets: E-005–E-009.
- Estrutura de canvases e camadas: E-010, E-013, E-016.
- Faixas de opacidade: E-011 (`timeline/*.json`).
- Reduced motion: E-017.
- Inventário de recursos: E-002.
