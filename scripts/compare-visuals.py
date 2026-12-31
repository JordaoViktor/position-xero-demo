import json, os, statistics, sys
from datetime import datetime, timezone
from PIL import Image
import numpy as np

MANIFEST = 'artifacts/visual/phase-3/local-manifest.json'
OUT_JSON = 'artifacts/visual/phase-3/report.json'
OUT_MD = 'docs/phase-3-visual-report.md'

CHAPTERS = [
    ('intro', 0, 15),
    ('proof', 15, 34),
    ('discovery', 34, 44),
    ('calculator', 44, 58),
    ('method', 58, 73),
    ('services', 73, 91),
    ('outro', 91, 100),
]

SLUG_MAP = {'cost-calculator': 'website-cost-calculator-south-africa'}
IMMERSIVE_VPS_WITH_BASELINE = {'desktop', 'tablet', 'mobile', 'mobile-small'}


def box_mean(a, k):
    pad = k // 2
    ap = np.pad(a, ((pad, pad), (pad, pad)), mode='edge')
    cs = np.cumsum(np.cumsum(ap, axis=0), axis=1)
    cs = np.pad(cs, ((1, 0), (1, 0)))
    H, W = a.shape
    return (cs[k:k + H, k:k + W] - cs[0:H, k:k + W] - cs[k:k + H, 0:W] + cs[0:H, 0:W]) / (k * k)


def ssim(a, b, k=11):
    C1 = (0.01 * 255) ** 2
    C2 = (0.03 * 255) ** 2
    mu1 = box_mean(a, k)
    mu2 = box_mean(b, k)
    s1 = box_mean(a * a, k) - mu1 * mu1
    s2 = box_mean(b * b, k) - mu2 * mu2
    s12 = box_mean(a * b, k) - mu1 * mu2
    m = ((2 * mu1 * mu2 + C1) * (2 * s12 + C2)) / ((mu1 * mu1 + mu2 * mu2 + C1) * (s1 + s2 + C2))
    return float(m.mean())


def stats(vals):
    if not vals:
        return {'n': 0, 'medianSsim': None, 'minSsim': None, 'maxSsim': None}
    return {
        'n': len(vals),
        'medianSsim': round(statistics.median(vals), 4),
        'minSsim': round(min(vals), 4),
        'maxSsim': round(max(vals), 4),
    }


def chapter_for_pct(pct):
    for cid, lo, hi in CHAPTERS:
        if cid == 'outro':
            if pct >= lo:
                return cid
        elif lo <= pct < hi:
            return cid
    return 'outro'


def fmt(v):
    return '—' if v is None else f'{v:.4f}'


