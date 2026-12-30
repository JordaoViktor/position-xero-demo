# Phase 3 — Independent Immersive Rebuild

**Branch:** `feat/independent-immersive-experience` (local only; no push, merge or deploy)  
**Status:** Phase 1 (provenance & scope) — awaiting owner review  
**Scope:** `/` and `/experience` first; preserve and sanitize the conventional site and its 54-route inventory.

> This document records the audit of `main` (commit `04209a4`) and the technical decisions proposed before any implementation starts. Nothing was deleted, installed or deployed to produce this report.

---

## 1. Provenance audit (read-only)

### 1.1 Tracked inventory (`git ls-files`)

- 400 tracked files, 24.70 MB total.
- `research/` 220 files / 14.91 MB · `public/` 131 / 3.49 MB · `src/` 17 / 335 KB · `docs/` 13 / 5.72 MB · `scripts/` 6 / 33.7 KB · `tests/` 3 / 58.1 KB · root 9 files.
- Ignored (not tracked): `artifacts/visual/**`, `research/reference/**`, `.vercel`, `.env*`, `node_modules/`, `dist/`.

### 1.2 Captured or uncertain material (to remove from the deliverable)

| Path | Files / size | Finding | Action |
| --- | --- | --- | --- |
| `index.html`, `experience.html` | 2 / 53.6 KB each, byte-identical | Captured shells; header says the runtime was captured; load `/assets/experience-Dig7yGHz.js`, `ui-*.js/css`, `modulepreload-polyfill-*`; reference `currency.css/js` | Replace both with authored shell importing the new experience entry |
| `public/assets/` | 99 files | 127 files in `public/` match `research/intercepted/raw/**` by SHA-256. Captured: `experience-Dig7yGHz.js` (751 KB), `experience-Bk8K5RnL.css`, `ui-BhZgA_Se.css`, `ui-Bhzuwrbn.js`, `modulepreload-polyfill-B5Qt9EMX.js`, plus 94 hashed Archivo/IBM Plex Mono/Inter font files | Delete the whole folder; reinstall official libraries and fonts from npm |
| `public/img/` + `public/site.webmanifest` | 24 + 1 files | Client project photos (`works/*.jpg`), `founders.jpg`, blog photos (`photo-*.jpg`), `og-image.jpg`, app icons, webmanifest — identical to captured mirror | Delete; replace with generated original demo art, new favicon, neutral manifest |
| `public/js/currency.js`, `public/css/currency.css` | 2 files | Part of captured runtime (identical to mirror); only consumed by captured shells | Delete; conventional site uses authored `src/lib/prefs.js` |
| `research/intercepted/` + `research/intercepted-capture.*` | 128 + 3 files | Raw mirror of the original site (JS/CSS/HTML/fonts/images) | Delete |
| `research/measurements/` | 59 files / ~11 MB | DOM/timeline/performance dumps captured from the original runtime | Delete (new measurements will be produced from the new build) |
| `research/scripts/` | 19 files | Probes written against the original site/captured runtime | Delete |
| `public/fonts/` | 2 files (GeneralSans, Satoshi) | Not in mirror, but no license/source record; provenance unverified | Replace with official licensed fonts (decision D4) |
| `docs/media/` | 4 files | `root-scroll.gif` and `experience`-derived captures show the captured runtime; `home/packages/work.jpg` will be outdated after content migration | Delete now; regenerate from the new build in Phase 6 |
| `docs/reverse-engineering/phase-2-flows.md` | 1 file | High-level behavioral notes | Keep as behavioral spec only (not a code reference); owner may also choose to remove |
| `research/reports/` | 9 files | Phase 1 narrative reports (stack, visual spec, 3D scene, timeline, interactions, responsive, performance, plan) | Keep as high-level behavioral notes; flagged for owner review (not used as implementation source) |
| `docs/reverse-engineering/phase-2-route-inventory.json` | 53 routes | Route contract used by tests | Keep and rename/move into `src/data/` or keep path; treat as contract, not design |
| `docs/phase-2-*.md/.json` | 7 files | Historical reports of the captured-runtime build | Keep as truthful history; superseded by Phase 3 evidence; remove any unsupported authorization claim in README |

