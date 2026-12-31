# Phase 2 — test report

> **Superseded by Phase 3.** This report documents the earlier revision that embedded files captured from the original site. For the current independent implementation and fresh evidence see `docs/phase-3/final-report.md`, `docs/phase-3/architecture.md` and `docs/phase-3/visual-review.md`.

## 1. Comandos executados
| Comando | Escopo | Resultado |
| --- | --- | --- |
| `npm run build` | Vite 8.4.6, entradas `index.html` (imersivo raiz), `experience.html` e `home.html` (SPA) | **PASS** |
| `npm run test:unit` | `node --test tests/unit/*.test.mjs` | **18/18 PASS** |
| `npm run test:e2e` | `npm run build && node tests/e2e/run.mjs` (Chrome headless Playwright) | **19/19 PASS** |
| `npm run test:visual` | build + harness Playwright (64 capturas) + `compare-visuals.py` | **PASS de execução**; scores abaixo do alvo em páginas autorais (ver §4) |
| `npm run test:navigation` | build + audit BFS Playwright | **54/54 rotas**, 0 links quebrados/desconhecidos/placeholders |
| `npm test` | sequência completa unit → e2e → visual → navigation | **exit 0**; após o ajuste final de raiz (`/` imersivo + `/home`), os quatro blocos foram reexecutados individualmente e passaram |

Não existem scripts de `lint` ou `typecheck` porque o projeto é JavaScript/ESM sem TypeScript; não foram inventados. O código novo é small-business demo com módulos puros testados por `node:test`.

## 2. Build
```text
dist/index.html                                   53.71 kB │ gzip: 13.87 kB   (imersivo original na raiz)
dist/experience.html                             53.71 kB │ gzip: 13.87 kB   (alias /experience)
dist/home.html                                    1.57 kB │ gzip: 0.73 kB   (SPA convencional)
dist/assets/home-*.css                            71.36 kB │ gzip: 14.50 kB
dist/assets/modulepreload-polyfill-*.js            0.66 kB │ gzip: 0.39 kB
dist/assets/home-*.js                            202.96 kB │ gzip: 59.82 kB
✓ built in ~130ms (Vite 8.4.6)
```
Os arquivos de `public/` (runtime imersivo, fontes, imagens, manifest, guards) são copiados para `dist/` pelo Vite. O build é estático e não requer backend.

## 3. Unit tests (18/18)
- `pricing.test.mjs` (9): 4 planos, yearly = 11× mensal em ZAR e USD, formatação `R499`/`$49.90`, parsing/round-trip de query, fallbacks documentados (`minimum`/`monthly`), cobertura de mailboxes/minutos, anual default, package fit, calculadora de custo defaults `R7,490–R11,812` / `R4,490–R8,812`, package route `R11,099–R12,185`, quote-only para loja/booking/10+ páginas, clamp de números inválidos.
- `forms.test.mjs` (9): validação signup/contato/carreira/onboarding, email/telefone/URL, file limits, idempotência e retry do pagamento demo, ausência de duplicação em contato/carreira/onboarding, manifesto editorial (21 artigos únicos, 3 guias, 3 categorias), cobertura de serviços/legal/careers/âncoras de portfólio.

## 4. E2E (19/19) — evidência e resultados
Resultado estruturado: `docs/phase-2-test-results.json` (20 entradas: E01–E19 + `E19-metrics`). Cada cenário usa um contexto novo e falha se houver `pageerror`, `console.error`, requisição local falha, host externo ou método diferente de GET/HEAD/OPTIONS.

