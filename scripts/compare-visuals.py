import json, os, statistics, sys
from PIL import Image
import numpy as np

def box_mean(a, k):
    pad = k // 2
    ap = np.pad(a, ((pad, pad), (pad, pad)), mode='edge')
    cs = np.cumsum(np.cumsum(ap, axis=0), axis=1)
    cs = np.pad(cs, ((1, 0), (1, 0)))
    H, W = a.shape
    return (cs[k:k+H, k:k+W] - cs[0:H, k:k+W] - cs[k:k+H, 0:W] + cs[0:H, 0:W]) / (k * k)

def ssim(a, b, k=11):
    C1 = (0.01 * 255) ** 2; C2 = (0.03 * 255) ** 2
    mu1 = box_mean(a, k); mu2 = box_mean(b, k)
    s1 = box_mean(a * a, k) - mu1 * mu1; s2 = box_mean(b * b, k) - mu2 * mu2
    s12 = box_mean(a * b, k) - mu1 * mu2
    m = ((2 * mu1 * mu2 + C1) * (2 * s12 + C2)) / ((mu1 * mu1 + mu2 * mu2 + C1) * (s1 + s2 + C2))
    return float(m.mean())

m = json.load(open('artifacts/visual/phase-2/local-manifest.json'))
slug_map = {'cost-calculator': 'website-cost-calculator-south-africa'}
rows = []; states = []
for cap in m['captures']:
    if cap.get('stateOnly'):
        states.append({'slug': cap['slug'], 'file': cap['file'], 'route': cap['route']}); continue
    vp = cap['viewport']; slug = cap['slug']
    ref_slug = 'sign-up-package-minimum-billing-monthly' if (slug == 'sign-up' and vp == 'desktop') else (slug_map.get(slug, slug) if vp == 'desktop' else slug)
    if slug.startswith('experience-'):
        if vp == 'v1280':
            ref = None
        else:
            pct = '000' if slug == 'experience-top' else '100'
            ref = f"research/reference/{vp}/progress-{pct}.png"
    else:
        ref = f"research/reference/phase-2/{vp}/{ref_slug}.jpg"
    if ref is None:
        rows.append({'viewport': vp, 'slug': slug, 'local': cap['file'], 'reference': None, 'status': 'no-reference-baseline', 'note': 'Phase 1 1280x720 baseline differs from Phase 2 1280x800 viewport'}); continue
    if not os.path.exists(ref):
        rows.append({'viewport': vp, 'slug': slug, 'local': cap['file'], 'reference': ref, 'status': 'no-reference-baseline'}); continue
    a = np.asarray(Image.open(ref).convert('L')).astype(np.float64)
    b = np.asarray(Image.open(cap['file']).convert('L')).astype(np.float64)
    if a.shape != b.shape:
        rows.append({'viewport': vp, 'slug': slug, 'local': cap['file'], 'reference': ref, 'status': 'dimension-mismatch', 'ref_shape': list(a.shape), 'local_shape': list(b.shape)}); continue
    ss = ssim(a, b); d = np.abs(a - b)
    rows.append({'viewport': vp, 'slug': slug, 'local': cap['file'], 'reference': ref, 'status': 'compared', 'ssim': round(ss, 4), 'meanAbsDiff': round(float(d.mean()), 2), 'pixelDiffRatioGt30': round(float((d > 30).mean()), 4)})

comp = [r for r in rows if r['status'] == 'compared']
def agg(key, value):
    out = {}
    for k in sorted(set(r[key] for r in comp)):
        vals = [r['ssim'] for r in comp if r[key] == k]
        out[k] = {'n': len(vals), 'medianSsim': round(statistics.median(vals), 4), 'minSsim': round(min(vals), 4), 'maxSsim': round(max(vals), 4), 'meanSsim': round(statistics.mean(vals), 4)}
    return out
overall = {'nCompared': len(comp), 'nTotal': len(rows), 'medianSsim': round(statistics.median([r['ssim'] for r in comp]), 4) if comp else None, 'meanSsim': round(statistics.mean([r['ssim'] for r in comp]), 4) if comp else None, 'minSsim': round(min([r['ssim'] for r in comp]), 4) if comp else None, 'maxSsim': round(max([r['ssim'] for r in comp]), 4) if comp else None}
experience = [r for r in comp if r['slug'].startswith('experience-')]
exp_summary = {}
for slug in ['experience-top', 'experience-bottom']:
    vals = [r['ssim'] for r in experience if r['slug'] == slug]
    if vals: exp_summary[slug] = {'n': len(vals), 'medianSsim': round(statistics.median(vals), 4), 'minSsim': round(min(vals), 4), 'maxSsim': round(max(vals), 4)}
standard = [r for r in comp if not r['slug'].startswith('experience-')]
report = {
    'generatedAt': __import__('datetime').datetime.now(__import__('datetime').timezone.utc).isoformat(),
    'method': 'Grayscale SSIM (11px box window) + mean absolute grayscale difference + share of pixels differing by more than 30/255. Reference captures are private; local captures via Playwright Chrome headless at DPR 1. Standard routes use USD demo currency to align with reference USD-locale captures. Comparison is top-of-page viewport, not full-page.',
    'targetsNote': 'Phase 2 goal: >=0.95 where deterministic and comparable (stretch). No cherry-picking: all captured pairs below are included; dynamic 3D states and independently authored conventional pages are expected to be lower than static brand-preserved experience views.',
    'overall': overall,
    'experience': exp_summary,
    'standardPages': {'n': len(standard), 'medianSsim': round(statistics.median([r['ssim'] for r in standard]), 4) if standard else None, 'minSsim': round(min([r['ssim'] for r in standard]), 4) if standard else None},
    'byViewport': agg('viewport', 'ssim'),
    'byRoute': agg('slug', 'ssim'),
    'rows': rows,
    'localOnlyStates': states,
}
json.dump(report, open('artifacts/visual/phase-2/visual-report.json', 'w'), indent=2)
print(json.dumps({k: report[k] for k in ['overall', 'experience', 'standardPages']}, indent=2))
print('by viewport', json.dumps(report['byViewport'], indent=2))
