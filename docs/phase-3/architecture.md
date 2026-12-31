# Phase 3 — Architecture (independent rebuild)

This document explains how the current demo is built so the owner can read, explain and defend
every part of it. Nothing here reuses or describes the captured original bundles; the old
captured files were removed from the branch in Phase 3 (see `docs/phase-3/asset-provenance.md`).

## 1. Two authored front ends, one build

| Surface | Routes | Entry | What it is |
| --- | --- | --- | --- |
| Immersive experience | `/`, `/experience` | `index.html` + `src/experience/main.js` (`experience.html` is byte-identical) | One fixed WebGL canvas (Three.js) plus sticky semantic DOM chapter cards; scroll-driven timeline (GSAP ScrollTrigger) smoothed by Lenis |
| Conventional demo site | `/home` and 52 inner routes | `home.html` + `src/main.js` | Vanilla ESM SPA router rendering `src/pages/**` from shared data modules; demo guards and simulated service flows |

Vite builds three HTML inputs (`index.html`, `experience.html`, `home.html`) plus shared chunks.
`vite.config.js` rewrites `/experience` → `experience.html` and extensionless paths → `home.html`
in dev/preview; `vercel.json` mirrors that in production (`/` and `/experience` → `index.html`,
extensionless catch-all → `/home.html`) and adds `X-Robots-Tag: noindex, nofollow, noarchive`.

## 2. Immersive runtime (`src/experience/**`)

### 2.1 Load and lifecycle (`main.js`)

1. Imports fonts from official npm packages (`@fontsource-variable/inter`,
   `@fontsource/ibm-plex-mono` 400/500/600) and the experience modules.
2. Reads URL flags: `?still=1` (freeze animation time for deterministic captures) and
   `?progress=0..1` (jump to a timeline position; combined with `still=1` gives exact frames).
3. `webglAvailable()` probes WebGL2/WebGL on a throwaway canvas. `initStage()` creates the
   Three.js stage; failure or `webglcontextlost` calls `activateFallback(reason)` which sets
   `data-experience-webgl="fallback"`, unhides `#experience-fallback`, disposes the stage and
   keeps all chapters, navigation and the calculator usable.
4. `createScroll()` is the single scroll authority (section 2.3). `mountCalculator()` fills
   `#exp-calculator` (section 2.5).
5. One `gsap.ticker` callback calls `stage.tick(time, deltaSeconds)`; `resize` refreshes the
   stage and ScrollTrigger; `pagehide` disposes ticker, scroll, stage and calculator.
6. `applyProgress(progress)` is the single state fan-out: it computes `chapterStateAt(progress)`
   and writes `shell.dataset.progress`, `html.dataset.chapter`, each section's
   `data-active="true|false"`, the chapter nav's `aria-current="true"`, and calls
   `stage.setProgress(state)`. In `still` mode it also calls `stage.render()`.
7. `document.fonts.ready` triggers a final ScrollTrigger refresh, applies the requested progress
   and sets `html[data-experience-ready="true"]` / `body[data-experience-ready="true"]`.
8. `window.__PX_DEMO__` exposes `setProgress(value)` and `getState()` for the harness/tests. It
   is a thin debugging/automation hook — no business logic depends on it.
9. `prefers-reduced-motion: reduce` (or `?still=1`) selects `mode = static|still`: Lenis is not
   created (native scroll), scene time stays frozen and only chapter/progress changes animate.
   A live `change` event swaps the scroll controller without reloading.

Data attributes used by CSS and tests: `data-experience-ready`, `data-experience-webgl`
(`on|fallback`), `data-experience-fallback` (reason), `data-experience-mode`
(`motion|static|still`), `data-experience-still`, `data-chapter`.

### 2.2 Timeline model (`timeline.js`)

Pure module with `CHAPTERS` (id, label, start, end) covering 0–1 without gaps:

| Chapter | Range | Label |
| --- | --- | --- |
| intro | 0–0.15 | Intro |
| proof | 0.15–0.34 | Proof |
| discovery | 0.34–0.44 | Position Zero |
| calculator | 0.44–0.58 | Calculator |
| method | 0.58–0.73 | Method |
| services | 0.73–0.91 | Services |
| outro | 0.91–1.00 | Outro |

`chapterStateAt(progress)` clamps input and returns `{ progress, index, chapter, local }`, where
`local` is the normalised position inside the chapter (0–1). Unit tested.

### 2.3 Scroll and progress (`scroll.js`)

