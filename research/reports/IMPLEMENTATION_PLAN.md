# IMPLEMENTATION_PLAN — Fase B proposta (não iniciada)

> **Estado:** Fase A concluída para revisão (Gate A). Nenhum código de implementação, dependência ou scaffold foi criado.
> **Regra:** só iniciar a Fase B após aprovação explícita de Jordão e, idealmente, confirmação com o recrutador sobre o uso de IA (checklist do README). Cada etapa abaixo termina com registro e novo portão de fase.

## 1. Decisões abertas no Gate A

1. **Permissão de IA:** confirmar com o recrutador que a assistência de IA é permitida e que Jordão revisará/autoriará a submissão.
2. **Escopo da Fase B:** aprovar este plano e a stack proposta (Vite + React + TS + Three.js direto + GSAP/ScrollTrigger + Lenis).
3. **Política de assets:** confirmar que os visuais proprietários (imagens de trabalhos, retrato, logotipos/símbolo XERO/Cognexa) **não** serão reutilizados; o rebuild usará arte procedural/autoral equivalente. Isso reduz a fidelidade pixel-perfect dos frames de trabalhos/outro e deve ser aceito antes de codar.
4. **Profundidade da investigação:** decidir se, antes da Fase B, vale fazer uma rodada opcional de capturas temporais/vídeo curto por capítulo e/ou instalar Spector.js para o **próprio** rebuild; não é bloqueador do Gate A.
5. **Rotas/CTAs:** decidir se o rebuild será servido em `/` ou `/experience`, e se CTAs de contato/WhatsApp apontam para destinos observados, páginas locais demonstrativas ou ficam inertes até aprovação. **Não** conectar formulários/checkout/WhatsApp a serviços reais sem revisão.

## 2. Proposta técnica

### 2.1 Stack (proposed)

- **Vite + React + TypeScript** (SPA estática, sem SSR).
- **Three.js direto** para a cena: um `WebGLRenderer`, um canvas principal, cenas/objetos procedurais e orquestração imperativa. Não adicionar R3F/Drei simultaneamente.
- **GSAP + ScrollTrigger** para timelines reversíveis e scrub; **Lenis** para a suavização observada, sincronizado num único ticker/RAF com `ScrollTrigger.update`.
- **DOM semântico + CSS próprio** para header, menu, overlays, calculadora, ledger, outros.
- **Playwright + pixelmatch/ssim.js** para harness visual e e2e; **Vitest** para matemática da calculadora e mapeamento de timeline; testes unitários de formatação.
- **Fontes:** Archivo/Inter/IBM Plex Mono via fontes oficiais OFL auto-hospedadas; registrar licenças no README do rebuild.
- **Versões:** fixar apenas no início da Fase B, após verificar releases/documentação correntes e revisar `package.json`; commitar lockfile. Nada foi instalado ainda.

### 2.2 Estrutura prevista (autoral; não copiar classes/estrutura da referência)

```text
src/
  app/
    App.tsx
    routes.tsx
  experience/
    Experience.tsx
    ExperienceStage.tsx
    ScrollTrack.tsx
    useProgress.ts             # fonte normalizada + faixas por viewport
    timeline.ts                # capítulos, ranges, cues
    chapterConfig.ts           # dados derivados de research/measurements/chapters.json
    quality.ts                 # tiers de qualidade desktop/mobile/reduced-motion
  scene/
    Scene.tsx
    CameraRig.tsx
    lighting.ts
    materials/                 # materiais físicos/próprios, GLSL autoral se necessário
    scenes/
      OpeningHall.tsx          # KV/abertura (não usar nomes da referência)
      WorkGallery.tsx          # 7 painéis/cenas
      ThresholdSequence.tsx    # transições X/branco/luz
      ServicePanels.tsx
      ClosingMark.tsx
  sections/
    SiteHeader.tsx
    MobileMenu.tsx
    HeroCopy.tsx
    Stakes.tsx
    SelectedWork.tsx
    ProofStatement.tsx
    RevenueCalculator.tsx
    FirstNinetyDays.tsx
    Services.tsx
    CognexaCard.tsx
    StaticLedger.tsx
    FinalCta.tsx
    SiteFooter.tsx
  components/
    PrimitiveButton.tsx
    RangeField.tsx
    ProgressRail.tsx
  hooks/
    useReducedMotion.ts
    useResizeObserver.ts
  styles/
    tokens.css
    base.css
    experience.css
    responsive.css
    reduced-motion.css
  assets/
    fonts/                     # OFL, licenças incluídas
    generated/                 # texturas/SVGs próprios
  utils/
    calculator.ts
    numberFormat.ts
scripts/
  capture-reference.ts         # explícito/rate-limited; não roda por padrão
  capture-rebuild.ts
  compare-visuals.ts
  generate-report.ts
tests/
  unit/ e2e/ e2e-visual/
research/                      # relatórios e medições; referência privada fora do Git
```

