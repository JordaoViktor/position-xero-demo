# Phase 3 — Visual review and media (Phase 6)

All captures and recordings below were produced from the new Phase 3 build (branch
`feat/independent-immersive-experience`). No captures from the captured runtime or from
Phase 2 are reused. Machine-generated numbers live in `docs/phase-3-visual-report.md`
(195 captures, 195 non-blank, diagnostic SSIM only) and `docs/phase-3-test-results.json`.

## Regenerated README media (tracked)

| File | How | Notes |
| --- | --- | --- |
| `docs/media/root-scroll.gif` | `node scripts/capture-readme-gif.mjs` (new runtime `/?` scroll, wheel events through Lenis, webm → ffmpeg palette → gifsicle lossy 50) | 4.17 MB, 700×394, 7 fps, ~16.1 s, below GitHub's 5 MB inline limit; includes the ambient aura/grain, progress rail, chapter cross-fades, the dark→light fade and the final white editorial section |
| `docs/media/home.jpg` | `artifacts/visual/phase-3/desktop/home.jpg` (1440×900, from the new harness) | Conventional demo home with fictional content |
| `docs/media/packages.jpg` | `artifacts/visual/phase-3/desktop/packages.jpg` | Demo packages page |
| `docs/media/work.jpg` | `artifacts/visual/phase-3/desktop/work.jpg` | Fictional portfolio demo |

`docs/media/` is the only visual media shipped in the repo; it now shows the authored
implementation and the fictional dataset.

## Motion recording for human review (local only, gitignored)

- `scripts/record-motion.mjs` records `/` in motion mode at 1280×720 (hold 3.2 s → 13 s eased
  wheel scroll through every chapter → 1.6 s end hold) and converts to mp4.
- Outputs: `artifacts/visual/phase-3/motion/experience-scroll.mp4` (5.16 MB) and
  `artifacts/visual/phase-3/motion/experience-scroll.webm` (4.70 MB); the clip continues into the
  light editorial section after the dark chapters.
- Review contact sheets (local, generated from `artifacts/visual/phase-3/**` captures with
  Pillow): `artifacts/visual/phase-3/review/contact-sheet-{desktop,mobile,tablet}.png` and
  `contact-sheet-boundaries-desktop.png`.

## What the review covers

- 26 progress points per viewport (0, 5, 10, 15, 20, 25, 30, 34, 35, 40, 44, 45, 50, 55, 58,
  60, 65, 70, 73, 75, 80, 85, 90, 91, 95, 100 %) across 1440×900, 1280×800, 768×1024,
  390×844 and 360×800 — all chapters, both transition edges and holds.
- 10 conventional routes per viewport and 5 desktop interactive states (packages yearly,
  sign-up checkout dialog, cost-calculator quote, home dark theme, immersive calculator with
  entered values).
- Every capture passed the blank check (mean ≥ 3, std ≥ 4). The harness recorded zero console
  errors, page errors, failed local requests, external requests, or readiness timeouts.

## Light editorial section (layout change after the dark chapters)

- After the dark scroll track the page switches to a warm paper background (`#F4F1EA`) with
  ink typography (`#0B1220`), accent orange/cyan, dot grid, a sliding marquee band and an
  editorial layout: headline "More signal, less noise.", stats strip (07 chapters, 05 fictional
  cases, 54 routes verified, 00 real transactions), a "things to try" list, five fictional
  case-study cards and a warm gradient CTA panel linking to the conventional demo site.
- Effects: marquee animation, IntersectionObserver reveal-on-scroll with stagger, pointer
  spotlight (radial glow following the cursor) and an adaptive header that fades from dark to
  light while the light section is in view; the footer turns light too.
- Determinism/accessibility: still/static/reduced-motion modes show every revealed element
  immediately and stop the marquee/spotlight; no horizontal overflow at 390/360 px.
- Harness now also captures the light section in all five viewports (`light-more.png`), raising
  the visual suite to 195 captures; the fresh run reports 195/195 non-blank and the same 136
  diagnostic SSIM pairs as before (overall median 0.2293).

## Fade and plastic interaction (owner follow-up)

- **Dark→light fade:** the light section now starts with a `.exp-light-fade` band (gradient from
  `#080B10` to transparent over up to 280 px), so as you scroll past the outro the white
  surface, marquee and headline emerge out of the dark instead of cutting abruptly. The CTA
  panel "No 3D needed to see the rest." uses a slower, stronger fade reveal (0.9 s, opacity +
  blur + slight scale).