### 1.3 Authored material retained

- `home.html` (authored SPA shell), `src/main.js`, `src/ui.js`, `src/styles.css`, `src/pages/**` (8), `src/content.js`, `src/content-pages.js`, `src/lib/**` (pricing, prefs, cost-calculator, demo-service, forms).
- `public/demo-guards.js`, `public/demo-guards.css` (authored demo guards; not in mirror).
- `vite.config.js`, `vercel.json`, `package.json`, `scripts/**` (authored harness scripts — to be adapted), `tests/**` (to be adapted).
- `docs/reverse-engineering/phase-2-route-inventory.json` (route contract).

### 1.4 Real-world identifiers embedded in authored code (to sanitize)

| Category | Current values | Location |
| --- | --- | --- |
| WhatsApp / phone | `https://wa.me/27662412155`, `tel:+27662412155`, “+27 66 241 2155”, “066 241 2155” | `src/ui.js:33`, `src/pages/home.js:5,37`, `packages.js:5`, `signup.js:51`, `static.js:105`, `contact-careers.js:7,23,59` |
| Email | `mailto:hello@positionxero.com` | `src/pages/contact-careers.js:59` |
| Client projects + external domains | 11 entries: The Vault SA, Vital Socks, Otaku TCG, Cognexa, Tiny Homes SA, Dynamic Auctioneers, Austek Engineering, Cajee Botes, Peak Leads, Otaku Kulture, D&D Luxury (and their `.co.za/.com` URLs) | `src/content.js:9-80`, `src/pages/static.js:206`, tests |
| Brand copy / dated snapshot | “reference snapshot 29 Dec 2026”, package promises, FAQ answers about the real agency | `src/content.js`, `src/content-pages.js` |
| Media | Client work photos, founders photo, blog stock photos (`photo-*`), OG image, icons | `public/img/**` |

Authored demo scaffolding already synthetic and reusable: `DEMO-PAY/ONB/MSG/APP-*` IDs (`src/lib/demo-service.js`), `alex@example.test`, `+27 00 000 0000`, `Demo Plumbing Co.`, `example.test/example` placeholders, `px-demo:*` storage keys, demo-guards, `noindex` meta and Vercel header.

### 1.5 Test and harness coupling (must be adapted, not lowered)

- **E2E (`tests/e2e/run.mjs`, 644 lines):** waits on captured flag `body[data-gl-ready="true"]` (9 call sites); asserts old immersive DOM ids used by the captured runtime (`#calc-worth`, `#calc-leads`, `#calc-close`); expects real work anchors/pages (`/work#tiny-homes-sa`, `#vital-socks`, `tinyhomesa.com`, `vitalsocks.co.za`); reads `docs/reverse-engineering/phase-2-route-inventory.json`; writes `docs/phase-2-test-results.json`; monitors external/non-GET requests, console errors, `DEMO-*` flows.
- **Unit (`tests/unit/*.mjs`, 18 cases):** synth data validation, exact 21 article slugs, plans/currency/yearly rules, and project ids including real client ids (`tiny-homes-sa`, `otaku-kulture`, `cajee-botes`, `vital-socks`, `austek-engineering`, `peak-leads`).
- **Navigation audit (`scripts/navigation-audit.mjs`):** BFS over 54 routes; waits on `data-gl-ready`; writes `docs/phase-2-navigation-audit.json`.
- **Visual harness (`scripts/visual-harness.mjs` + `compare-visuals.py`):** 64 captures in 5 viewports into `artifacts/visual/phase-2/`; compares against private `research/reference/**` (not tracked); waits on `data-gl-ready`; hard-codes old experience slugs (`experience-top/bottom`) and real project names in form fills.
- **Other scripts:** `capture-readme-gif.mjs` (waits on `data-gl-ready`; output is the old captured runtime), `capture-local-progress.mjs` / `validate-local.mjs` (CDP 9222 against old runtime selectors), `compare-visuals.py` (reference paths, old manifest).