- Os nomes acima são proposta de organização; não derivam de nomes de classes/funções da referência. Os valores de `research/measurements/chapters.json` e `viewports.json` são **referência de calibração**, não código copiado.

## 3. Arquitetura de render e scroll

### 3.1 Fonte única de progresso

- Para cada viewport, a timeline será derivada de faixas de runway em px (não de 12 blocos iguais): `progress = scrollY / maxScroll` e/ou interseção com cada trilho medida em `viewports.json`.
- `ScrollTrigger` (ou listener de scroll equivalente em um único ticker) fornece a posição; GSAP timelines scrubam opacidades/transformações; a cena lê a mesma fonte normalizada (via ref/store leve, sem `setState` por frame).
- Recalcular em resize (`ScrollTrigger.refresh`, alturas de trilhos, faixas de capítulos e câmeras); testar resize ao vivo, como no E-014.
- Lidar com `maxScroll=0`/WebGL indisponível/reduced motion caindo no modo de fluxo linear.
- Evitar saltos do Lenis em testes programáticos: expor uma API interna de teste (`scrollToProgress`) que sincroniza o alvo do Lenis antes de saltar; para roda/toque reais, usar o comportamento normal.

### 3.2 Stage e DOM

- **Modo experiência:** um palco fixo (`position: fixed; inset: 0; pointer-events: none` quando não interativo) contendo cenas/overlays; um bloco de trilhos no fluxo normal gera a altura total; ledger/outro/footer em fluxo normal com z-index e fundo próprios; `main` semanticamente estruturado.
- **Camadas interativas** (links, ranges, CTAs) recebem `pointer-events: auto` apenas quando visíveis/ativos; usar `inert`/`visibility`/`opacity` coerentes para que elementos invisíveis não recebam foco.
- **Modo reduced motion:** os trilhos colapsam e o mesmo conteúdo dos overlays vira seções lineares em fluxo normal, na ordem correta (sem duplicar conteúdo no DOM). Canvas/GL não é inicializado (ou é imediatamente descartado); Lenis não é instanciado.
- **Roteamento:** uma rota principal para a experiência (proposta `/experience`, com `/` redirecionando ou exibindo o mesmo app, a critério de Jordão); links observados que apontam para outras páginas do site original podem ser itens de menu demonstrativos/marcadores locais até decisão. Não fingir ser o site oficial.

### 3.3 Cena 3D e técnica

- **Canvas principal** (Three.js): renderização sob demanda? A referência tem animação idle contínua; no rebuild, usar loop contínuo com pausa quando `document.hidden`, adaptação de DPR (`min(devicePixelRatio, tier.maxDpr)`), e update de uniformes/objetos a partir do progresso.
- **Cena por capítulo:** cenas/objetos procedurais separados em módulos autorais; `visible`/opacidade controlados por cues de progresso; trocar entre cenas com fade/luz/máscara, sem recriar contexto WebGL.
- **Geometria:** usar `BufferGeometry` própria, extrusões de tipografia via fontes carregadas/CanvasTexture ou geometria custom; materiais metálicos via `MeshStandardMaterial`/`MeshPhysicalMaterial` e environment map procedural/gerado; se necessário, shader GLSL autoral para luz/transição/glow.
- **Iluminação:** luz direcional fria + preenchimento ambiente/hemisferial + pontos de acento laranja/ciano; bloom/glow moderado (UnrealBloomPass ou pós-processamento autoral) apenas se o custo couber no orçamento; evitar copiar shader original.
- **Painéis de trabalho:** cada um dos 7 itens recebe um “pôster” autoral (grade, paleta e composição inspiradas na leitura visual, não nas imagens originais). Transições de painel por posição/rotação/opacidade em dados; a informação textual fica em DOM.
- **Transições:** X→branco, branco→calculadora, 90 days→luz, luz→serviço, serviço→azul/02, Cognexa→preto; implementar como timelines reversíveis de opacidade de overlays + paletas/luzes da cena.
- **Fallback:** se WebGL não inicializar ou o contexto for perdido, exibir versão estática/linear (mesma lógica do reduced-motion) e registrar diagnóstico discretamente; nunca deixar tela preta.
- **Sem screenshot/video da referência** como background ou substituto de cena.