- **Plastic pointer effect:** moving the pointer over the dark chapters pushes and bends the
  nearby 3D pieces along the camera direction with a soft radial bulge and a bouncy spring back
  when the pointer leaves — verified locally at 60 fps on every chapter while sweeping the
  pointer (vertices per chapter: intro 5 565 · proof 12 590 · discovery 1 268 · calculator 792
  · method 4 585 · services 7 977 · outro 7 719), zero console errors and rest vertices fully
  restored after release (`stage.plastic.press` returns to 0). Still/reduced-motion freeze it.
- Full `npm test` re-run after both changes: 35 unit, 21 E2E, 54/54 navigation, 195/195
  non-blank captures, provenance PASS; E19 59.3 fps (179 frames, 16.85 ms avg, 33.5 ms worst).

## Continuous SVG animation (owner follow-up)

- The light section now ends with an original inline SVG line illustration: a flowing dashed
  sine wave (cyan + orange dash flows), a ticked track with a sliding signal dot and pulsing
  ring, four method nodes (diamonds) that pulse/rotate with staggered delays, a rotating
  orbital mark echoing the brand symbol, and drifting small shapes; caption "Discover, build,
  review, launch — a continuous line that never really ends." CSS-only animations (no SMIL, no
  GIF, no external assets), all frozen in still/reduced-motion modes.
- Verified locally at 1440×900 and 390×844: loops running (computed animations active), no
  console errors, no horizontal overflow (310 px tall desktop, compresses cleanly on mobile).
- Fresh `npm test` after this change: 35 unit, 21 E2E, 54/54 navigation, 195/195 non-blank
  captures, provenance PASS (98 tracked, 41 source/config files).

## Visual review notes and deliberate differences from the reference

- **The reference is a benchmark, not a clone target.** All geometry, materials, CanvasTexture
  artwork, layout overlays, the abstract orbital mark and the copy are newly authored. The
  experience is one WebGL canvas plus sticky semantic DOM overlays instead of the original
  multi-canvas architecture.
- **Chapter rhythm** follows the public narrative (intro → proof/gallery → position zero →
  calculator → method → services → outro) with the ranges approved in Phase 1. The 3D content
  is different by design: procedurally generated interlocking fins, five fictional browser
  panels drawn at runtime, answer-plane stack, bar-chart sculpture, node curve, three service
  modules and the orbital mark.
- **Calculator** is a new illustrative enquiry model (visitors × conversion rate × average job
  value), not the original revenue calculator. It is DOM-based, keyboard/touch operable and
  announced via `aria-live`.
- **Conventional pages** keep the layout/spacing language of the previous authored SPA but use
  Fontsource Inter + IBM Plex Mono, the new orbital brand mark, fictional companies and
  metrics, synthetic non-clickable contact channels and original CSS project artwork.
- **End-of-page fix found during review:** at the bottom of the scroll track the sticky outro
  card used to be pushed up behind the footer at 720 px viewport height. The footer paddings
  were compacted and the outro card made more compact; at document end on 1280×720 the card
  sits fully visible (top 58 px, bottom 492 px) with the footer below (top 615 px), and on
  390×844 (top 78 px, bottom 522 px). The regenerated GIF reflects this fix.
- **Mobile (390×844, 360×800):** overlay cards span the viewport width, the 3D scene is lifted
  above the card, and no horizontal overflow was measured on any captured route. The fixed
  demo badge remains visible and does not cover controls.
- **Tablet (768×1024):** desktop framing kicks in at ≥ 768 px with the scene beside the card;
  captures show all chapters legible.

## Diagnostic SSIM (not a parity claim)

The private historical reference (`research/reference/**`, not tracked) yields 136 comparable
pairs; median SSIM is 0.2293 overall (mean 0.3121), 0.1547–0.2550 across immersive chapters,
and 0.5395 for the resanitized conventional pages (46 pairs). The extra ambient glow, tinted
aura and chapter cross-fades lowered the diagnostic similarity further, which is expected:
the new implementation intentionally changes geometry, artwork, branding, fonts and content,
so the number is kept only as a directional indicator of composition/contrast rhythm. Details
by viewport and chapter are in `docs/phase-3-visual-report.md`.

## Limitations / not yet reviewed

- No physical phone, tablet, screen reader, axe/Lighthouse audit, 200 % browser zoom or
  dedicated landscape-phone capture was performed. Reduced motion (static WebGL) and no-WebGL
  fallback were reviewed via automated captures/tests only.
- Motion was reviewed from the recorded clip and still sequences, not by a second human
  reviewer; the owner still needs to review the clip listed above.
- Performance numbers come from headless Chrome on this machine (E19: 59.3 fps average over a
  3 s scroll, 179 frames, 16.85 ms average frame, 33.4 ms worst frame, 1440×900 at DPR cap 1.5).
  Other hardware is not guaranteed and has not been measured.
- The reference baseline for `v1280` does not exist, so those 9 pairs are reported as
  no-reference-baseline. `research/reference/**` remains private and untracked.