### 1.6 Configuration

- `vite.config.js`: MPA inputs `index.html`, `experience.html`, `home.html`; dev/preview middleware rewrites `/experience` → `experience.html` and extensionless paths → `home.html`.
- `vercel.json`: `X-Robots-Tag: noindex, nofollow, noarchive` for all responses; `/experience` and `/experience/` → `/index.html`; extensionless catch-all → `/home.html` (already in place).
- `package.json`: Vite 8.4.6 + playwright-core only; `three`, `gsap`, `lenis` not installed.
- Discrepancy: Vite maps `/experience` to `experience.html` while Vercel maps it to `index.html`; harmless while both shells are identical, must stay aligned after replacing them (both will share the same new entry).

---

## 2. Proposed architecture and technical decisions

All choices below are proposals for owner review. Nothing is installed yet.

### D1 — Immersive runtime (`/` and `/experience`)

- One authored shell (`index.html` and `experience.html` identical, both load `src/experience/main.js`), one full-viewport WebGL canvas (`position: fixed`) plus semantic DOM overlays in a normal scroll document.
- **Three.js** (official npm), **GSAP + ScrollTrigger** (official npm), **Lenis** (official npm). Exact versions pinned after compatibility check.
- Single scroll/RAF authority: Lenis raf driven by `gsap.ticker` (`gsap.ticker.add(t => lenis.raf(t * 1000))`, `lenis.on('scroll', ScrollTrigger.update)`, `lagSmoothing(0)`), one master ScrollTrigger over a tall scroll track yields normalized progress `0..1` → chapter state. Backward scroll fully reversible.
- Renderer: `WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })`, `PerspectiveCamera`, `PMREMGenerator` + `RoomEnvironment` for image-based lighting, `MeshStandardMaterial`/`MeshPhysicalMaterial`, fog, seeded points. No custom shaders or postprocessing in v1.
- DPR cap: 1.5 desktop / 1.25 mobile; geometry/material budgets tuned per chapter; pause rendering when document hidden.
- Determinism for tests: URL params `?progress=0.42&still=1` (fixed scene time, seed) and a small `window.__PX_DEMO__` debug API (`setProgress`, `getState`) used only by the harness.
- Fallback: no-WebGL / context-loss / init error → DOM-only narrative (chapters remain readable, nav and calculator work); `prefers-reduced-motion` → no Lenis smoothing, no camera motion, static scene frames per chapter.

### D2 — Chapter story (new scene design from the Phase 3 brief)

| Chapter | Range | New authored scene | DOM overlay |
| --- | --- | --- | --- |
| Intro | 0–15% | Procedural interlocking silver fins around a hollow center, orbiting; wireframe grid; seeded particles | “Websites that get found” headline, scroll cue, chapter nav |
| Proof | 15–34% | Floating browser panels orbiting toward camera; `CanvasTexture` artwork drawn from fictional project data | Project title, sector, illustrative outcome, link to `/work#atlas-detailing` etc. |
| Position Zero | 34–44% | Panels dissolve into stacked search/AI-answer planes + line geometry | Short original explanation of discoverability |
| Calculator | 44–58% | Camera shifts aside; ambient animated bars/graph | DOM “Illustrative enquiry calculator” (visitors, conversion %, avg job value → enquiries/value), keyboard/touch operable |
| Method | 58–73% | Illuminated nodes along an authored curve: Discover, Build, Review, Launch | CTA `/how-we-work` |
| Services | 73–91% | Three metallic modules (website, search, automation) | Links `/services`, `/packages`, `/cognexa` (fictional AI showcase) |
| Outro | 91–100% | Scene settles into a new abstract mark | Demo contact preview, `/packages`, `/home`, back to top |

### D3 — Visual identity & design tokens