- Official `lenis` (smooth wheel; `autoRaf: false`) is advanced by `gsap.ticker` — one rAF loop
  shared with the render stage; `lenis.on('scroll', ScrollTrigger.update)` keeps GSAP in sync.
- One `ScrollTrigger` on `#chapters` (`start: 'top top'`, `end: 'bottom bottom'`) reports
  normalised progress to `applyProgress`.
- `progressToY(p)` maps progress through the trigger's actual `start`/`end`, not the document
  height, so `?progress=0.5` and chapter navigation land exactly where the timeline says.
- `setProgress(p)` scrolls immediately (Lenis `scrollTo(..., { immediate: true })` or
  `window.scrollTo`) and pushes the state once; `scrollToChapter(id)` targets
  `chapter.start (+ small epsilon)` so the chapter's card becomes active.
- On `destroy()` the trigger, ticker callback and Lenis instance are removed.

### 2.4 Scene composition and rendering (`renderer.js`, `scenes/**`)

- `WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })`, ACES filmic
  tone mapping, background `#080B10`, `FogExp2` at ~0.055 density, DPR capped at 1.5 desktop /
  1.25 below 768 px.
- `PerspectiveCamera(38, aspect, 0.1, 80)` at `(0, 0.25, 7.6)` looking at the origin, with
  ambient, key (neutral) and cyan rim lights plus a PMREM environment generated from Three's
  `RoomEnvironment` (metal reads correctly without external HDRs).
- Authored environment: seeded particle field (mulberry32 seed 1337, 600 points) and a thin
  floor grid that fades into the fog.
- Each scene is an authored module with the same contract:
  `createXScene({ reducedMotion, projects }) → { group, update({ state, time, delta }), dispose() }`.
  The renderer wraps each `group` in a `wrapper`. **Chapter cross-fade:** during the first 12 %
  of every chapter (`FADE_WINDOW = 0.12`) the outgoing scene stays visible while the incoming one
  fades in — opacity blend by multiplying each scene's collected materials' base opacity
  (`transparent` is toggled only while blending), plus a deterministic scale/depth/yaw
  choreography (incoming: scale 0.93→1, z −0.9→0; outgoing: scale 1→1.05, z 0→0.65). The two
  scenes overlap continuously at the boundary (previous alpha 1→0, incoming 0→1). `time` is 0
  in `still`/reduced-motion so every frame is a pure function of progress.
- **Ambient 3D backdrop:** two large additive radial-glow planes (`BackdropGlow`, drawn behind
  opaque geometry via depth test and renderOrder −10) tint the space behind each chapter from
  an authored per-chapter palette (cyan, warm orange, indigo, mint), blending toward the next
  palette near chapter ends and drifting with scroll progress. In motion mode the group also
  rotates slowly with elapsed time.
- **Pointer parallax:** in motion mode a passive `pointermove` listener shifts the camera by up
  to ±0.42 / ±0.24 units with easing; reduced-motion/still resets the camera to centre.
- **Plastic pointer deformation (`applyPlastic` in `renderer.js`):** in motion mode, moving the
  pointer activates a spring-damper press (`PLASTIC_SPRING 130`, `PLASTIC_DAMPING 13`) that
  deforms the active chapter's meshes near the cursor, as if pressing flexible plastic. Every
  mesh of the active scene with ≤ 9 000 vertices is registered lazily (cap 42 000 vertices per
  scene; shared geometries are cloned per mesh so siblings deform independently). For each
  registered vertex within `PLASTIC_RADIUS` (2.35 world units) of the pointer's world position:
  displacement = camera-forward push (`PLASTIC_STRENGTH 0.44 × press × falloff²`) plus a small
  radial bulge; normals are recomputed while deformed and rest positions restored once the
  spring settles or the pointer leaves the window (`pointerleave` / `blur`). Only the active
  scene is ever deformed; still/reduced-motion forces press to 0 and restores rest vertices.
  `window.__PX_DEMO__.getState().stage.plastic` reports `{ meshes, vertices, press }`.
  Measured 60 fps sweeping the pointer across all seven chapters (max 12 590 vertices).
- Framing is resolved in `resize()`: viewport ≥ 768 px places the scene to the right of the
  left-aligned DOM card (`layoutRoot.x ≈ 2.0`, scale 0.86); narrower viewports centre the scene
  above the card (`x = 0`, `y = 0.95`, scale 0.62). `gallery` and `services` have per-chapter
  overrides so all five panels/three modules stay inside the viewport.
- `dispose()` disposes each scene's geometries/materials/textures, the environment render target
  and the renderer; it is idempotent and also called on `pagehide`.

