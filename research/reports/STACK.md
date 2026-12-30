# STACK — evidências públicas e proposta independente

> Fase A, Gate A em revisão. Nenhuma linha de implementação do rebuild foi criada.
> Códigos de evidência: ver `research/measurements/evidence.json`.
> Classificações: **observed** (medido/visto), **inferred** (interpretação sustentada por observação), **proposed** (escolha para o rebuild), **unknown** (não determinado).

## 1. Resumo executivo

- **observed (E-002, E-003, E-010, E-015):** a página é uma experiência scroll-driven com 12 “runways” no `<main>`, seguidas por um ledger estático, CTA final e footer. O documento desktop 1440×900 tem **32.149 px** (`maxScroll` **31.249 px**); mobile 390×844 tem **37.160 px** (`maxScroll` **36.316 px**).
- **observed (E-016):** há **5 canvases** no desktop normal: loading (2D, oculto após o loader), canvas WebGL principal, `canvas.binary-trail` fixo, `outro__glow` e `outro__lottie`. O canvas principal reporta WebGL 2.0 via ANGLE Metal Apple M4 Pro.
- **observed (E-015):** o scroll de roda é suavizado (Lenis-like, com classes `lenis`, `lenis-scrolling` e `lenis-smooth`); `window.scrollTo()` programático salta de imediato, mas pode ser sobrescrito pelo alvo interno do Lenis se chamado durante uma animação de roda/touch.
- **observed (E-016):** o canvas WebGL principal foi criado com `antialias: false`; a medição inicial de `antialias: true` em `desktop-initial.json` foi um artefato de ter consultado o canvas de loading, não o canvas principal.
- **observed (E-002):** o inventário passivo do REA aprovou **26 recursos first-party**: 10 imagens WebP, 8 fontes WOFF2, 4 scripts de rede, 3 folhas de estilo e 1 manifest. Não houve captura de fonte, shader, source map, corpo de rede ou CSS/JS bruto.
- **observed (E-002, E-019):** título `What We Can Build | Position Xero`, `lang="en"`, meta description própria da página, `meta[name=robots]="index, follow, …"` na referência. O rebuild deve usar outro título/identidade? Não: pode manter conteúdo, mas obrigatoriamente receber `noindex` (README).
- **proposed:** Vite + React + TypeScript + Three.js direto + GSAP/ScrollTrigger + Lenis, com um único ticker e overlays DOM; Playwright + pixelmatch/SSIM para o harness; Vitest para matemática/timeline. A escolha é proposta de engenharia, não fato sobre a implementação original.

## 2. Fingerprints públicos observados

| Área | Observação | Evidência | Classificação |
| --- | --- | --- | --- |
| Browser | Chrome 159.0.8154.113, CDP 1.3, macOS; janela 1440×900, DPR 1; mobile/tablet por emulação de device metrics + touch | E-002, E-016 | observed |
| GPU/WebGL | `WebGL 2.0 (OpenGL ES 3.0 Chromium)`; `ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version)`; `maxTextureSize 16384`; canvas principal com `antialias: false` | E-016; correção de E-003 | observed |
| Scroll suave | `<html>` recebe `lenis`; durante roda, `lenis-scrolling lenis-smooth`; `wheel deltaY 600` percorre 0→1200 px em ~1,3 s (curva desacelerada); roda inversa retorna a 0 em ~1,2 s | E-015 | observed |
| Scroll programático | `window.scrollTo(0, 5000)` aplica 5000 px imediatamente | E-015, E-004 | observed |
| Interferência Lenis | Depois de uma roda em andamento, `window.scrollTo(0, 13250)` pode voltar ao alvo interno do Lenis (ex.: 1200 px em ~100 ms) | E-015 | observed; causa interna inferred |
| Sessão | `sessionStorage` contém as chaves `px-intro-seen` e `_cltk`; valores não foram lidos | E-002 | observed |
| Loader | `#loading` fixo, `z-index: 9999`, `aria-hidden="true"`; em reload já visto, opacidade vai de 1 → 0,42 (≈914 ms) → 0 (≈1.118 ms) → `visibility:hidden` (≈1.220 ms); 5 canvases já presentes em ≈811 ms | E-014 | observed |
| Estrutura | `main` com 12 seções `.runway`; conteúdo animado majoritariamente em camadas `position: fixed` irmãs do `main`, não dentro das runways | E-010, E-013 | observed |
| Conteúdo | Ledger e footer são fluxo normal; ledger é uma `<section>` com 8 subseções; footer `position:absolute` | E-010, E-013 | observed |
| Tema/idioma | `lang="en"`; `html` inclui classes `px-cur px-usd px-cur-on` (contexto de moeda USD); preços de pacote exibem `$49.90`, enquanto a calculadora exibe `R` | E-003, E-013, E-019 | observed (mecanismo de moeda unknown) |

