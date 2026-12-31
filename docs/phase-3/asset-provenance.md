# Phase 3 — Asset provenance inventory

This inventory records the origin, license and usage of every non-code asset that ships in the
clean branch `feat/independent-immersive-experience`, and the captured material that was removed
from the deliverable. It is updated whenever assets change.

## Removed captured material (not in the deliverable)

Removed in Phase 3 (commit `9491d6e`) after the read-only audit in
`docs/phase-3/phase-1-provenance.md`. None of these files are referenced by the new runtime or
by the conventional site; they remain only in older Git revisions and old deployments (owner
decision, untouched in this phase).

| Removed path | What it was | Why removed |
| --- | --- | --- |
| `public/assets/**` (99 files) | Captured runtime bundles (`experience-Dig7yGHz.js`, `experience-Bk8K5RnL.css`, `ui-BhZgA_Se.css`, `ui-Bhzuwrbn.js`, `modulepreload-polyfill-B5Qt9EMX.js`) and 94 hashed Archivo / IBM Plex Mono / Inter font files copied from the original site | Captured from the original site; replaced by authored modules and official npm packages |
| `public/img/**`, `public/site.webmanifest` (25 files) | Client work photos, founders photo, blog stock photos (`photo-*`), OG image, app icons, manifest — identical to the captured mirror | Captured media; replaced by authored brand mark, generated icons/OG image and neutral manifest |
| `public/fonts/**` (2 files) | GeneralSans / Satoshi woff2 without source/license record | Provenance unverified; replaced by Fontsource Inter Variable + IBM Plex Mono |
| `public/js/currency.js`, `public/css/currency.css` | Part of captured runtime inventory | Captured; conventional site uses authored `src/lib/prefs.js` |
| `research/intercepted/**`, `research/intercepted-capture.*` (131 files) | Raw mirror of the original site (JS/CSS/HTML/fonts/images) | Captured material |
| `research/measurements/**` (59 files) | DOM/timeline/performance dumps captured from the original runtime | Captured-derived dumps; new measurements come from the new build (`artifacts/visual/phase-3/`) |
| `research/scripts/**` (19 files) | Probes written against the original site / captured runtime | Captured-derived tooling; replaced by new harness scripts |
| `docs/media/**` (4 files, at that time) | Old scroll GIF and screenshots of the captured runtime | Regenerated from the new build (Phase 6) |

Retained by owner decision as textual behavioural notes (not code, not visual assets):
`research/reports/**` (9 reports), `docs/reverse-engineering/**` (flows + route inventory contract),
and the Phase 2 historical reports `docs/phase-2-*` (superseded, kept as truthful history).
`research/reference/**` and `artifacts/visual/**` are local-only and ignored by Git.

## Shipped non-code assets (new implementation)

| Asset | Origin / creator | License / terms | Usage |
| --- | --- | --- | --- |
| `public/favicon.svg` | Authored in Phase 3 (orbital abstract mark: silver ring + tilted orbit + cyan dot + warm tick) | Original work for this demo | Favicon for all shells |
| `public/demo-art/icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | Rendered in Phase 3 from the authored `favicon.svg` mark with headless Chrome | Original work for this demo | Web app manifest icons, apple touch icon |
| `public/demo-art/og-image.png` | Authored in Phase 3 (HTML/CSS composition with the authored mark, Inter Variable font rendered locally) | Original work for this demo | Open Graph / Twitter card image |
| `public/site.webmanifest` | Authored in Phase 3 | Original work | Manifest for the demo site |
| `public/demo-guards.js`, `public/demo-guards.css` | Authored in Phase 2 (present in the authored conventional site, not in the captured mirror); font stacks updated to Inter in Phase 3 | Original work for this demo | Demo badge + external-link / tel / mailto confirmation modal |
| Immersive geometry, materials, CanvasTexture artwork, CSS/SVG artwork | Authored in Phase 3 under `src/experience/**` (Three.js geometry, Canvas 2D textures, CSS) | Original work for this demo | `/` and `/experience` |
| Conventional CSS project artwork (`project-art`) | Authored in Phase 2; data-driven from the fictional `demoProjects` palette/motif in Phase 3 | Original work for this demo | `/work`, `/home` |
| Fonts: Inter Variable (`@fontsource-variable/inter@6.0.2`) | Official npm package (The Inter Project Authors) | SIL Open Font License 1.1 — copy in `docs/licenses/Inter-OFL.txt` | UI/editorial type (immersive + conventional) |
| Fonts: IBM Plex Mono (`@fontsource/ibm-plex-mono@6.0.2`, weights 400/500/600) | Official npm package (IBM Corp.) | SIL Open Font License 1.1 — copy in `docs/licenses/IBM-Plex-Mono-OFL.txt` | HUD labels, mono details |
| Libraries: `three@0.188.0`, `gsap@3.15.1`, `lenis@1.3.32`, `vite@8.4.6`, `playwright-core@1.58.x` | Official npm packages | MIT / respective official licenses | Runtime and tooling |
| `docs/media/root-scroll.gif`, screenshots | Regenerated in Phase 6 from the new build via `scripts/capture-readme-gif.mjs` and `scripts/visual-harness.mjs` | Original captures of this demo | README documentation |

## Rules enforced

- No downloaded stock imagery, client photos, original-site screenshots, shaders, models or
  captured bundles are used or bundled.
- Every visual asset is either generated at runtime (Three.js / Canvas 2D / CSS) or authored SVG/PNG
  committed under `public/` and listed above.
- Automated checks: `tests/unit/demo-data.test.mjs` scans source for forbidden real-world tokens
  and captured filenames; `scripts/provenance-audit.mjs` verifies the tracked tree, source references,
  built `dist/` and licence files (report in `docs/phase-3-provenance-check.json`).