- Palette: `#080B10` background, `#D9E2EC` metal, `#F5F7FA` text, `#90A3BA` secondary, `#56DFFF` cyan, `#FF8A45` accent.
- New abstract mark (original geometry, not a trace of the “X” logo) used in nav, outro, favicon and OG image.
- Conventional site keeps its layout, palette and behavior; only content/data/media/fonts change.

### D4 — Fonts (decision needed)

- **Option A (recommended):** official `@fontsource` packages — Inter (UI/editorial) and IBM Plex Mono (HUD labels) for both immersive and conventional site, with OFL license files copied into `docs/licenses/`. Remove `public/fonts/*` and hashed captured fonts.
- **Option B:** keep GeneralSans/Satoshi only if re-downloaded from Fontshare with documented license; still removes the captured `public/assets` fonts.

### D5 — Single source of fictional data

- New `src/data/demo-projects.js` (5 fictional case studies: Atlas Detailing, Harbor Modular, Orbit Commerce, Northline Works, Signal Automation — with `simulated: true`, illustrative metrics, artwork motifs, `/work#<id>` hrefs) and `src/data/demo-content.js` (plans, services, FAQ, articles referenced by existing routes, careers, legal notes, contact preview data).
- Exposed to both 3D textures/overlays and conventional pages (no duplicated strings).
- Legacy anchor compatibility table (`src/data/demo-aliases.js`): old anchors (`the-vault-sa`, `vital-socks`, `otaku-tcg`, `cognexa`, `tiny-homes-sa`, `dynamic-auctioneers`, `austek-engineering`, `cajee-botes`, `peak-leads`, `otaku-kulture`, `dnd-luxury`) map to a fictional card and keep scrolling at `/work#<old-anchor>`; displayed identity always fictional.
- Contact: remove `wa.me`, `tel:`, `mailto:`; show synthetic local preview (e.g. `hello@demo.example`, “+27 00 000 0000”) with the existing demo-guards confirmation pattern and no real destination.
- Pricing: keep the authored ZAR/USD tables (`yearly = 11 × monthly`) as “illustrative dated reference”, same numbers across conventional site and immersive overlays; no external offer claims.
- `/cognexa` route stays for compatibility, showing a fictional AI-workflow showcase with no outbound link.
- 21 article slugs, 3 career slugs and all 54 route paths remain unchanged.

### D6 — Assets

- All visual assets become original: generated SVG/Canvas artwork (`public/demo-art/**` or runtime CanvasTexture), new favicon/icons/manifest/OG image. No photos from the captured mirror.
- No external requests anywhere (no font CDNs, no images).

### D7 — Removals (executed in Phase 2, not now)

`public/assets/**`, `public/img/**`, `public/site.webmanifest`, `public/js/currency.js`, `public/css/currency.css`, `public/fonts/**`, `research/intercepted/**`, `research/intercepted-capture.*`, `research/measurements/**`, `research/scripts/**`, `docs/media/**` (regenerated later). `research/reference/` and `artifacts/visual/` stay local-only. Git history and remote deployments are NOT rewritten (owner decision, item in §5).

### D8 — Tests and evidence (new, not reused)

- **Unit:** keep 18 existing cases (adapted to fictional ids) + new cases: experience calculator math, chapter progress mapping, demo dataset invariants (5 projects, all `simulated`, no real domains/phones/emails in `src/` and `dist/`), alias table resolution.
- **E2E:** same harness, new runtime contract (`body[data-experience-ready="true"]`, single canvas, chapter attributes); tests for forward/back chapter state, nav/keyboard, calculator correctness, reduced motion, no-WebGL fallback, route contracts and anchors, no external/mutating requests, zero console errors. Old ids like `#calc-worth` are replaced by the new calculator contract; thresholds are not lowered.
- **Navigation:** same BFS, 54/54 expected, no old runtime flag.
- **Visual (new harness):** `artifacts/visual/phase-3/` captures at progress 0, 5, 10, …, 100% for 1440×900, 1280×800, 768×1024, 390×844, 360×800 plus conventional pages; new `docs/phase-3-visual-report.md`. Reference comparison against the private public-reference captures remains diagnostic/local only; no old scores are reused as evidence.
- **Provenance check:** script/test asserting the clean tree and `dist/` contain none of the removed captured file hashes/names and no references to `/assets/experience-*`.
- **Media:** regenerate `docs/media/` (GIF + screenshots) from the new build in Phase 6.