## 3. Recursos e bundle (metadados apenas)

### 3.1 Rede first-party aprovada pelo REA (E-002)

- **3 Stylesheets:** `currency.css?v=20261122` (1.632 B), `ui-BhZgA_Se.css` (57.835 B), `experience-Bk8K5RnL.css` (10.102 B).
- **4 scripts de rede:** `modulepreload-polyfill-B5Qt9EMX.js` (711 B), `ui-Bhzuwrbn.js` (1.892 B), `currency.js?v=20261122` (3.061 B), `experience-Dig7yGHz.js` (**751.422 B**).
- **8 fontes WOFF2:** Archivo 600/700; Inter 200/300/500/600; IBM Plex Mono 300/400. Em `document.fonts` também aparecem declarações para Archivo 400 e IBM Plex Mono 400; nem toda declaração implica download distinto.
- **10 imagens WebP:** `kv-01.jpg`, `cognexa.jpg`, `cognexa-reel.jpg`, `austek-engineering.jpg`, `cajee-botes.jpg`, `otaku-kulture.jpg`, `peak-leads.jpg`, `vital-socks.jpg`, `service-web.jpg`, `service-search.jpg` (os nomes `.jpg` são servidos como `image/webp`). Tamanhos entre ~36 KB e ~170 KB.
- **1 manifest:** `site.webmanifest` (649 B).
- **Scripts no DOM:** 12 tags `<script>` observadas em `desktop-initial.json` (incluindo terceiros como Microsoft Clarity e scripts inline); o REA pós-filtro de origem listou 9 entradas, sem capturar nenhuma fonte. O inventário de rede do REA é vazio porque ele anexou depois do carregamento.
- **Performance API (sessão aquecida):** 32 entradas de recurso, 4 scripts, 5 links, 11 imagens, 8 CSS, 1 XHR, 3 outros (E-016). Os números diferem do REA por incluir recursos fora do filtro de origem e por ser uma janela diferente.

### 3.2 O que isso permite concluir

- **inferred:** nomes com hash em `assets/`, `modulepreload-polyfill` e CSS/JS separados são compatíveis com um bundle Vite-like. O README registra que o portfólio da empresa identifica **three.js, GSAP e Vite**; isso é evidência de intenção declarada, não prova de cada import no bundle.
- **observed:** `lenis` está no DOM e o comportamento de roda é suavizado. Portanto, o rebuild precisa de um mecanismo de scroll suave equivalente, não apenas `scroll-behavior: smooth`.
- **observed:** `outro__lottie` é um canvas; o nome sugere renderer Lottie, mas a biblioteca não foi confirmada por código. Tratar como inferência.
- **observed:** o `main` não contém os overlays animados; eles são irmãos fixos. O rebuild pode usar outra organização interna, desde que preserve a timeline e o comportamento.
- **unknown:** versões exatas de Three.js/GSAP/Vite/Lenis, imports, shaders, source maps, FOV, geometria, texturas e pipeline de render. Não foram baixados nem inspecionados.

## 4. Mapa de camadas e z-index (observed, E-010/E-013)

