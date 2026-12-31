# Phase 2 — handoff

> **Superseded by Phase 3.** This report documents the earlier revision that embedded files captured from the original site. For the current independent implementation and fresh evidence see `docs/phase-3/final-report.md`, `docs/phase-3/architecture.md` and `docs/phase-3/visual-review.md`.

## 1. Estado
- Projeto local em `/Users/jordaovictorpinheiro/orca/projects/position-xero-reverse`.
- Builds e testes executados localmente; **nada foi commitado, enviado ou publicado**. Não houve deploy, comando Vercel, DNS, e-mail ou submissão ao recrutador.
- **`/` foi restaurada como a primeira página original** (showcase imersivo, runtime/3D/animações capturados) e **`/experience`** é o alias direto; os links da raiz abrem as novas páginas da Fase 2. A home convencional criada na Fase 2 foi preservada em **`/home`**, acessível pela marca/links das páginas internas. A expansão para o site convencional é implementação própria em JavaScript/ESM + Vite.

## 2. Como rodar
```bash
npm install
npm run dev
# http://127.0.0.1:5173/            (primeira página original / imersivo)
# http://127.0.0.1:5173/experience  (mesmo showcase imersivo)
# http://127.0.0.1:5173/home        (home convencional da Fase 2)
```

Build e preview locais:
```bash
npm run build
npm run preview
# http://127.0.0.1:4173/, /experience e /home
```

Testes:
```bash
npm run test:unit        # 18 testes; node:test
npm run test:e2e         # 19 cenários; build + Playwright headless
npm run test:visual      # build + 64 capturas + SSIM via Python/Pillow/numpy
npm run test:navigation  # build + auditoria BFS de links/rotas
npm test                 # tudo em sequência
```

**Dependências de teste:** Playwright usa `playwright-core` com o Chrome instalado em `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome` (ou defina `CHROME_PATH`). O comparador visual usa Python com Pillow/numpy; neste Mac o `python3` padrão do PATH não tinha Pillow, por isso o script usa `${VISUAL_PYTHON:-/usr/bin/python3}`. Em outra máquina, rode `VISUAL_PYTHON=python3 npm run test:visual` após instalar `pillow` e `numpy`.

## 3. Arquitetura
- `index.html` e `experience.html`: página imersiva original (a raiz `/` e o alias `/experience`).
- `home.html` + `src/main.js`: SPA vanilla com History API; renderiza a home convencional em `/home`, todas as rotas internas e fallback para 404 útil.
- `src/lib/`: pricing/query (`pricing.js`), calculadora de custo (`cost-calculator.js`), validação/formulários (`forms.js`), prefs/drafts (`prefs.js`), adapter mock em memória (`demo-service.js`).
- `src/content.js` + `src/content-pages.js`: dados autorais de projetos, guias/artigos, serviços, vagas, FAQ e resumos legais; fatos públicos com data de referência.
- `src/pages/`: home (`/home`), packages, sign-up, get-started, cost-calculator, static (work/about/how-we-work/faq/blog/artigo/serviços/cognexa/legal/404), contact-careers.
- `src/ui.js`: header/footer, hero, cards, planos, tabela, accordions e campos.
- `src/styles.css`: design tokens claros/escuros, componentes, breakpoint estrutural em 940 px para o menu SPA e 768 px referenciado da Fase 2, grids responsivos.
- `index.html`/`experience.html`: HTML original da experiência capturado (Fase 1) com runtime vendorizado em `public/assets`; recebeu `/demo-guards.css` e `/demo-guards.js`.
- `public/demo-guards.js/.css`: badge global “Recruitment demo · no real transactions” e modal de CTA externo (WhatsApp/tel/mailto/sites/sociais).
- `vite.config.js`: entradas `index.html`, `experience.html` e `home.html`; `/experience` → `/experience.html`; rotas SPA sem extensão → `/home.html`; `/` continua sendo `index.html` (imersivo).
- Fontes novas auto-hospedadas: `public/fonts/GeneralSans-Semibold.woff2` e `Satoshi-Variable.woff2` (observadas no site padrão e baixadas para uso local; usar a licença oficial Fontshare para redistribuição pública).

## 4. O que está funcionando
- `/` e `/experience` imersivos originais (links da raiz abrem as páginas novas) + `/home` convencional da Fase 2, com navegação bidirecional e restauração de scroll no back.
- 54 rotas locais:
  - P0/raiz: `/` e `/experience` (imersivo); `/home` (home convencional da Fase 2).
  - P1: packages, sign-up com variantes de plano/billing/moeda, get-started, work, about, contact, how-we-work, faq, blog + 21 artigos, cognexa, seo, web-design-south-africa, seo-south-africa, website-cost-calculator, subscription-agreement/terms/privacy.
  - P2: web-design-pretoria/johannesburg, seo-pretoria/johannesburg, ai-seo-south-africa, web-design-prices-south-africa, free-website-vs-website-builder, south-africa-small-business-website-statistics, careers + ads-manager/sales-closer/full-stack-developer.
  - Secundária: `/services`.
- Fluxos funcionais testados:
  - planos e billing/moeda → sign-up → checkout demo (sucesso/falha/cancelar/retry) → recibo sintético → onboarding → sucesso;
  - calculadora de custo com seis grupos, package fit, quote-only, share URL e cópia;
  - contato e candidatura com validação, falha/retry, sucesso local, sem envio/uploads;
  - FAQ por teclado, dark mode persistido, menu mobile com foco/Escape, 404 útil, links legais com retorno ao rascunho;
  - guardião de CTA externo em todas as rotas, inclusive no imersivo.