| Scene module | Chapter | Authored content |
| --- | --- | --- |
| `scenes/intro.js` | Intro | 14 metallic fins arranged around a hollow torus ring, cool/warm rim accents; slow rotation with time, subtle zoom/tilt with `local` |
| `scenes/gallery.js` | Proof | Five browser-panel cards on an arc; each screen is a 512×320 CanvasTexture drawn at runtime from the fictional `demoProjects` data (motifs: vehicle silhouette, modular house, product tiles, machined rings, workflow diagram) with name, sector, metric and a "SIMULATED" pill; arc rotation and highlight follow `local` |
| `scenes/discovery.js` | Position Zero | Stack of dark tilted answer planes with glowing answer-line strips and a wireframe icosahedron; planes separate and lines reveal as `local` advances |
| `scenes/calculator.js` | Calculator | Grid of metallic bars with cyan caps, heights driven by a seeded pattern and `local` progression |
| `scenes/method.js` | Method | Four glowing nodes (Discover, Build, Review, Launch) on a CatmullRom curve with connecting tube; active node highlight advances with `local` |
| `scenes/services.js` | Services | Three distinct metal modules: layered website slab with tile grid, search ring + lens + warm handle, interlocking automation dials |
| `scenes/outro.js` | Outro | The new abstract brand mark in 3D: silver ring, tilted orbit, cyan dot, warm tick; static pose when time is 0 |

### 2.5 DOM overlays and CSS (`index.html`, `experience.css`, `ui/calculator.js`)

- Semantic shell: skip link, fixed header (brand with inline SVG mark, chapter nav
  `[data-chapter-link]`, site nav), `<main id="chapters">` with seven
  `<section class="exp-chapter" data-chapter="…">` cards, fallback panel, footer, `<noscript>`.
