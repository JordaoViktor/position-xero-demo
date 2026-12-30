<div align="center">

# Position Xero — Demo

**A recruitment demo of a South African web design & SEO agency site — rebuilt from the ground up: a preserved Three.js/GSAP/Lenis immersive experience, a conventional conversion-focused website, and a fully simulated customer journey.**

[![Live demo](https://img.shields.io/badge/Live%20demo-position--xero--demo.vercel.app-000?logo=vercel&logoColor=white)](https://position-xero-demo.vercel.app)
[![Vite](https://img.shields.io/badge/Vite-8.4.6-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![JavaScript](https://img.shields.io/badge/JavaScript-ESM-F7DF1E?logo=javascript&logoColor=black)](#tech-stack)
[![Tests](https://img.shields.io/badge/tests-18%20unit%20%C2%B7%2019%20e2e%20%C2%B7%2054%20routes-3fb950)](#testing)
[![Demo](https://img.shields.io/badge/demo-no%20real%20transactions-ff6a00)](#disclaimer)

<br />

<img src="docs/media/root-scroll.gif" alt="Scrolling through the immersive / experience (Three.js + GSAP + Lenis)" width="800" />

<sub>Scrolling the immersive `/` experience — recorded straight from the build with <code>scripts/capture-readme-gif.mjs</code>.</sub>

</div>

---

## Live demo

**https://position-xero-demo.vercel.app**

| Route | What it is |
| --- | --- |
| `/` and `/experience` | The original immersive showcase, restored: WebGL scenes (Three.js), scroll choreography (GSAP + Lenis), 5 canvases, live clock and news ticker |
| `/home` and all inner pages | The conventional site built in Phase 2: market, pricing, portfolio preview, process, FAQ, blog, careers and legal pages |

| Home | Packages |
| --- | --- |
| ![Conventional homepage](docs/media/home.jpg) | ![Packages page](docs/media/packages.jpg) |

## What is inside

- **54 routes**, all reachable with zero broken, unknown or placeholder links:
  - `/packages`, `/sign-up`, `/get-started`, `/work`, `/about`, `/contact`, `/how-we-work`, `/faq`, `/services`
  - `/blog/` + 21 articles, `/careers` + 3 roles, `/cognexa`, `/seo`
  - Location and guide pages (Pretoria, Johannesburg, South Africa), cost calculator, statistics and comparison pages
  - Legal pages: `/terms`, `/privacy`, `/subscription-agreement`
- **Simulated end-to-end flows**, all local and clearly labelled as demo:
  - Checkout with success, failure, cancel and retry states — receipts like `DEMO-PAY-…`
  - Onboarding (`DEMO-ONB-…`), contact (`DEMO-MSG-…`) and job applications (`DEMO-APP-…`)
  - Currency switch (ZAR / USD) and monthly / yearly billing where `yearly = 11 × monthly`
  - Sign-up query parameters validated with documented fallbacks
- **External links are guarded**: WhatsApp, phone, email, socials and client sites only open after explicit confirmation, or stay in a synthetic message preview. Nothing is sent automatically.
- **Demo chrome**: persistent “Recruitment demo · no real transactions” badge, dark theme toggle on the conventional site, and `X-Robots-Tag: noindex, nofollow, noarchive` on every response.

## Tech stack

| Layer | Choice |
| --- | --- |
| Build | [Vite](https://vite.dev) 8.4.6, vanilla JavaScript (ESM), multi-page build (`index.html`, `experience.html`, `home.html`) |
| Immersive runtime | Three.js, GSAP, Lenis — preserved bundle served by `index.html` / `experience.html` |
| Routing | Client-side router for the conventional site; Vite middleware in dev/preview and `vercel.json` rewrites in production |
| Tests | `node:test` (unit), `playwright-core` with system Chrome (e2e, visual harness, navigation audit), Python + Pillow/numpy (SSIM comparator) |
| Hosting | Vercel (project linked to this GitHub repository, production deployment on push) |

```text
.
├── index.html / experience.html   # preserved immersive experience
├── home.html                      # conventional site shell (SPA)
├── src/
│   ├── content.js, content-pages.js   # route content and page templates
│   ├── main.js, ui.js                 # router and UI behaviour
│   ├── pages/, lib/                   # page renderers and helpers
│   └── styles.css
├── public/                        # fonts, images, demo-guards.{js,css}, assets
├── scripts/
│   ├── capture-readme-gif.mjs     # regenerates docs/media/root-scroll.gif
│   ├── visual-harness.mjs         # 64 captures across 5 viewports
│   ├── compare-visuals.py         # SSIM / diff report
│   └── navigation-audit.mjs       # BFS crawl of routes and links
├── tests/                         # unit and e2e suites
├── docs/                          # reports, inventories, media
└── vercel.json                    # headers + SPA rewrites
```

## Run locally

```bash
npm install
npm run dev
# http://127.0.0.1:5173/            immersive experience
# http://127.0.0.1:5173/experience  same immersive showcase
# http://127.0.0.1:5173/home        conventional homepage
```

Build and preview the production bundle:

```bash
npm run build
npm run preview
# http://127.0.0.1:4173/ , /experience , /home
```

## Testing

```bash
npm run test:unit        # 18 unit tests (node:test)
npm run test:e2e         # 19 Playwright scenarios (build + headless Chrome)
npm run test:visual      # 64 captures in 5 viewports + SSIM/diff report
npm run test:navigation  # BFS audit of routes, links and 404s
npm test                 # everything in sequence
```

Last recorded run:

| Suite | Result |
| --- | --- |
| Build (Vite 8.4.6) | PASS |
| Unit | 18 / 18 PASS |
| End-to-end | 19 / 19 PASS — no external requests, no mutating HTTP methods in any scenario, 0 runtime errors |
| Navigation | 54 / 54 routes, 0 broken / unknown / placeholder links |
| Visual (after mobile pass) | 58 pairs compared; median SSIM 0.6645 overall — `/experience` bottom 0.8262, top 0.7931; conventional pages 0.6389; mobile 0.6940 (390×844) and 0.6804 (360×800). The 0.95 stretch target was not reached on authored pages — see the visual report for limitations |
| Performance (headless, 3 s scroll) | 30.0 fps average on the last run under host load; earlier identical runs 57–60 fps. Phase 1 headed baseline: 120 fps |

Notes:

- `playwright-core` drives the system Chrome (`CHROME_PATH` overrides the path).
- The visual comparator calls `${VISUAL_PYTHON:-/usr/bin/python3}`; on another machine install Pillow and numpy and run `VISUAL_PYTHON=python3 npm run test:visual`.

## Regenerate the demo GIF

```bash
node scripts/capture-readme-gif.mjs
# writes docs/media/root-scroll.gif
```

The script boots `vite preview`, opens `/` in headless Chrome with WebGL enabled, performs a smooth eased scroll with real wheel events (so Lenis and GSAP react exactly as for a visitor), records the viewport, trims the loader, and converts to GIF with ffmpeg + palette, optionally optimizing with `gifsicle` (`--lossy=30`). Requirements: Chrome, `ffmpeg`, and `gifsicle` for the smallest file.

## Deployment

Production: **https://position-xero-demo.vercel.app** — a Vercel project linked to this repository, built with the detected Vite preset (`vite build` → `dist`) and deployed on every push to `main`.

`vercel.json` keeps:

- `X-Robots-Tag: noindex, nofollow, noarchive` on every response;
- `/` and `/experience` on the immersive `index.html`;
- every other extensionless path on `home.html`, mirroring the Vite dev/preview rewrite so SPA routes such as `/packages` or `/blog/what-is-seo` resolve in production.

`.vercel/` and local env files are ignored by Git.

## Documentation

- `docs/phase-2-flow-report.md` — journeys, end-to-end results and demo/real boundaries
- `docs/phase-2-visual-report.md` — method, SSIM scores, best/worst pairs and limitations
- `docs/phase-2-test-report.md` — commands, counts and evidence
- `docs/phase-2-handoff.md` — architecture, how to run/test, review and hosting notes
- `docs/phase-2-route-inventory.json`, `docs/phase-2-navigation-audit.json` — final inventory and audit
- `docs/reverse-engineering/` — pre-implementation reference inventory and flows
- `research/reports/` — eight Phase 1 reports (stack, visual spec, 3D scene, timeline, interactions, responsive, performance, plan)
- `artifacts/visual/phase-2/` and `research/reference/` — private captures (ignored by Git)

## Known limitations

- Conventional pages and editorial copy are **authored implementations** inspired by the public inventory — not clones of the original HTML/CSS/JS and not copies of its prose. The mobile pass aligned headers, type, buttons, gutters and rhythm (mobile SSIM ~0.69), but it is not pixel-perfect (authored pages sit around 0.59–0.71; `work` ~0.44 because original proprietary media was replaced with original art).
- `/` and `/experience` keep the captured runtime, used with the client's declared authorization; the remaining flows were implemented without copying original code.
- Legal summaries are non-binding demonstrations; prices are a dated snapshot (29 Dec 2026), not a current offer.
- Not yet covered: real mobile devices, screen readers, axe/Lighthouse, 200% zoom, lint/typecheck.

## Disclaimer

**Recruitment demo · no real transactions.** Nothing is sent, charged, published or presented as an official site. All flows use synthetic data (`DEMO-*` identifiers) and every page is marked `noindex, nofollow, noarchive`.

Brand assets, project imagery, fonts and the `/experience` bundle were captured after the client's authorization for reverse engineering was declared. Please do not present this rebuild as the official website.