- Métricas atuais:
  - E2E: **19/19 PASS**;
  - unitários: **18/18 PASS**;
  - navegação: **54/54** rotas alcançadas/verificadas, **0** links quebrados/desconhecidos/placeholders;
  - visual: 58 pares comparados, SSIM mediano **0,6645** (experiência fim **0,8262**, topo **0,7931**; páginas autorais **0,6389**; mobile 390 **0,6940**, mobile-small 360 **0,6804**; `work` ~0,44 por arte própria).

## 5. Limitações e decisões para revisão
1. **Fidelidade visual das páginas convencionais:** o alvo stretch de 0,95 não foi atingido. As páginas são implementações autorais com a mesma paleta, tipografia e hierarquia, não clones do HTML/CSS original. Se o cliente exigir fidelidade pixel-level também nas páginas internas, é necessário mais uma rodada de design/ajuste usando as capturas privadas como referência.
2. **Conteúdo editorial:** artigos, guias, resumos legais e boas práticas são textos autorais condensados; não substituem os textos completos originais nem aconselhamento jurídico. Revisar tom, promessas e preços antes de qualquer uso externo.
3. **Promoções:** preços são um snapshot datado (29 Dez 2026) e não uma oferta comercial vigente. Não há contagem regressiva nem alegação de disponibilidade atual.
4. **Calculadora de custo:** defaults e faixas de pacotes são ancorados aos números públicos observados; freelancer/agência e alguns cenários de builder são aproximações explicitamente rotuladas como demo. Não é cotação.
5. **Formulários/arquivos:** todo o fluxo é local e some ao fechar a aba; nenhum dado persiste em servidor. Onboarding tem 16 seções agrupadas; campos opcionais raros podem ter sido consolidados em relação aos 120 controles observados.
6. **Acessibilidade:** não houve teste com leitor de tela, axe/Lighthouse, zoom 200% ou dispositivo real. O menu original do `/experience` não recebeu focus trap novo; o menu do SPA convencional tem foco/Escape/restauração.
7. **Performance:** última medição headless: 30,0 fps médios (91 frames, frame médio 33,33 ms, pior 33,4 ms) em 1440×900 no Apple M4 Pro com o host sob carga (~7,9); execuções anteriores idênticas variaram 57–60 fps. O teste exige ≥30 fps. Não representa mobile real. O baseline headed da Fase 1 (120 fps) está em `research/reports/PERFORMANCE_BASELINE.md`.
8. **Dependências de teste:** `playwright-core` usa Chrome do sistema; `test:visual` depende de Pillow/numpy. Não há lint/typecheck configurados.
9. **Autorização:** o cliente foi informado como autorizando a engenharia reversa e o uso dos assets/runtime capturados; isso precisa estar alinhado com o recrutador antes de qualquer envio. A home e páginas novas não copiam HTML/CSS/JS da referência.

## 6. Hospedagem futura — pré-requisitos (NÃO executar agora)
- Nada de Vercel foi alterado nesta fase. O `vercel.json` existente ainda reflete a Fase 1 e aponta `/experience` para `/index.html`, enquanto o SPA agora vive em `/home.html`; quando Jordão solicitar hospedagem, ele precisará ser revisto para:
  - build `npm run build`, output `dist`;
  - manter `/` servindo `index.html` (imersivo) e rewrite de `/experience` e `/experience/` para `/experience.html` (ou `/`);
  - rewrite de `/home` para `/home.html` e fallback de todas as rotas SPA sem extensão para `/home.html` (sem capturar `/assets`, `/img`, `/fonts`, `/css`, `/js`);
  - manter `X-Robots-Tag: noindex, nofollow, noarchive` em todas as respostas;
  - confirmar que `/experience.html` não é indexado como duplicata;
  - manter o repositório privado e os assets proprietários fora de qualquer distribuição pública.
- O build local já é estático e deployment-ready; o preview usa plugin de rewrite apenas para desenvolvimento/teste.

## 7. Checklist de revisão para Jordão
- [ ] Ler `docs/phase-2-flow-report.md`, `docs/phase-2-visual-report.md`, `docs/phase-2-test-report.md`.
- [ ] Abrir localmente `/` (primeira página original), `/experience` e `/home` em desktop e 390 px; percorrer Home convencional → Showcase → Work → Packages → Sign-up → Onboarding e conferir os links da raiz imersiva.
- [ ] Revisar textos autorais e preços/datas; confirmar se pode usar os nomes públicos de clientes e links externos.
- [ ] Revisar a decisão de manter o runtime original no `/experience` e o uso de fontes/assets capturados.
- [ ] Decidir se o alvo visual das páginas convencionais precisa subir acima do resultado atual (SSIM ~0,64; mobile ~0,69; `work` ~0,44) antes de hospedar.
- [ ] Confirmar que IA foi permitida no processo e que a submissão será revisada/assumida por Jordão.
- [ ] Somente depois, pedir a hospedagem em prompt separado; não houve deploy.

## 8. Evidências
- `docs/phase-2-route-inventory.json`
- `docs/phase-2-navigation-audit.json`
- `docs/phase-2-test-results.json`
- `artifacts/visual/phase-2/visual-report.json`
- `docs/reverse-engineering/phase-2-route-inventory.json` e `phase-2-flows.md`
- `research/measurements/phase2-crawl.json`, `phase2-styles.json`
- `research/reference/phase-2/` (privado, ignorado pelo Git)
- `artifacts/visual/phase-2/` (privado, ignorado pelo Git)