### 3.4 Mobile e tiers de qualidade

- Mesma experiência/ordem, mas com percentuais/trilhos conforme `chapters.json` (ex.: works 6,5–25% mobile vs 8–30,5% desktop; calc 32–38,5% vs 39,5–47,5%). O rebuild deve usar tempos medidos, não copiar cegamente os ranges desktop.
- Qualidade adaptativa: limitar DPR (ex.: proposto `Math.min(devicePixelRatio, 2)` em desktop e `1.5` em mobile, ajustável após profiling), reduzir segmentos de geometria, partículas e pós-processamento em mobile; manter texto/CTAs em DOM.
- Testar em iPhone/Android reais (safe-area, touch, dynamic viewport, 60 Hz/120 Hz) antes de qualquer deploy.

## 4. Conteúdo, calculadora e interações

### 4.1 Conteúdo

- Extrair textos/papéis de `research/measurements/content-inventory.json` para dados de conteúdo autorais no repositório; preservar a ordem e os rótulos observados, incluindo o ledger de 8 subseções e o footer.
- Revisar copy para não incluir marcas de terceiros sem permissão (nomes de projetos/clientes são conteúdo público da referência; avaliar com Jordão o que deve aparecer no rebuild). Aviso de independência: não declarar afiliação oficial; usar `noindex`.
- Header/overlay emitem `noindex`? O `index.html` terá `<meta name="robots" content="noindex, nofollow, noarchive" />`; `vercel.json` adicionará `X-Robots-Tag` na Fase D, após aprovação.

### 4.2 Calculadora (unidade isolada e testável)

Implementar `utils/calculator.ts` com:

- Estado `{worth, leads, closeRate}` e ranges 250–20.000/250; 5–100/1; 1–50/1, defaults 2.500/30/15.
- Cálculo bruto `customers = leads * closeRate / 100`, `annual = round(worth * customers * 12)`, `monthly = round(worth * customers)`.
- Formatação: moeda `R$` no padrão observado (`R2,500`, `R1,000,000`), percentual `%`, clientes com a regra medida (uma casa decimal abaixo de 10; inteiro a partir de 10); testar todos os casos de `INTERACTIONS.md` §3.3 + propriedades de monotonicidade/limites.
- UI: ranges nativos com `<label>`, saídas ao vivo; `aria-live="polite"` discreto para o resultado (proposed); nota e CTA com destinos aprovados.
- Sem `<form>`/submit, sem envio de dados; teclado suportado (Arrow/Home/End), foco visível; ações de contato ficam inertes ou para páginas locais até aprovação.

### 4.3 Menu, foco e acessibilidade

- Replicar visual do menu mobile; implementar foco inicial no primeiro link ou no botão de fechar, prender Tab no overlay, Escape fecha e devolve foco ao hamburger, `aria-expanded`/`aria-controls`, body scroll lock via Lenis/`overflow:hidden`, `inert` no conteúdo de fundo enquanto aberto.
- Skip link, ordem de Tab, outline ciano 2 px offset 3 px; garantir foco visível nos ranges e links mesmo em fundos claros/escuros (o header troca de tema; validar contraste).
- Elementos ocultos (overlays em opacity 0) não devem ser focáveis: usar `inert`/`visibility:hidden`/`display` conforme o estado; threshold de opacidade + eventos de timeline.
- Respeitar `prefers-reduced-motion`; oferecer fallback de movimento reduzido em todos os breakpoints.