- Sticky overlays: each chapter section is `position: sticky; top: 0; height: 100vh` stacked in
  flow, so `#chapters` is a 700vh scroll track while only the active card (driven by
  `data-active="true"` from the timeline, not by the section's flow position) is visible and
  focusable. This keeps chapter ranges authoritative and avoids visible/active mismatches.
- The card is left-column with a translucent dark surface; the right half stays clear for the
  3D scene on desktop; mobile cards span the width and the scene sits above them.
- **Ambient background effects (CSS):** `.exp-aura` hosts three blurred colour blobs with a
  slow drift keyframe animation (`screen` blend over the canvas), `.exp-grain` adds a subtle
  SVG-noise film overlay, and `.exp-progress` draws a 2px top progress rail driven by the
  `--exp-progress` CSS variable that `main.js` writes from timeline progress. Tints follow
  `html[data-chapter]` variables (`--exp-tint-1/2/3`) with a 1.1 s colour transition; cards get
  a soft tinted glow. Chapter changes animate the card in with translate/scale/blur and a
  staggered `exp-rise` reveal of the card's direct children.
- Reduced-motion/still modes freeze all of this: blob drift, card reveals, card/aura transitions
  and the scroll cue are disabled (`[data-experience-mode='still'|'static']` +
  `prefers-reduced-motion`), so still captures are deterministic. The fallback shell hides the
  canvas and shows the static panel (CSS driven by `data-experience-webgl`).
- `ui/calculator.js` builds, with `createElement`, the "Illustrative enquiry calculator":
  three number inputs (`#exp-calc-visitors`, `#exp-calc-rate`, `#exp-calc-value`) each paired
  with a range slider, and three `<output>` tiles (`#exp-calc-enquiries`, `#exp-calc-monthly`,
  `#exp-calc-annual`) inside an `aria-live="polite"` region. Values come from URL params
  (`exp_visitors`, `exp_rate`, `exp_value`) when present, otherwise `ENQUIRY_DEFAULTS`.
  Inputs clamp through the shared pure module, sync both ways and never write to the URL or
  storage. Currency is formatted through `formatEnquiryCurrency` using the existing demo
  currency preference (ZAR default, USD supported).
- `lib/calculator.js` is pure and unit-tested: normalisation/clamping (visitors 0–1 000 000,
  conversion 0–25 %, job value 0–1 000 000), model `enquiries = visitors × rate / 100`,
  `value = enquiries × jobValue` (monthly + annual), and formatters. Every output is labelled
  illustrative and simulated.

### 2.6 Light editorial section (`#more`, `ui/light-section.js`)

After the dark scroll track, the page deliberately switches layout and palette: a warm paper
surface (`#F4F1EA`), ink typography, dot-grid background and an editorial rhythm instead of
glass cards on black. It says more about the demo: stats, a "things to try" list (calculator,
checkout, fictional cases, blog), the five fictional case-study cards with accent colours and a
closing CTA panel that hands over to the conventional site.

- `main.js` imports `mountLightSection()` from `ui/light-section.js` and disposes it on
  `pagehide`. The module wires three progressive effects: an `IntersectionObserver` that adds
  `.is-in` to `[data-light-reveal]` elements as they enter (staggered via `--d`), a second
  observer that sets `html[data-experience-light="true"]` so the fixed dark header cross-fades
  to the light surface (and back when scrolling up), and a pointer spotlight that updates
  `--lx`/`--ly` for a soft radial glow (skipped with `prefers-reduced-motion`).
- CSS effects: a dark→light fade band at the top of the section (`.exp-light-fade`, a
  `#080B10 → transparent` gradient so the light surface emerges out of the dark track),
  animated marquee band (`exp-marquee`), dot-grid + soft radial blobs, spotlight layer, hover
  lift on links/cards and a warm gradient CTA panel whose reveal adds a stronger fade
  (opacity + blur + slight scale over 0.9 s).
- **Continuous SVG line animation:** the figure `.exp-light-svg` closes the section with one
  authored inline SVG (viewBox 1200×300, decorative `aria-hidden` frame + visible caption).
  Pure CSS animations keep it looping: two dashed copies of the sine path flow via
  `stroke-dashoffset` (`exp-svg-flow`, 2.8 s cyan / 4.4 s orange), a signal dot and ring slide
  across a ticked track (`exp-svg-slide`, 5.2 s), four method nodes pulse/rotate with staggered
  delays (`exp-svg-node`), a small orbital mark spins (`exp-svg-orbit`, 7 s) and four floating
  shapes drift (`exp-svg-drift`). No SMIL, no external requests; the loops are disabled under
  `prefers-reduced-motion` and `[data-experience-mode='still'|'static']`. The footer adjacent to the
  light section (`.exp-light + .exp-footer`) inherits the same light palette.
- Still/static/reduced-motion modes force all `[data-light-reveal]` elements visible and stop
  the marquee, so captures stay deterministic and the content is always readable. The section
  is part of the normal document flow, outside the `#chapters` timeline track; timeline
  progress stays at 1 (outro) while the light section is on screen.

## 3. Fictional data layer and legacy compatibility

| Module | Responsibility |
| --- | --- |
| `src/data/demo-projects.js` | The five fictional case studies (`atlas-detailing`, `harbor-homes`, `orbit-commerce`, `northline-works`, `signal-automation`): name, sector, summary, illustrative metric, artwork motif/accent, `domain` `<id>.example`, internal `href` `/work#<id>`, `demoVisual` palette/motif for CSS art, `featuredHome`. All records carry `simulated: true`; `DEMO_DISCLAIMER` states the rule |
| `src/data/demo-aliases.js` | `LEGACY_PROJECT_ALIASES` (11 old anchors → fictional card ids), `resolveProjectId`, `legacyAliasesFor` |
| `src/content.js` | `PROJECTS`/`PROJECT_BY_ID` re-export the fictional projects; FAQs, promises, guides and the 21 article bodies (same slugs/paths as the route contract) rewritten as demo copy |
| `src/content-pages.js` | 9 service pages, fictional `COGNEXA_PAGE` (Signal Automation showcase), FAQ groups, contact interests/budgets, 3 fictional career roles (same paths), 3 non-binding legal summaries |
| `src/lib/pricing.js` | Unchanged demo amounts (R499 / R999 / R1 499 / R4 999 monthly, yearly = 11 × monthly, USD table) labelled illustrative |
| `src/lib/demo-service.js` | Local-only simulated services producing `DEMO-PAY/ONB/MSG/APP-*` references with selectable success/failure/cancel outcomes |

The 3D gallery (`scenes/gallery.js`), conventional pages (`src/pages/**`) and tests all read
the same records — no duplicated project strings. On `/work`, each fictional card renders
`.legacy-anchor` spans for its aliases (`id="tiny-homes-sa"` etc.), so old saved links still
scroll to the matching card while the displayed identity is always fictional. There are zero
external contact links: contact channels are synthetic, non-clickable text; `demo-guards.js`
still intercepts any external/tel/mailto anchor (verified by injecting synthetic links in E14)
and shows a confirmation modal or synthetic preview.

## 4. Conventional SPA (unchanged structure, sanitised content)

`src/main.js` is a small history-API router mapping the 54 route paths to renderers in
`src/pages/**` (`home.js`, `packages.js`, `signup.js`, `get-started.js`, `cost-calculator.js`,
`contact-careers.js`, `static.js`) with state in `src/lib/prefs.js` (currency/theme) and local
`sessionStorage`/`localStorage` keys under `px-demo:*`. Forms validate with `src/lib/forms.js`,
submit only through `demo-service.js`, show `DEMO-*` references, and never call the network.
`src/ui.js` provides the shared header/footer (new orbital SVG mark), accordions, plan cards,
and the external-link modal. `public/demo-guards.{js,css}` adds the persistent fixed demo badge
and the guard modal; `home.html` loads `/demo-guards.css`, `/demo-guards.js` and
`/src/main.js`.

## 5. Assets, fonts, provenance and build

- Fonts: official `@fontsource-variable/inter` and `@fontsource/ibm-plex-mono` packages;
  OFL texts in `docs/licenses/`. No font CDN requests.
- Original visual assets: `public/favicon.svg` (orbital mark), `public/demo-art/*` icons +
  OG image rendered from that mark, `public/site.webmanifest`, authored CSS/Canvas/Three art.
  Full registry in `docs/phase-3/asset-provenance.md`.
- Removed in Phase 3: `public/assets/**`, `public/img/**`, `public/fonts/**`,
  `public/js|css/currency.*`, `research/intercepted/**`, `research/measurements/**`,
  `research/scripts/**` and the old `docs/media/**` (regenerated from the new build).
  `scripts/provenance-audit.mjs` enforces this on the tracked tree, source references,
  `dist/` and license files.

## 6. Verification architecture

| Layer | Script | What it proves |
| --- | --- | --- |
| Unit (35) | `tests/unit/**` (`node:test`) | Forms/pricing/slugs; timeline ranges & `chapterStateAt`; calculator math/formats/query; fictional dataset, aliases and a source scan for forbidden real-world/captured tokens |
| E2E (21) | `tests/e2e/run.mjs` | 21 user-level scenarios on `vite preview` + headless Chrome: immersive readiness/narrative/backwards scroll, conventional flows, synthetic calculator, anchors/aliases, zero outbound links, route coverage, 404, mobile overflow, reduced motion, no-WebGL fallback, performance and safety, every scenario audited for page errors, console errors, failed requests, external requests and non-GET requests |
| Navigation | `scripts/navigation-audit.mjs` | BFS from `/` and `/experience` over the 54-route inventory: 54 verified/reachable, 0 unknown/placeholder/broken/external links, 0 runtime errors → `docs/phase-3-navigation-audit.json` |
| Visual | `scripts/visual-harness.mjs` + `compare-visuals.py` | 195 captures (130 immersive progress across 5 viewports, 5 alias proofs, 5 light-section `#more` captures, 50 conventional, 5 desktop states); blank check; diagnostic SSIM vs the private historical reference only → `docs/phase-3-visual-report.md` and `artifacts/visual/phase-3/report.json` |
| Provenance | `scripts/provenance-audit.mjs` | Tracked tree, source references, `dist/` (46 files), licenses/dependencies → `docs/phase-3-provenance-check.json` |
| Motion/media | `scripts/record-motion.mjs`, `scripts/capture-readme-gif.mjs` | Local review clip (gitignored) and README GIF regenerated from the new build |

Determinism hooks used by the tests: `/?progress=0.5&still=1`, `window.__PX_DEMO__`
(`setProgress`, `getState`), `data-experience-*` attributes, and the same DOM ids in the
calculator and conventional forms. `npm test` runs unit → e2e → visual → navigation →
provenance; evidence goes to `docs/phase-3-*` (and `artifacts/visual/phase-3/` locally).

## 7. How to explain the rebuild in one pass

1. Phases 1–2 removed every captured asset (audit + provenance scripts) and replaced the
   runtime with official Three.js + GSAP + Lenis in authored modules.
2. The experience is a single WebGL scene graph driven by one scroll progress value: Lenis
   smooths input, GSAP ScrollTrigger measures progress, a pure timeline maps it to seven
   chapters, DOM sticky cards reflect the active chapter, and the renderer swaps seven
   procedural scenes with deterministic transitions.
3. Everything visual is original: geometry, Canvas-drawn projects, mark, CSS art, icons/OG;
   fonts and libraries come from official npm packages with licenses recorded.
4. The conventional site kept its routes and behaviour, but all clients, people, contacts,
   imagery and copy became fictional and clearly labelled; legacy anchors map old links onto
   the new fictional cards.
5. Fresh evidence covers unit, E2E, navigation, visual and provenance, and the visual report
   separates blank-check pass from diagnostic similarity to the historical reference.