### D9 — Sub-agent roles and file ownership (Phase 2+)

| Role | Owns |
| --- | --- |
| Lead (me) | branch, integration, package installs, docs, gates |
| Provenance auditor (read-only) | this audit; final provenance check in Phase 7 |
| 3D developer | `src/experience/renderer.js`, `scroll.js`, `timeline.js`, `scenes/**`, `lib/experience-calculator.js` |
| UI/UX developer | `index.html`, `experience.html`, `src/experience/experience.css`, `src/experience/ui/**` |
| Mock data developer | `src/data/**`, `src/content.js`, `src/content-pages.js`, hardcoded strings in `src/pages/**`, `src/ui.js` |
| Test reviewer | `tests/**`, `scripts/visual-harness.mjs`, `compare-visuals.py`, `navigation-audit.mjs`, provenance check |

No agent may read or reuse captured bundles; each phase ends with my integration review and an owner gate.

---

## 3. Open questions for owner approval (Phase 1 gate)

1. **D4 fonts:** Option A (Inter + IBM Plex Mono via Fontsource, recommended) or Option B (re-acquire GeneralSans/Satoshi from Fontshare)?
2. **Pricing:** keep current demo amounts labeled “illustrative dated reference” (recommended) or define a new fictional amount table (tests updated accordingly)?
3. **research/reports/** (9 Phase 1 narrative reports) and **docs/reverse-engineering/phase-2-flows.md**: keep as behavioral notes (recommended), or remove too?
4. **docs/phase-2-*** historical reports: keep as history with a “superseded” banner (recommended) or move under `docs/history/`?
5. **Git history / old Vercel deployments:** confirm they stay untouched in Phase 3 (the brief requires this) and are handled separately by the owner.
6. **Brand name in demo:** keep “Position Xero — Demo” as the demo subject with a new abstract mark (recommended) while client brands become fictional.
7. **Calculator scope in the immersive chapter:** “Illustrative enquiry calculator” (visitors, conversion %, average job value → enquiries/value) — confirm or propose another model.
8. Any objection to the chapter ranges/scene concepts in D2?

## 4. Execution plan after approval

- **Phase 2 — Clean runtime baseline:** install `three`, `gsap`, `lenis` (+ fonts per D4); remove captured files; author new shells + minimal scene + fallback + nav; verify build and manual smoke.
- **Phase 3 — Visual chapters:** 3D developer + UI/UX developer implement Intro → Gallery → Discovery → Calculator → Method → Services → Outro with transitions; owner reviews motion/stills per chapter.
- **Phase 4 — Content migration:** mock-data developer migrates all content, anchors, contact, careers, legal; 3D/overlays consume the same dataset.
- **Phase 5 — Functional regression:** test reviewer adapts unit/E2E/navigation + adds new runtime/fallback/data tests; run and report.
- **Phase 6 — Visual review:** new harness at chapter progress points × 5 viewports, motion recording, regenerate README media; document visual differences.
- **Phase 7 — Final evidence & handoff:** full build + test runs on the branch, provenance check, inspect `dist/`, architecture docs (`docs/phase-3-architecture.md`), results/limitations/pending items. No deploy, merge, push or email.

---

## 5. Owner actions outside Phase 3

- Decide later on rewriting public Git history and removing old Vercel deployments (old captured blobs remain in history and prior deploys until then).
- Confirm employer policy on AI assistance before treating this as a final submission.
- The README currently claims authorization wording from earlier phases; Phase 7 rewrites it truthfully without unsupported claims.