### 4.4 Loader e sessão

- Implementar um loader de abertura próprio (texto acessível, canvas/animacão autoral) com timeout máximo e fade curto; registrar `px-intro-seen`? Evitar copiar chaves/nomes da referência; usar estado próprio (`sessionStorage` próprio ou apenas estado em memória). **Proposta:** mostrar loader apenas na primeira visita da sessão, com botão/path para acessibilidade e reduced motion ignorando animação.
- Garantir que o conteúdo principal e a calculadora fiquem operáveis mesmo se o loader/WebGL falhar (timeout + fallback).

## 5. Harness de fidelidade (Fase C, obrigatório)

- **Referência congelada:** usar as capturas privadas E-005–E-009 e manifests de `chapters.json`/`viewports.json`; nunca modificar a referência ou mascarar diferenças para melhorar score.
- **Rebuild:** servir localmente via `npm run dev`/`preview`, capturar com o mesmo protocolo (Chrome/versão/viewport/DPR/fontes/rede) e progresso normalizado; usar saltos determinísticos via API interna sincronizada.
- **Comparação:** SSIM (0–1) + pixelmatch ratio + diff images; relatório por par, mediana, pior caso, agregado por viewport/capítulo e lista ranqueada de mismatches; incluir full-frame com regiões do canvas/DOM; não mascarar silenciosamente movimento.
- **Auto-variância:** como há idle animation, capturar a referência 3× em estados estáticos-chave e calcular variância; comparar fases de movimento equivalentes/curtas gravações quando necessário.
- **Metas propostas:** SSIM mediano ≥0,95 nos estados estáticos primários (stretch), pior caso investigado; cobertura de todos os capítulos, 5 viewports e estados interativos; ≥51 amostras nos perfis primários; desktop ~60 fps, mobile ≥30 fps (idealmente 60) em hardware especificado; 0 erros JS; acessibilidade e build/typecheck/testes passando; noindex verificado.
- **Scripts previstos:** `research:capture`, `visual:capture`, `visual:compare`, `visual:report`, `test:unit`, `test:e2e`, `typecheck`, `build` (nomes conforme README).
- **Relatório final:** `FINAL_REPORT.md` com scores medidos, limitações, self-variance, links para testes; nunca afirmar 95% sem medir.

## 6. Sequência de execução e portões (proposed)

| Etapa | Entregável | Verificação antes de avançar | Portão |
| --- | --- | --- | --- |
| **B0 — Decisões** | Confirmação de IA/recrutador, stack, assets, rotas/CTAs | Checklist do README; nenhum código novo antes | Aprovação explícita de Jordão |
| **B1 — Fundação** | Scaffold Vite/React/TS; tokens CSS (paleta/tipografia); header, nav, footer, ledger estático e estrutura de rotas; loader básico acessível | `npm run build`, typecheck, screenshots estáticas desktop/mobile comparadas com referência; nada de cena ainda | Revisão de Jordão |
| **B2 — Scroll/Overlay** | Lenis+GSAP+ScrollTrigger, trilhos por viewport, stage de overlays, reduced-motion linear, rail/HUD, tema do header | Testes de progresso/reversão/resize; reduced motion; comparar transições 5 viewports | Revisão + aprovação |
| **B3 — Abertura e narrativa inicial** | Cena procedural do hero/KV, stakes, transição X→branco, Position Zero/90 days (DOM/SVG) e transição de luz | SSIM/inspeção nos capítulos iniciais; FPS dentro do orçamento; sem assets originais | Revisão + aprovação |
| **B4 — Galeria de trabalhos** | Sete cenas-pôster autorais, painéis 3D e overlays de works | Cobertura dos 7 itens; mobile; sem imagens proprietárias | Revisão + aprovação |
| **B5 — Calculadora e serviços** | Calculadora acessível + testes unitários; cenas/overlays de serviços; Cognexa e transição azul | Casos de cálculo de INTERACTIONS §3.3; teclado/foco; revisão visual | Revisão + aprovação |
| **B6 — Fechamento, mobile e a11y** | Outro/CTA/footer, menu com focus trap, reduced-motion em todos os breakpoints, safe-area, fallback WebGL | Testes e2e/unit; dispositivos reais; performance; revisão de acessibilidade | Revisão + aprovação |
| **B7 — Harness e relatório** | Scripts de captura/comparação, manifest, self-variance, `FINAL_REPORT.md`; correções dos piores diffs | `npm run build`, typecheck, testes, relatório visual; auditoria de assets/licenças | Revisão + aprovação |
| **B8 — Deploy (Fase D)** | `.vercel.app`, `noindex` HTML + header, README de arquitetura/limitações | Aprovação explícita de Jordão; não enviar ao recrutador automaticamente | Aprovação de deploy |

