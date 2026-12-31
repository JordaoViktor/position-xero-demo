# Phase 3 Visual Report

Generated at: 2026-12-31T18:51:02.910858+00:00

## Method

All captures were produced locally by `scripts/visual-harness.mjs` against the Vite production preview (Chrome headless via `playwright-core`, DPR 1, USD demo currency). Every capture is checked for blankness: the grayscale image must have standard deviation >= 4 and mean >= 3.

Diagnostic comparison uses grayscale SSIM (11px box window), mean absolute grayscale difference and the share of pixels differing by more than 30/255, computed only where an exact-size private historical reference exists.

**Diagnostic only:** the SSIM comparison vs the private reference is DIAGNOSTIC ONLY. The reference is historical captures of the original site kept outside Git. The new implementation intentionally has independent geometry/artwork and fictional content plus a new brand mark, so low SSIM is expected and is not an authoring/parity target. `/` and `/experience` are the new authored runtime; conventional pages were resanitized. No claim of identical implementation is made.

## Coverage

- Viewports: desktop, v1280, tablet, mobile, mobile-small
- Immersive progress points per viewport: 26 (0, 5, 10, 15, 20, 25, 30, 34, 35, 40, 44, 45, 50, 55, 58, 60, 65, 70, 73, 75, 80, 85, 90, 91, 95, 100)
- Immersive progress captures: 130
- `/experience` alias-proof captures: 5
- Immersive light-section captures (`#more`): 5
- Conventional captures: 50
- Interactive state captures (desktop): 5
- Total captures: 195

| Viewport | Progress | Alias proof | Light | Conventional | Total |
| --- | ---: | ---: | ---: | ---: | ---: |
| desktop | 26 | 1 | 1 | 10 | 43 |
| v1280 | 26 | 1 | 1 | 10 | 38 |
| tablet | 26 | 1 | 1 | 10 | 38 |
| mobile | 26 | 1 | 1 | 10 | 38 |
| mobile-small | 26 | 1 | 1 | 10 | 38 |

## Blank check

- Captures checked: 195
- Passed: 195
- Failed: 0
- Missing files: 0

All captures are non-blank.

## Diagnostic SSIM vs private historical reference

- Overall compared pairs: 136 of 185 comparable rows (195 total captures; states and alias proofs are local-only)
- Overall median / min / max SSIM: 0.2293 / 0.0912 / 0.7081
- No-reference-baseline rows: 49
- Status counts: compared=136, no-reference-baseline=49

### By viewport

| Viewport | n | Median SSIM | Min SSIM | Max SSIM |
| --- | ---: | ---: | ---: | ---: |
| desktop | 34 | 0.2500 | 0.1108 | 0.7052 |
| v1280 | 9 | 0.6410 | 0.5952 | 0.7081 |
| tablet | 30 | 0.2407 | 0.0986 | 0.5409 |
| mobile | 33 | 0.1857 | 0.1054 | 0.5428 |
| mobile-small | 30 | 0.1757 | 0.0912 | 0.5502 |

### Immersive progress by chapter

| Chapter | Progress range (%) | n | Median SSIM | Min SSIM | Max SSIM |
| --- | --- | ---: | ---: | ---: | ---: |
| intro | 0–15 | 12 | 0.1547 | 0.1086 | 0.2595 |
| proof | 15–34 | 16 | 0.1661 | 0.1004 | 0.3207 |
| discovery | 34–44 | 10 | 0.1671 | 0.1179 | 0.2285 |
| calculator | 44–58 | 14 | 0.1933 | 0.0912 | 0.2507 |
| method | 58–73 | 14 | 0.1588 | 0.0986 | 0.2259 |
| services | 73–91 | 16 | 0.2351 | 0.1438 | 0.3750 |
| outro | 91–100 | 8 | 0.2580 | 0.1562 | 0.3022 |

### Conventional pages

| Group | n | Median SSIM | Min SSIM | Max SSIM |
| --- | ---: | ---: | ---: | ---: |
| Conventional (all viewports) | 46 | 0.5395 | 0.3575 | 0.7081 |

### Local-only captures

- Interactive states: state-packages-yearly, state-sign-up-checkout-dialog, state-cost-calculator-quote, state-home-dark, state-experience-calculator
- Alias proofs: desktop/alias-proof, v1280/alias-proof, tablet/alias-proof, mobile/alias-proof, mobile-small/alias-proof

## Result

PASS