| Cenário | Resultado | O que foi verificado |
| --- | --- | --- |
| E01 | PASS | `/` imersivo original (5 canvases) → PACKAGES abre página nova → marca do SPA leva a `/home` → scroll restaurado (~700 px) após round trip → logo do `/experience` volta à raiz |
| E02 | PASS | Imersivo 0→100%: 5 canvases, works em 10%, calc em 42%, service em 60%, CTA/footer no fim |
| E03 | PASS | skip link no 1º Tab; More/Escape; dark↔light; menu mobile com foco/Escape; navegação; sem overflow |
| E04 | PASS | card de trabalho → `/work#tiny-homes-sa`; âncora no topo; modal de domínio externo sem abrir aba |
| E05 | PASS | 4 planos × monthly/yearly × ZAR/USD; query/histórico/back; fallback de query inválida |
| E06 | PASS | erros obrigatórios + email/telefone + agreement; checkout fechado; zero chamada de pagamento |
| E07 | PASS | demo checkout: falha → cancelamento → sucesso; recibo sintético `DEMO-PAY-…`; sem campos de cartão |
| E08 | PASS | growth/yearly pré-selecionados; preview de imagem local; skip; falha→retry→`DEMO-ONB-…` |
| E09 | PASS | calculadora de receita: defaults, mínimo, máximo, intermediário e ausência de NaN/Infinity |
| E10 | PASS | 6 grupos; Standard→Growth→quote; URL/inputs de share; clipboard; sem dados pessoais na URL |
| E11 | PASS | contato e carreira: validação, falha/retry, confirmação local, sem upload/envio |
| E12 | PASS | 24 cards, URLs de artigo distintas, FAQ por teclado (Enter), serviços e páginas locais |
| E13 | PASS | sign-up → terms → retorno mantém negócio/nome/email/agreement; 3 páginas legais renderizam |
| E14 | PASS | WhatsApp preview, tel/mailto bloqueados, domínio de projeto em modal; experience também protegido |
| E15 | PASS | todas as 54 rotas (com query de sign-up, `/`, `/experience` e `/home`) retornam 200 com `h1`/`#main`/noindex; reload/histórico |
| E16 | PASS | varredura de links em 13 páginas: 0 href vazio/`#`/javascript/desconhecido; 404 útil |
| E17 | PASS | 390 e 360 sem overflow em 9 páginas; skip link; reduced-motion cai em `no-3d` (doc < 20k, ≤3 canvases) |
| E18 | PASS | meta noindex em todas as rotas testadas, badge persistente, sem requests externos/mutantes |
| E19 | PASS | imersivo 5 canvases/WebGL 1440×900; 3 s de scroll; sem canvas vazado no retorno ao SPA |

### Performance (E19, última execução)
- Chrome headless Playwright, Apple M4 Pro, 1440×900, DPR 1, 3 s de scroll linear até `maxScroll` 31.229 px.
- **30,0 fps médios**, 91 frames, frame médio 33,33 ms, pior frame 33,4 ms — execução feita com o host sob carga (load average ~7,9, 54 processos Chrome no sistema).
- Em execuções idênticas anteriores variou entre 57,0 e 60,0 fps, com pior frame de 16,8 a 166,7 ms (ruído de scheduling do headless); a variação é registrada, não escondida. O limite do teste (≥30 fps) passou em todas. Baseline headed da Fase 1: 120 fps, 0 long tasks.
- O teste confirma 5 canvases, `no-3d=false`, canvas principal 1440×900, e 0 canvases após navegar de volta ao SPA.

## 5. Capacidade de navegação e rotas
`docs/phase-2-navigation-audit.json`:
- **Expected/in-scope:** **54** (52 pathnames únicos do crawl + `/services` secundário + `/home`, homepage convencional realocada da raiz por pedido do usuário).
- **Implemented / verified / reachable from roots:** **54 / 54 / 54**.
- **Broken internal links:** 0. **Unknown internal links:** 0. **Placeholder links:** 0. **Runtime errors:** 0.
- **External domains intentionally not rebuilt:** 19 (WhatsApp, redes sociais, domínios de clientes, diretórios etc.) — todos passam pelo guardião de CTA.
- **Non-page text assets:** `/robots.txt`, `/llms.txt`, `/pricing.md` não são rotas HTML e não foram recriados como páginas.
- **Variantes de query implementadas:** `package=minimum|standard|growth|full-house`, `billing=monthly|yearly`, `currency=ZAR|USD`; entradas inválidas são normalizadas para `minimum`/`monthly` e moeda preferida, com aviso visual.
- **Fluxo de compra:** `/packages` → `/sign-up?...` → checkout demo → `/get-started?...` → sucesso local.