- Cada etapa terá um registro curto (ex.: `PHASE_B1.md`) e **não** avança sem confirmação explícita, seguindo os portões de fase do produto.
- Sem estimativas de prazo nesta fase; o escopo será refinado depois do Gate A.

## 7. Riscos e mitigação

| Risco | Impacto | Mitigação |
| --- | --- | --- |
| Cena 3D original desconhecida (geometria/câmera/shader) | Fidelidade visual limitada | Inspeção visual por capítulo, testes SSIM/diff, priorizar silhueta/luz/movimento; aceitar diferenças e documentar; opcional gravações/Spector no próprio rebuild |
| Assets proprietários | Não é possível igualar imagens/logotipos | Arte procedural/autoral; avisar no relatório; não baixar/copiar imagens/logo da referência |
| Complexidade de Lenis + GSAP + Three | Jank, drift, bugs de reversão | Um único ticker; refs/imperativos; testes de reversão e resize; orçamento de frame |
| Mobile real fraco | Queda de FPS/travamentos | Tiers de qualidade, DPR limitado, menos partículas/postprocess; testes em dispositivos reais |
| Acessibilidade do menu/overlays | Bloqueio de teclado/leitores | `inert`, foco gerenciado, labels/aria-live, testes e2e; manter DOM semântico |
| Escopo grande | Atraso/qualidade irregular | Etapas B1–B8 com portões; construir primeiro o esqueleto com fidelidade de layout, depois cenas; não iniciar pelo detalhe 3D |
| Vazamento de assets/segredos | Violação do assessment | `.gitignore` para `research/reference/` e `artifacts/visual/`; auditoria antes de commits; nunca source maps/bundles originais |
| Deploy/indexação | Exposição indevida | `noindex` no HTML + header Vercel; privacidade do repo; deploy só com aprovação explícita |

## 8. Critérios de conclusão do rebuild (resumo)

- Implementação autoral, incluindo cena 3D real e scroll reversível — não clone de screenshot.
- Todos os capítulos/interações validados contra a evidência; calculadora com testes; menu/foco acessíveis; reduced-motion funcional; fallback WebGL.
- Harness executado com SSIM/pixelmatch e auto-variância; piores diffs revisados e documentados.
- `npm run build`, typecheck, unit/e2e/visual report aprovados; nenhum erro JS inesperado.
- Nenhum arquivo original/secreto/captura privada no Git ou no build; licenças de fontes/ativos registradas.
- `noindex` verificado na resposta do deploy; README do rebuild com arquitetura, limitações e resultados.
- Jordão entende e pode explicar todas as decisões; deploy e envio ao recrutador só após aprovação explícita.

## 9. Perguntas para o Gate A (aguardando Jordão)

1. A assistência de IA está permitida pelo recrutador? (Se não puder confirmar ainda, registrar como risco e não enviar.)
2. Aprovado seguir para a Fase B com a proposta de stack e a política de assets autorais?
3. Quer que a Fase B comece por **B1 (fundação estática + header/ledger/footer)** ou prefere uma rodada curta de capturas adicionais/vídeo antes?
4. A rota principal deve ser `/experience` (com `/` redirecionando) ou o app pode servir a experiência em `/`?
5. Os CTAs de contato/WhatsApp devem apontar para páginas locais demonstrativas ou para os destinos observados? (Nada será enviado automaticamente.)
