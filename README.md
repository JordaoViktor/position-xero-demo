<div align="center">

# Position Xero — Demo

**An independent rebuild of a South African web design & SEO agency demo: a scroll-driven Three.js / GSAP / Lenis experience, a conventional multi-page demo site, and a fully simulated customer journey — with fictional businesses, synthetic data and original artwork throughout.**

[![Live demo](https://img.shields.io/badge/Live%20demo-position--xero--demo.vercel.app-000?logo=vercel&logoColor=white)](https://position-xero-demo.vercel.app)
[![Three.js](https://img.shields.io/badge/Three.js-0.188-000?logo=threedotjs&logoColor=white)](#tech-stack)
[![GSAP + Lenis](https://img.shields.io/badge/GSAP%203.15%20%2B%20Lenis%201.3-88CE02?logo=greensock&logoColor=white)](#tech-stack)
[![Vite](https://img.shields.io/badge/Vite-8.4.6-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Tests](https://img.shields.io/badge/tests-35%20unit%20%C2%B7%2021%20e2e%20%C2%B7%2054%20routes%20%C2%B7%20195%20captures-3fb950)](#testing)
[![Demo](https://img.shields.io/badge/demo-no%20real%20transactions-FF8A45)](#disclaimer)

<br />

![Scrolling through the immersive / experience](docs/media/root-scroll.gif)

<sub>Scrolling the new immersive <code>/</code> experience — recorded from the current build with <code>scripts/capture-readme-gif.mjs</code>.</sub>

</div>

---

## Live demo

**https://position-xero-demo.vercel.app**

| Route | What it is |
| --- | --- |
| `/` and `/experience` | Independently authored immersive showcase: one WebGL canvas (Three.js), GSAP ScrollTrigger timeline and Lenis smooth scroll driving seven chapters — intro fins, fictional project gallery, Position Zero, enquiry calculator, method, services and outro — with sticky semantic DOM overlays, ambient colour aura + grain background, chapter cross-fades, pointer parallax, **pointer-driven plastic deformation** of the 3D pieces (press and drag to bend them like flexible plastic, spring-back on release), reduced-motion static mode, a no-WebGL fallback and — after a dark→light fade — a white editorial section with stats, demos, fictional case cards, a CTA panel and a continuous animated SVG line illustration (flowing paths, orbit mark, live signal dot) |
| `/home` and all inner pages | Conventional demo site built in Phase 2 and resanitised in Phase 3: packages, pricing, portfolio demo, process, FAQ, blog, careers and non-binding legal summaries |

| Home | Packages |
| --- | --- |
| ![Conventional homepage](docs/media/home.jpg) | ![Packages page](docs/media/packages.jpg) |

## What is inside

- **54 routes**, all verified reachable with zero broken, unknown, placeholder or external links:
  - `/packages`, `/sign-up`, `/get-started`, `/work`, `/about`, `/contact`, `/how-we-work`, `/faq`, `/services`
  - `/blog/` + 21 articles, `/careers` + 3 fictional roles, `/cognexa` (fictional Signal Automation AI-workflow showcase, kept for route compatibility)
  - Location and guide pages (Pretoria, Johannesburg, South Africa), cost calculator, statistics and comparison pages
  - Legal pages: `/terms`, `/privacy`, `/subscription-agreement`
- **Fictional data everywhere**: five invented case studies — Atlas Detailing, Harbor Modular, Orbit Commerce, Northline Works and Signal Automation — with `*.example` domains and illustrative metrics. Real clients, people, domains, phone numbers, WhatsApp/email links and client photos are gone. The three 3D gallery panels, the conventional pages and the tests all read the same records from `src/data/demo-projects.js`.
- **Legacy link compatibility**: old anchor ids (`#tiny-homes-sa`, `#cognexa`, `#vital-socks`, …) resolve through `src/data/demo-aliases.js` to the matching fictional card on `/work`; the displayed identity is always fictional.
- **Simulated end-to-end flows**, all local and clearly labelled:
  - Checkout with success, failure, cancel and retry states — receipts like `DEMO-PAY-…`
  - Onboarding (`DEMO-ONB-…`), contact (`DEMO-MSG-…`) and career applications (`DEMO-APP-…`)
  - Currency switch (ZAR / USD) and monthly / yearly billing where `yearly = 11 × monthly`
  - Immersive **enquiry calculator**: monthly visitors × conversion rate × average job value → illustrative enquiries and value, keyboard/touch operable and `aria-live`
- **No outbound contact links**: contact channels are synthetic, non-clickable previews. `demo-guards` still intercepts any external, `tel:` or `mailto:` anchor with a confirmation modal or synthetic message preview.
- **Demo chrome and safety**: persistent “Recruitment demo · no real transactions” badge, dark theme on the conventional site, `noindex, nofollow, noarchive` on every page and response.
- **Accessibility and resilience**: skip links, focus-visible styles, keyboard-operable chapters and calculator, reduced-motion static mode, WebGL-unavailable/context-lost fallback panel with all chapters and the calculator still usable.

## Independent rebuild: what replaced the captured revision

A prior revision of this repository embedded files captured from the original public site. Phase 3 removed them and rebuilt the experience independently:

| Before (removed) | Now (authored) |
| --- | --- |
| Captured `public/assets/experience-*.js/css`, `ui-*`, font hashes and `currency.*` | Official `three@0.188.0`, `gsap@3.15.1`, `lenis@1.3.32`; official `@fontsource-variable/inter` + `@fontsource/ibm-plex-mono` (OFL licenses in `docs/licenses/`) |
| Five-canvas captured runtime | One frame with a single authored WebGL canvas + sticky semantic DOM overlays; one Lenis→GSAP ticker loop; pure timeline module (`src/experience/timeline.js`); ambient 3D backdrop glows, CSS aura/grain, per-chapter tints and cross-faded chapter transitions |
| Captured client photos, founders photo, blog photos, OG image, icons | Original orbital abstract mark, generated icons/OG image, CSS/Canvas/Three.js artwork; no stock or captured imagery |
| Real client names, domains, contacts, team names, external links | Five fictional case studies, fictional personas, synthetic contact channels, zero external anchors in source; legacy anchors mapped to fictional cards |
| Captured fonts GeneralSans / Satoshi | Inter Variable + IBM Plex Mono via Fontsource |
| Old README GIF/screenshots of the captured runtime | Fresh GIF + screenshots captured from this build |

Details: [`docs/phase-3/architecture.md`](docs/phase-3/architecture.md) · [`docs/phase-3/asset-provenance.md`](docs/phase-3/asset-provenance.md) · [`docs/phase-3/final-report.md`](docs/phase-3/final-report.md)

## Tech stack

| Layer | Choice |
| --- | --- |
| Build | [Vite](https://vite.dev) 8.4.6, vanilla JavaScript (ESM), multi-page build (`index.html`, `experience.html`, `home.html`) |
| Immersive runtime | [Three.js](https://threejs.org) 0.188 (PMREM `RoomEnvironment`, procedural geometry, CanvasTexture artwork), [GSAP](https://gsap.com) 3.15 ScrollTrigger, [Lenis](https://lenis.darkroom.engineering) 1.3 |
| Conventional site | Vanilla ESM SPA router + authored pages, shared pricing/forms/demo-service modules, `demo-guards` |
| Fonts | `@fontsource-variable/inter` and `@fontsource/ibm-plex-mono` (self-hosted, OFL) |
| Tests | `node:test` (unit), `playwright-core` with system Chrome (e2e, navigation BFS, visual harness), Python + Pillow/numpy (SSIM report), provenance audit |
| Hosting | Vercel project linked to this repository; production deployments on push to `main` |

```text
.
├── index.html / experience.html   # authored immersive shell (byte-identical)
├── home.html                      # conventional site shell (SPA)
├── src/
│   ├── experience/
│   │   ├── main.js, renderer.js, scroll.js, timeline.js
│   │   ├── scenes/{intro,gallery,discovery,calculator,method,services,outro}.js
│   │   ├── ui/calculator.js, lib/calculator.js
│   │   └── experience.css
│   ├── data/{demo-projects,demo-aliases}.js
│   ├── content.js, content-pages.js, pages/**, ui.js, styles.css, main.js
│   └── lib/{pricing,demo-service,forms,prefs,cost-calculator}.js
├── public/{favicon.svg,demo-art/**,site.webmanifest,demo-guards.js,demo-guards.css}
├── scripts/{capture-readme-gif,record-motion,visual-harness,compare-visuals.py,
│            navigation-audit,provenance-audit}.mjs
├── tests/{unit,e2e}
├── docs/{phase-3/**,phase-3-*,phase-2-* (history),reverse-engineering/**,media/**,licenses/}
└── vercel.json                    # noindex headers + SPA rewrites
```

## Run locally

```bash
npm install
npm run dev
# http://127.0.0.1:5173/            immersive experience
# http://127.0.0.1:5173/experience  same immersive experience
# http://127.0.0.1:5173/home        conventional homepage
```

Build and preview the production bundle:

```bash
npm run build
npm run preview
# http://127.0.0.1:4173/ , /experience , /home
```

Deterministic captures for review: `/?progress=0.5&still=1` freezes the scene at a timeline position; chapter ids are `intro, proof, discovery, calculator, method, services, outro`.

## Testing

```bash
npm run test:unit        # 35 unit tests (node:test)
npm run test:e2e         # 21 Playwright scenarios (build + headless Chrome)
npm run test:visual      # 195 captures in 5 viewports + blank check + diagnostic SSIM report
npm run test:navigation  # BFS audit of 54 routes, links, noindex and runtime errors
npm run test:provenance  # tracked tree, source, dist and license checks
npm test                 # everything in sequence (exit 0 on the current commit)
```

Latest fresh run on this commit (2026-12-31, `npm test`, exit 0):

| Suite | Result |
| --- | --- |
| Build (Vite 8.4.6) | PASS |
| Unit | 35 / 35 PASS (forms, pricing, timeline, calculator, fictional data + source safety scan) |
| End-to-end | 21 / 21 PASS — E01–E19 functional scenarios + E20 no-WebGL fallback + E21 synthetic content/aliases. Every scenario audits page errors, console errors, failed local requests, external requests and mutating methods: all zero |
| Navigation | 54 / 54 routes verified and reachable from `/` + `/experience`; 0 unknown / placeholder / broken / external links; 0 runtime errors |
| Visual | 195 / 195 captures non-blank (130 immersive progress in 5 viewports, 5 alias proofs, 5 light-section `#more` captures, 50 conventional, 5 desktop states); 0 readiness errors, 0 console/page errors |
| Diagnostic SSIM vs private historical reference | 136 comparable pairs, overall median 0.2293 (mean 0.3123) — **diagnostic only**, since scenes, artwork, branding, fonts, content and now the ambient effects/transitions are intentionally independent. Immersive by chapter: intro 0.155 · proof 0.166 · discovery 0.167 · calculator 0.193 · method 0.159 · services 0.235 · outro 0.255; conventional pages 0.5395 (46 pairs) |
| Performance (E19, headless Chrome, this host) | 59.3 fps average over a 3 s scroll (179 frames, 16.85 ms average, 33.5 ms worst), 1440×900 with DPR capped at 1.5; one canvas on `/experience`, zero canvas leaks on the conventional SPA |
| Provenance | PASS — 98 tracked files clean, 41 source/config files without captured or real-world tokens, 46 dist files without captured bundles, OFL license files and required deps present |

Notes:

- `playwright-core` drives the system Chrome (`CHROME_PATH` overrides the path).
- The visual comparator runs `${VISUAL_PYTHON:-/usr/bin/python3}`; on another machine install Pillow and numpy and set `VISUAL_PYTHON=python3`.
- Evidence files: `docs/phase-3-test-results.json`, `docs/phase-3-navigation-audit.json`, `docs/phase-3-visual-report.md`, `docs/phase-3-provenance-check.json`. Captures and the local motion clip live under `artifacts/visual/phase-3/` (gitignored).

## Regenerate demo media

```bash
node scripts/capture-readme-gif.mjs   # docs/media/root-scroll.gif (Chrome, ffmpeg, gifsicle for smallest file)
node scripts/record-motion.mjs        # artifacts/visual/phase-3/motion/experience-scroll.{webm,mp4} (local review clip)
```

The GIF script boots `vite preview`, opens `/` in headless Chrome with WebGL, waits for the new
runtime readiness flag, scrolls with real wheel events through Lenis, trims the start and
converts with ffmpeg palette + `gifsicle --lossy`. Requirements: Chrome, `ffmpeg`, `gifsicle`.

## Deployment

Production: **https://position-xero-demo.vercel.app** — the Vercel project is linked to this
repository, builds with the Vite preset (`vite build` → `dist`) and deploys automatically on
push to `main`; production deployment can also be triggered with `vercel deploy --prod`.

`vercel.json` keeps:

- `X-Robots-Tag: noindex, nofollow, noarchive` on every response;
- `/` and `/experience` on the immersive `index.html`;
- every other extensionless path on `home.html`, mirroring the Vite dev/preview rewrite so
  routes such as `/packages` or `/blog/what-is-seo` resolve in production.

`.vercel/` and local env files are ignored by Git.

## Documentation

- `docs/phase-3/final-report.md` — phase-by-phase results, evidence, visual differences, limitations, pending items
- `docs/phase-3/architecture.md` — how the independent runtime, data layer and tests work and how to explain them
- `docs/phase-3/asset-provenance.md` — removed captured material + origin/license of every shipped asset
- `docs/phase-3/visual-review.md` — README media, motion clip, review notes and differences
- `docs/phase-3/phase-1-provenance.md` — audit of the previous revision and approved decisions
- `docs/phase-3-visual-report.md` · `docs/phase-3-test-results.json` · `docs/phase-3-navigation-audit.json` · `docs/phase-3-provenance-check.json` — generated evidence
- `docs/phase-2-*` — historical reports from the earlier captured-runtime revision, marked **Superseded by Phase 3**
- `research/reports/**`, `docs/reverse-engineering/**` — behavioural notes retained by owner decision (not implementation sources)

## Known limitations

- **Not reviewed on physical devices.** Captures cover 1440×900, 1280×800, 768×1024, 390×844 and 360×800 in headless Chrome only; no physical phone/tablet, screen-reader pass, axe/Lighthouse audit, 200 % zoom test or dedicated landscape-phone capture was performed. Reduced motion and the no-WebGL fallback are verified by automated tests.
- **Visual similarity is not a goal.** The rebuild deliberately uses new geometry, artwork, brand mark, fonts and fictional copy; the SSIM table is diagnostic against a private historical reference, not a parity target. Review media and the local motion clip exist for human judgement.
- **Performance is host-specific.** The 59.3 fps figure comes from headless Chrome on the development machine. Fonts are self-hosted, but all Inter/IBM Plex subsets are bundled (build shows a >500 kB chunk warning for the Three.js entry, ~211 kB gzip).
- **Light section and adaptive header:** after a dark→light gradient fade, the page switches to a warm white editorial layout (`#more`) with marquee, reveal-on-scroll, pointer spotlight and a light-adapted fixed header/footer; the closing "No 3D needed to see the rest." panel gets a stronger fade-in, and an original **continuous SVG animation** closes the section (flowing dashed sine lines in cyan/orange, pulsing method nodes, a rotating orbital mark and a signal dot sliding along a ticked track). Still/reduced-motion modes freeze those effects and show all content immediately.
- **Plastic pointer interaction:** moving the pointer over the dark chapters pushes and bends the meshes near the cursor (camera-forward press plus a soft radial bulge, bouncy spring-back on pointer leave) — up to 12.6k vertices per scene, measured at 60 fps while sweeping the pointer on this host. Still/reduced-motion modes and the no-WebGL fallback keep it inert.
- **Background and transitions:** the immersive runtime adds ambient CSS aura blobs, film grain, per-chapter colour tints, a top progress rail, additive 3D backdrop glows, 3D scene cross-fades, staggered card reveals and pointer camera parallax; all of it is disabled or frozen in still/reduced-motion modes.
- **Conventional pages are demo content**: prices are an illustrative dated table (29 Dec 2026), legal summaries are non-binding and fictional, careers are invented, and no e-mail or application is ever sent.
- **History note.** Captured files were removed going forward in Phase 3, but old revisions on `main` and older Vercel deployments still contain them until the owner rewrites history / removes old deployments. This branch's publication does not rewrite history.

## Disclaimer

**Recruitment demo · no real transactions.** Nothing is sent, charged, published or presented as
an official website. All businesses, people, metrics, domains (`*.example`), contact channels
and references are fictional or synthetic (`DEMO-*` identifiers) and every page and response is
marked `noindex, nofollow, noarchive`.

A previous revision of this repository embedded files captured from the original public site;
those files were removed in this Phase 3 rebuild. This repository makes no claim of authorization
and should not be presented as the official website. Fonts and libraries are used under their
official open-source licenses (see `docs/licenses/` and `docs/phase-3/asset-provenance.md`).