## 6. Isolamento de rede e segurança
- Todos os 19 cenários passaram com **0 requisições externas** e **0 métodos mutantes** (POST/PUT/PATCH/DELETE) durante carregamento e uso.
- O guardião de CTA não abre WhatsApp, telefone, e-mail, redes ou sites de clientes automaticamente; apenas “Open external site” (para URLs http/https que não sejam WhatsApp) abre uma nova aba após clique explícito. Nenhum teste clica nesse botão, para manter isolamento.
- Nenhum campo de cartão, senha, token de pagamento ou provider é solicitado; recibo usa `DEMO-PAY-…`, contatos `DEMO-MSG-…`, candidatura `DEMO-APP-…`, onboarding `DEMO-ONB-…`.
- Formulários e rascunhos usam apenas `sessionStorage`/`localStorage` locais; arquivos usam `URL.createObjectURL` e nunca são enviados.
- `noindex, nofollow, noarchive` está no HTML das duas entradas SPA/imersiva e em todas as rotas servidas pelo fallback.

## 7. Acessibilidade, mobile e reduced motion
- Coberto por E03/E12/E17: skip link, foco visível, menu mobile com foco inicial/Escape/devolução de foco, FAQ via teclado, contraste de foco (#ff6a1f), larguras 390/360 sem overflow, `prefers-reduced-motion`.
- Reduced motion no imersivo: `body.no-3d`, documento curto, sem canvas WebGL principal; fallback original do runtime.
- **Não coberto:** teste com leitor de tela (NVDA/VoiceOver), axe-core/Lighthouse automático, zoom 200%, orientação paisagem, iPhone/Android reais, safe-area/notch, tema de alto contraste e foco do menu original do `/experience` (preservado como estava; o foco trap proposto foi implementado apenas no menu SPA convencional).

## 8. Falhas conhecidas, bloqueios e critérios não atingidos
1. **Alvo visual de 0,95 não atingido em todas as páginas convencionais.** Após a passada mobile: mediana SSIM 0,6389 em 50 pares (mobile 390×844 = 0,6940; 360×800 = 0,6804; tablet 0,4782); `/experience` fim 0,8262 e topo 0,7931. Motivo: páginas convencionais foram escritas de forma independente, com composição/ativos originais (ex.: `work` ~0,44 por usar arte própria no lugar das mídias proprietárias), sem copiar CSS/HTML da referência; o topo do imersivo é animação time-based e o harness não mascara a cena. Nenhum score foi fabricado ou omitido.
2. **Sem dispositivo móvel real / Lighthouse / WebPageTest.** O headless mostrou 57–60 fps; não representa celulares reais. A fidelidade mobile foi medida por screenshots e estilos computados em 390×844/360×800, não por aparelho físico.
3. **Sem lint/typecheck** definidos; projeto novo é JS/ESM e valida por build + testes.
4. **Legal e artigos são resumos originais**, não os textos completos da referência; precisam de revisão de conteúdo antes de qualquer uso comercial.
5. **Vercel não foi tocado** por instrução. O `vercel.json` herdado da Fase 1 ainda rewrita `/experience` para `/index.html`; como a raiz `/` agora é o imersivo e o SPA vive em `/home.html`, ele precisará ser atualizado quando Jordão for hospedar (ver `phase-2-handoff.md`).
6. **Nenhum deploy, Vercel CLI, DNS, e-mail ou submissão ao recrutador foi executado.**

## 9. Evidências
- `docs/phase-2-test-results.json` — resultados E2E + métricas E19.
- `docs/phase-2-navigation-audit.json` — auditoria de rotas/links/404.
- `artifacts/visual/phase-2/visual-report.json` — SSIM/diff.
- `docs/phase-2-route-inventory.json` — cobertura final das rotas.
- `research/measurements/phase2-crawl.json` — crawl da referência.
- `artifacts/visual/phase-2/` — capturas privadas do rebuild (ignoradas pelo Git).
