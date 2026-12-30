# Position Xero — local demo (Phase 2)

Projeto local de avaliação com:

- **`/`** — a **primeira página original restaurada**: a experiência imersiva preservada (Three.js/GSAP/Lenis + 5 canvases), com badge de demo e guardião de CTAs externos. Os links dessa página abrem as novas páginas da Fase 2.
- **`/experience`** — mesmo showcase imersivo (alias direto).
- **`/home`** — homepage convencional criada na Fase 2 (mercado, planos, prévia do portfólio, promessas e FAQ), agora acessível pela marca/links das páginas internas, sem substituir a raiz.

> **Recruitment demo · no real transactions.** Nada é enviado, cobrado, publicado ou apresentado como site oficial. Todas as páginas usam `noindex, nofollow, noarchive`. **Não há deploy configurado ou executado.**

## Rodar localmente

```bash
npm install
npm run dev
# http://127.0.0.1:5173/            → primeira página original / imersivo
# http://127.0.0.1:5173/experience  → mesmo showcase imersivo
# http://127.0.0.1:5173/home        → homepage convencional da Fase 2
```

Build/preview:

```bash
npm run build
npm run preview
# http://127.0.0.1:4173/, /experience e /home
```

## Rotas e fluxos

- **54 rotas em escopo:** 52 pathnames HTML verificados no crawl + `/services` (secundária do briefing) + `/home` (home convencional local realocada da raiz por pedido do usuário). Cobertura: 54/54 implementadas, verificadas e alcançáveis; 0 links internos quebrados/desconhecidos/placeholders.
- **P0/raiz:** `/` e `/experience` são o showcase imersivo original; `/home` é a homepage convencional da Fase 2.
- **P1:** `/packages`, `/sign-up`, `/get-started`, `/work`, `/about`, `/contact`, `/how-we-work`, `/faq`, `/blog/`, 21 artigos, `/cognexa`, `/seo`, `/web-design-south-africa`, `/seo-south-africa`, `/website-cost-calculator-south-africa`, `/subscription-agreement`, `/terms`, `/privacy`.
- **P2:** localizações (Pretória/Johannesburg), guias de preço/builder, estatísticas, `/careers` + 3 vagas.
- **Moeda/billing:** ZAR e USD (fixture demo rotulada), monthly/yearly; `yearly = 11 × monthly`. Query de sign-up validada com fallback documentado.
- **Demo local:** checkout com sucesso/falha/cancelar/retry e recibos `DEMO-PAY-…`; onboarding `DEMO-ONB-…`; contato `DEMO-MSG-…`; candidatura `DEMO-APP-…`. Nenhum dado real precisa ser informado; use dados sintéticos.
- **Externo:** WhatsApp, telefone, e-mail, redes e sites de clientes só abrem por confirmação explícita (ou ficam em preview de mensagem sintética). Nada é enviado automaticamente.

## Testes

```bash
npm run test:unit        # 18 testes (node:test)
npm run test:e2e         # 19 cenários Playwright (build + Chrome headless)
npm run test:visual      # 64 capturas em 5 viewports + SSIM/diff
npm run test:navigation  # auditoria BFS de rotas/links/404
npm test                 # tudo em sequência
```

- `playwright-core` usa o Chrome instalado do sistema; defina `CHROME_PATH` se necessário.
- O comparador visual usa Python com Pillow/numpy; por padrão o script chama `${VISUAL_PYTHON:-/usr/bin/python3}`; em outra máquina use `VISUAL_PYTHON=python3 npm run test:visual` após instalar as libs.

### Últimos resultados efetivos
- Build Vite 8.4.6: **PASS**.
- Unitários: **18/18 PASS**.
- E2E: **19/19 PASS** — nenhum request externo ou método mutante (`POST/PUT/PATCH/DELETE`) em nenhum cenário; 0 erros de runtime.
- Navegação: **54/54** rotas, 0 links quebrados/desconhecidos/placeholders.
- Visual (após passada mobile): 58 pares comparados; SSIM mediano geral **0,6645**; `/experience` fim **0,8262** e topo **0,7931**; páginas convencionais **0,6389**; mobile 390×844 **0,6940** e 360×800 **0,6804**. O alvo stretch de 0,95 **não foi atingido** em todas as páginas autorais — ver limitações no relatório visual.
- Performance headless (E19, 3 s scroll): última execução **30,0 fps médios** (91 frames, frame médio 33,33 ms, pior 33,4 ms) sob carga do host (load ~7,9); execuções anteriores idênticas: **57–60 fps**, pior frame 16,8–166,7 ms. O teste exige ≥30 fps e passou. Baseline headed da Fase 1: 120 fps.

## Limitações principais

- Páginas convencionais e conteúdo editorial são **implementações/textos autorais** inspirados no inventário público, não clones de HTML/CSS/JS nem cópia de prosa original. A passada mobile alinhou cabeçalho, tipografia, botões, gutters e ritmo ao layout de referência (SSIM mobile ~0,69), mas não é pixel-perfect absoluto (páginas ainda em ~0,59–0,71; `work` ~0,44 por usar arte própria no lugar das mídias proprietárias).
- O `/` e `/experience` mantêm o runtime capturado com autorização declarada do cliente; os demais fluxos foram implementados sem copiar código original.
- Resumos legais são demonstrações não vinculantes; preços são snapshot datado (29 Dez 2026), não oferta vigente.
- Sem dispositivo móvel real, leitor de tela, axe/Lighthouse, zoom 200% ou lint/typecheck (projeto JS/ESM; build + testes).
- **`vercel.json` da Fase 1 não foi alterado** por instrução. Antes de qualquer hospedagem futura, ele precisará manter `/` em `index.html` (imersivo), `/experience` para `experience.html` e adicionar fallback SPA para `/home.html`; nada de Vercel foi executado.

## Documentação

- `docs/phase-2-flow-report.md` — jornadas, resultados E2E e limites real/demo.
- `docs/phase-2-visual-report.md` — método, scores SSIM, piores/melhores pares e limitações.
- `docs/phase-2-test-report.md` — comandos, contagens e evidências.
- `docs/phase-2-handoff.md` — arquitetura, rodar/testar, revisão e pré-requisitos de hospedagem futura.
- `docs/phase-2-route-inventory.json` e `docs/phase-2-navigation-audit.json` — inventário final e auditoria.
- `docs/reverse-engineering/` — inventário/fluxos de referência pré-implementação.
- `research/reports/` — oito relatórios da Fase 1 (stack, visual spec, cena 3D, timeline, interações, responsivo, performance, plano).
- `artifacts/visual/phase-2/` e `research/reference/` — capturas privadas (ignoradas pelo Git).

## Privacidade e autorização

Os assets de marca, imagens de projetos, fontes e o bundle do `/experience` foram capturados após Jordão declarar autorização do cliente para engenharia reversa. Mantenha o repositório privado e não publique sem aprovação. O novo site convencional não deve ser apresentado como site oficial. Nenhum deploy foi feito.