| Camada | Posição / z-index | Função observada |
| --- | --- | --- |
| `.skip-link` | fixed, `z-index: 10001` | primeiro foco por Tab; aparece no topo quando focado |
| `#loading` | fixed, `z-index: 9999` | véu de abertura, canvas de loading; `aria-hidden=true` |
| `.side-menu` | fixed, `z-index: 999` | menu mobile/tablet; `visibility:hidden` fechado, `visible` aberto |
| `.header` | fixed, `z-index: 99` | marca, nav desktop, CTA WhatsApp; hamburger ≤768 px |
| `.rail`, `.news-hud`, `.scroll-hint` | fixed, `z-index: 100` | progresso de capítulos no desktop; notícias; dica de scroll |
| `.hero-layer`, `.stakes-layer`, `.works-layer`, `.mv--mission`, `.mv--vision`, `.service-layer`, `.cognexa` | fixed, `z-index: 20` | overlays de capítulos, com opacidade controlada pelo progresso |
| `.main` | relative, `z-index: 10` | 12 runways vazias/estruturais |
| `.calc` | fixed, `z-index: 8` | overlay da calculadora; `display:flex`, opacidade 0 quando fora da faixa |
| `.ledger`, `.footer` | relative/absolute, `z-index: 6` | conteúdo estático escuro |
| `canvas.binary-trail`, `#outro` | fixed/relative, `z-index: 5` | trilha binária e bloco final |
| `#gl-stage` | absolute, `z-index: 0` | container do canvas WebGL principal |

## 5. Stack proposta para a Fase B (proposed — não implementar ainda)

| Camada | Proposta | Motivo |
| --- | --- | --- |
| Build/app | **Vite + React + TypeScript** | SPA estática, overlays em componentes, sem backend/SSR aparente; alinhado ao README e ao porte do projeto |
| Render 3D | **Three.js direto**, um renderer e um canvas | Evita reconciliador 3D num projeto com uma cena e timeline imperativa; dá controle explícito de disposição, shader e frame; R3F/Drei ficam como alternativa, não simultânea |
| Scroll/timeline | **GSAP + ScrollTrigger + Lenis**, uma única fonte de progresso e um ticker | O original demonstra suavização de roda; GSAP organiza timelines reversíveis; Lenis precisa ser sincronizado ao ticker do GSAP (sem RAF concorrente) |
| Overlays | HTML semântico + CSS próprio | Conteúdo, foco, links, menu e calculadora devem ser DOM real; não converter texto em canvas |
| Estado | Refs/imperativos; sem `setState` por frame | Evitar custo de React em 60–120 Hz |
| Testes | Vitest (matemática/timeline) + Playwright/pixelmatch/ssim.js (visual e e2e) | Harness obrigatório da Fase C e verificação de regressão |
| Fontes | Auto-hospedar **Archivo, Inter e IBM Plex Mono** a partir de fontes oficiais licenciadas (OFL), com avisos de licença | As famílias são observadas; não copiar os WOFF2 da referência |
| 3D/assets | Geometria, texturas, brilho e “projeções de trabalho” autorais/procedurais; marca redesenhada como tipografia/SVG próprio | Imagens de trabalhos, retrato, logotipos e shaders originais são proprietários; o README proíbe reutilizá-los |

**Versões:** não fixar na Fase A. No início da Fase B, conferir documentação e releases estáveis, instalar com lockfile e registrar versões exatas. Nada foi instalado no workspace até agora.

## 6. O que não será replicado

- Nenhum JS, CSS, HTML de origem, shader, source map, modelo, textura, imagem de trabalho ou logo proprietário será copiado.
- Scripts de analytics/terceiros observados no DOM (ex.: Clarity) não fazem parte da experiência e não serão carregados.
- O `meta robots` da referência é `index, follow`; o rebuild usará `noindex, nofollow, noarchive` (HTML e header Vercel, na Fase D, após aprovação).
- Não serão adicionados serviços de formulário, e-mail, WhatsApp ou envio real de dados sem revisão; os CTAs podem apontar para destinos seguros/locais conforme decisão de implementação.

## 7. Limitações desta fase

- Ferramentas MCP REA/Playwright não estavam disponíveis; foi usado Chrome isolado + CDP e CLI REA. Spector.js não foi executado (opcional no README).
- Não houve captura de código-fonte; portanto, a stack original é inferida a partir de declaração pública + comportamento + metadados.
- O ponto de vista de GPU é o Chrome de desktop; mobile é emulado, não um aparelho real.
- A composição de recursos de performance (E-016) inclui terceiros filtrados de forma diferente do REA (E-002).