def main():
    if not os.path.exists(MANIFEST):
        print(f'manifest missing: {MANIFEST}', file=sys.stderr)
        return 1
    m = json.load(open(MANIFEST))
    captures = m.get('captures', [])
    if not captures:
        print('manifest has no captures', file=sys.stderr)
        return 1

    generated_at = datetime.now(timezone.utc).isoformat()

    # (1) Blank check for every capture, plus existence check.
    blank_rows = []
    blank_failures = []
    missing_captures = []
    for cap in captures:
        file = cap.get('file')
        if not file or not os.path.exists(file):
            missing_captures.append({'viewport': cap.get('viewport'), 'slug': cap.get('slug'), 'file': file})
            blank_rows.append({'viewport': cap.get('viewport'), 'slug': cap.get('slug'), 'file': file, 'status': 'missing'})
            blank_failures.append({'viewport': cap.get('viewport'), 'slug': cap.get('slug'), 'file': file, 'reason': 'missing'})
            continue
        arr = np.asarray(Image.open(file).convert('L')).astype(np.float64)
        mean = float(arr.mean())
        std = float(arr.std())
        ok = not (std < 4 or mean < 3)
        row = {'viewport': cap.get('viewport'), 'slug': cap.get('slug'), 'file': file, 'mean': round(mean, 3), 'std': round(std, 3), 'status': 'ok' if ok else 'blank'}
        blank_rows.append(row)
        if not ok:
            blank_failures.append({**row, 'reason': f'std {std:.3f} < 4 or mean {mean:.3f} < 3'})
    blank_summary = {
        'total': len(captures),
        'passed': len(captures) - len(blank_failures),
        'failed': len(blank_failures),
        'missing': len(missing_captures),
        'failures': blank_failures,
    }

    # (2) Diagnostic comparison vs private historical reference.
    rows = []
    states = []
    aliases = []
    for cap in captures:
        vp = cap.get('viewport')
        slug = cap.get('slug')
        kind = cap.get('kind')
        if cap.get('stateOnly'):
            states.append({'viewport': vp, 'slug': slug, 'file': cap.get('file'), 'route': cap.get('route')})
            continue
        if slug == 'alias-proof' or kind == 'immersive-alias':
            aliases.append({'viewport': vp, 'slug': slug, 'file': cap.get('file'), 'route': cap.get('route'), 'progress': cap.get('progress')})
            continue
        if slug.startswith('progress-') and cap.get('progress') is not None:
            pct = int(round(float(cap['progress']) * 100))
            pct3 = f'{pct:03d}'
            chapter = chapter_for_pct(pct)
            if vp in IMMERSIVE_VPS_WITH_BASELINE:
                ref = f'research/reference/{vp}/progress-{pct3}.png'
            else:
                ref = None
            entry = {
                'viewport': vp,
                'slug': slug,
                'kind': 'immersive',
                'progress': cap.get('progress'),
                'pct': pct,
                'chapter': chapter,
                'local': cap.get('file'),
                'reference': ref,
            }
            if ref is None:
                rows.append({**entry, 'status': 'no-reference-baseline', 'note': 'No private baseline for this viewport'})
                continue
        else:
            ref_slug = slug
            if vp == 'desktop' and slug == 'cost-calculator':
                ref_slug = 'website-cost-calculator-south-africa'
            elif vp == 'desktop' and slug == 'sign-up':
                ref_slug = 'sign-up-package-minimum-billing-monthly'
            elif vp != 'desktop':
                ref_slug = SLUG_MAP.get(slug, slug)
            ref = f'research/reference/phase-2/{vp}/{ref_slug}.jpg'
            entry = {
                'viewport': vp,
                'slug': slug,
                'kind': 'conventional',
                'local': cap.get('file'),
                'reference': ref,
            }
        if ref is None or not os.path.exists(ref):
            rows.append({**entry, 'status': 'no-reference-baseline'})
            continue
        local_path = cap.get('file')
        if not local_path or not os.path.exists(local_path):
            rows.append({**entry, 'status': 'missing-local-capture'})
            continue
        a = np.asarray(Image.open(ref).convert('L')).astype(np.float64)
        b = np.asarray(Image.open(local_path).convert('L')).astype(np.float64)
        if a.shape != b.shape:
            rows.append({**entry, 'status': 'dimension-mismatch', 'ref_shape': list(a.shape), 'local_shape': list(b.shape)})
            continue
        ss = ssim(a, b)
        d = np.abs(a - b)
        rows.append({
            **entry,
            'status': 'compared',
            'ssim': round(ss, 4),
            'meanAbsDiff': round(float(d.mean()), 2),
            'pixelDiffRatioGt30': round(float((d > 30).mean()), 4),
        })

    comp = [r for r in rows if r['status'] == 'compared']
    immersive_comp = [r for r in comp if r['kind'] == 'immersive']
    conventional_comp = [r for r in comp if r['kind'] == 'conventional']

    overall = {
        'nCompared': len(comp),
        'nTotalCaptures': len(captures),
        'nRows': len(rows),
        'medianSsim': round(statistics.median([r['ssim'] for r in comp]), 4) if comp else None,
        'meanSsim': round(statistics.mean([r['ssim'] for r in comp]), 4) if comp else None,
        'minSsim': round(min([r['ssim'] for r in comp]), 4) if comp else None,
        'maxSsim': round(max([r['ssim'] for r in comp]), 4) if comp else None,
    }

    viewports_in_manifest = [v['id'] for v in m.get('viewports', [])]
    by_viewport = {}
    for vp in viewports_in_manifest:
        vals = [r['ssim'] for r in comp if r['viewport'] == vp]
        by_viewport[vp] = stats(vals)
    for vp in sorted(set(r['viewport'] for r in comp if r['viewport'] not in by_viewport)):
        by_viewport[vp] = stats([r['ssim'] for r in comp if r['viewport'] == vp])

    immersive_by_chapter = {}
    for cid, lo, hi in CHAPTERS:
        vals = [r['ssim'] for r in immersive_comp if r['chapter'] == cid]
        immersive_by_chapter[cid] = {'rangePct': [lo, hi], **stats(vals)}

    conventional = {
        'n': len(conventional_comp),
        'medianSsim': round(statistics.median([r['ssim'] for r in conventional_comp]), 4) if conventional_comp else None,
        'minSsim': round(min([r['ssim'] for r in conventional_comp]), 4) if conventional_comp else None,
        'maxSsim': round(max([r['ssim'] for r in conventional_comp]), 4) if conventional_comp else None,
    }

    status_counts = {}
    for r in rows:
        status_counts[r['status']] = status_counts.get(r['status'], 0) + 1

    report = {
        'generatedAt': generated_at,
        'method': 'Phase 3 local visual audit. Blank check on every capture (grayscale std < 4 or mean < 3 fails). Diagnostic comparison vs private historical reference where an exact-size reference exists: grayscale SSIM (11px box window) + mean absolute grayscale difference + share of pixels differing by more than 30/255. Local captures via Playwright Chrome headless at DPR 1 with USD demo currency.',
        'diagnosticNote': 'SSIM is diagnostic only. The private reference consists of historical captures of the original site kept outside Git. The new implementation intentionally has independent geometry/artwork, fictional content and a new brand mark, so low SSIM is expected and is not an authoring/parity target. / and /experience are the new authored runtime; conventional pages were resanitized. No claim of identical implementation.',
        'manifest': MANIFEST,
        'capturedAt': m.get('capturedAt'),
        'base': m.get('base'),
        'coverage': {
            'viewports': m.get('viewports'),
            'progressPoints': m.get('progressPoints'),
            'progressPointCount': len(m.get('progressPoints', [])),
            'capturesPerViewport': {
                vp: len([c for c in captures if c.get('viewport') == vp])
                for vp in viewports_in_manifest
            },
            'progressCaptures': len([c for c in captures if c.get('kind') == 'immersive']),
            'lightCaptures': len([c for c in captures if c.get('kind') == 'immersive-light']),
            'aliasProofCaptures': len(aliases),
            'conventionalCaptures': len([c for c in captures if c.get('kind') == 'conventional']),
            'states': states,
        },
        'blankCheck': blank_summary,
        'overall': overall,
        'byViewport': by_viewport,
        'immersiveByChapter': immersive_by_chapter,
        'conventional': conventional,
        'statusCounts': status_counts,
        'noReferenceCount': status_counts.get('no-reference-baseline', 0),
        'rows': rows,
        'localOnlyStates': states,
        'aliasProofs': aliases,
    }

    os.makedirs(os.path.dirname(OUT_JSON), exist_ok=True)
    json.dump(report, open(OUT_JSON, 'w'), indent=2)

    # (3) Markdown report.
    lines = []
    lines.append('# Phase 3 Visual Report')
    lines.append('')
    lines.append(f'Generated at: {generated_at}')
    lines.append('')
    lines.append('## Method')
    lines.append('')
    lines.append('All captures were produced locally by `scripts/visual-harness.mjs` against the Vite production preview (Chrome headless via `playwright-core`, DPR 1, USD demo currency). Every capture is checked for blankness: the grayscale image must have standard deviation >= 4 and mean >= 3.')
    lines.append('')
    lines.append('Diagnostic comparison uses grayscale SSIM (11px box window), mean absolute grayscale difference and the share of pixels differing by more than 30/255, computed only where an exact-size private historical reference exists.')
    lines.append('')
    lines.append('**Diagnostic only:** the SSIM comparison vs the private reference is DIAGNOSTIC ONLY. The reference is historical captures of the original site kept outside Git. The new implementation intentionally has independent geometry/artwork and fictional content plus a new brand mark, so low SSIM is expected and is not an authoring/parity target. `/` and `/experience` are the new authored runtime; conventional pages were resanitized. No claim of identical implementation is made.')
    lines.append('')
    lines.append('## Coverage')
    lines.append('')
    lines.append(f'- Viewports: {", ".join(viewports_in_manifest)}')
    lines.append(f'- Immersive progress points per viewport: {len(m.get("progressPoints", []))} ({", ".join(str(int(round(p * 100))) for p in m.get("progressPoints", []))})')
    lines.append(f'- Immersive progress captures: {report["coverage"]["progressCaptures"]}')
    lines.append(f'- `/experience` alias-proof captures: {report["coverage"]["aliasProofCaptures"]}')
    lines.append(f'- Immersive light-section captures (`#more`): {report["coverage"]["lightCaptures"]}')
    lines.append(f'- Conventional captures: {report["coverage"]["conventionalCaptures"]}')
    lines.append(f'- Interactive state captures (desktop): {len(states)}')
    lines.append(f'- Total captures: {len(captures)}')
    lines.append('')
    lines.append('| Viewport | Progress | Alias proof | Light | Conventional | Total |')
    lines.append('| --- | ---: | ---: | ---: | ---: | ---: |')
    for vp in viewports_in_manifest:
        caps = [c for c in captures if c.get('viewport') == vp]
        lines.append(f'| {vp} | {len([c for c in caps if c.get("kind") == "immersive"])} | {len([c for c in caps if c.get("kind") == "immersive-alias"])} | {len([c for c in caps if c.get("kind") == "immersive-light"])} | {len([c for c in caps if c.get("kind") == "conventional"])} | {len(caps)} |')
    lines.append('')
    lines.append('## Blank check')
    lines.append('')
    lines.append(f'- Captures checked: {blank_summary["total"]}')
    lines.append(f'- Passed: {blank_summary["passed"]}')
    lines.append(f'- Failed: {blank_summary["failed"]}')
    lines.append(f'- Missing files: {blank_summary["missing"]}')
    lines.append('')
    if not blank_failures:
        lines.append('All captures are non-blank.')
    else:
        lines.append('Blank-check failures:')
        lines.append('')
        lines.append('| Viewport | Slug | Reason |')
        lines.append('| --- | --- | --- |')
        for f in blank_failures:
            lines.append(f'| {f["viewport"]} | {f["slug"]} | {f.get("reason", "missing")} |')
    lines.append('')
    lines.append('## Diagnostic SSIM vs private historical reference')
    lines.append('')
    lines.append(f'- Overall compared pairs: {overall["nCompared"]} of {len(rows)} comparable rows ({len(captures)} total captures; states and alias proofs are local-only)')
    lines.append(f'- Overall median / min / max SSIM: {fmt(overall["medianSsim"])} / {fmt(overall["minSsim"])} / {fmt(overall["maxSsim"])}')
    lines.append(f'- No-reference-baseline rows: {report["noReferenceCount"]}')
    lines.append(f'- Status counts: {", ".join(f"{k}={v}" for k, v in sorted(status_counts.items()))}')
    lines.append('')
    lines.append('### By viewport')
    lines.append('')
    lines.append('| Viewport | n | Median SSIM | Min SSIM | Max SSIM |')
    lines.append('| --- | ---: | ---: | ---: | ---: |')
    for vp, s in by_viewport.items():
        lines.append(f'| {vp} | {s["n"]} | {fmt(s["medianSsim"])} | {fmt(s["minSsim"])} | {fmt(s["maxSsim"])} |')
    lines.append('')
    lines.append('### Immersive progress by chapter')
    lines.append('')
    lines.append('| Chapter | Progress range (%) | n | Median SSIM | Min SSIM | Max SSIM |')
    lines.append('| --- | --- | ---: | ---: | ---: | ---: |')
    for cid, lo, hi in CHAPTERS:
        s = immersive_by_chapter[cid]
        lines.append(f'| {cid} | {lo}–{hi} | {s["n"]} | {fmt(s["medianSsim"])} | {fmt(s["minSsim"])} | {fmt(s["maxSsim"])} |')
    lines.append('')
    lines.append('### Conventional pages')
    lines.append('')
    lines.append('| Group | n | Median SSIM | Min SSIM | Max SSIM |')
    lines.append('| --- | ---: | ---: | ---: | ---: |')
    lines.append(f'| Conventional (all viewports) | {conventional["n"]} | {fmt(conventional["medianSsim"])} | {fmt(conventional["minSsim"])} | {fmt(conventional["maxSsim"])} |')
    lines.append('')
    lines.append('### Local-only captures')
    lines.append('')
    lines.append(f'- Interactive states: {", ".join(s["slug"] for s in states) or "none"}')
    lines.append('- Alias proofs: ' + (', '.join(a['viewport'] + '/' + a['slug'] for a in aliases) or 'none'))
    lines.append('')
    lines.append('## Result')
    lines.append('')
    lines.append('PASS' if not blank_failures else 'FAIL')
    lines.append('')
    os.makedirs(os.path.dirname(OUT_MD), exist_ok=True)
    open(OUT_MD, 'w').write('\n'.join(lines))

    print(json.dumps({
        'blankCheck': {k: blank_summary[k] for k in ('total', 'passed', 'failed', 'missing')},
        'overall': overall,
        'byViewport': by_viewport,
        'immersiveByChapter': immersive_by_chapter,
        'conventional': conventional,
        'noReferenceCount': report['noReferenceCount'],
        'statusCounts': status_counts,
    }, indent=2))

    if blank_failures:
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
