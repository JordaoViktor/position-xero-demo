#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(scriptDir, '..');

const BLACKLIST_NAME_RE = /experience-Dig7yGHz|experience-Bk8K5RnL|ui-Bhzuwrbn|ui-BhZgA_Se|modulepreload-polyfill/;

const FORBIDDEN_TRACKED_PREFIXES = [
  'public/assets/',
  'public/img/',
  'public/js/',
  'public/css/',
  'public/fonts/',
  'research/intercepted/',
  'research/measurements/',
  'research/scripts/',
];

const FORBIDDEN_SOURCE_STRINGS = [
  '/assets/experience-',
  'experience-Dig7yGHz',
  'experience-Bk8K5RnL',
  'modulepreload-polyfill',
  'ui-Bhzuwrbn',
  'ui-BhZgA_Se',
  '/js/currency.js',
  '/css/currency.css',
  '/fonts/GeneralSans',
  '/fonts/Satoshi',
  'GeneralSans',
  'Satoshi',
  'wa.me/2766',
  '27662412155',
  '27664121555',
  '066 241 2155',
  'hello@positionxero',
  'positionxero.com',
  'tinyhomesa.com',
  'vitalsocks.co.za',
  'thevaultppf',
  'otakutcg',
  'otakukulture',
  'austekengineering',
  'cajeebotes',
  'peakleads',
  'dndlux',
  'dynamicauctioneers',
  'Google Sites',
  'Squarespace',
  'xneelo',
  'Afrihost',
];

const REQUIRED_DEPENDENCIES = [
  'three',
  'gsap',
  'lenis',
  '@fontsource-variable/inter',
  '@fontsource/ibm-plex-mono',
];

const REQUIRED_LICENSES = [
  'docs/licenses/Inter-OFL.txt',
  'docs/licenses/IBM-Plex-Mono-OFL.txt',
];

function rel(file) {
  return path.relative(root, file).split(path.sep).join('/');
}

function walkFiles(dir, predicate = () => true) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full, predicate));
    else if (predicate(full)) out.push(full);
  }
  return out;
}

function checkA() {
  let tracked;
  try {
    tracked = execFileSync('git', ['ls-files'], { cwd: root, encoding: 'utf8' })
      .split(/\r?\n/)
      .filter(Boolean);
  } catch (error) {
    return { id: 'A', name: 'Tracked tree free of captured artifacts', ok: false, detail: `git ls-files failed: ${error.message}` };
  }
  const offending = tracked.filter((file) => {
    if (FORBIDDEN_TRACKED_PREFIXES.some((prefix) => file.startsWith(prefix))) return true;
    const base = path.posix.basename(file);
    return BLACKLIST_NAME_RE.test(base);
  });
  return {
    id: 'A',
    name: 'Tracked tree free of captured artifacts',
    ok: offending.length === 0,
    detail: offending.length === 0
      ? `Scanned ${tracked.length} tracked files; none under forbidden capture paths or matching captured bundle names.`
      : `Offending tracked paths: ${offending.join(', ')}`,
  };
}

function checkB() {
  const files = [
    ...walkFiles(path.join(root, 'src'), (f) => /\.(js|mjs|css)$/.test(f)),
    ...['vite.config.js', 'vercel.json', 'home.html', 'index.html', 'experience.html']
      .map((name) => path.join(root, name)),
    ...walkFiles(path.join(root, 'public'), (f) => /demo-guards\.(js|css)$/.test(f)),
  ].filter((f) => fs.existsSync(f));

  const violations = [];
  for (const file of files) {
    const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
    lines.forEach((line, index) => {
      for (const token of FORBIDDEN_SOURCE_STRINGS) {
        if (line.includes(token)) violations.push(`${rel(file)}:${index + 1} contains "${token}"`);
      }
    });
  }
  return {
    id: 'B',
    name: 'Source references contain no captured or real-world tokens',
    ok: violations.length === 0,
    detail: violations.length === 0
      ? `Scanned ${files.length} source/config files; no forbidden strings found.`
      : `Forbidden strings: ${violations.join('; ')}`,
  };
}

function checkC() {
  const distDir = path.join(root, 'dist');
  if (!fs.existsSync(distDir)) {
    return { id: 'C', name: 'Build output free of captured bundles', ok: false, detail: 'dist missing — run npm run build' };
  }
  const files = walkFiles(distDir);
  const offendingFiles = files
    .map(rel)
    .filter((file) => BLACKLIST_NAME_RE.test(path.posix.basename(file)));

  const entryChecks = [];
  for (const name of ['index.html', 'experience.html']) {
    const file = path.join(distDir, name);
    if (!fs.existsSync(file)) {
      entryChecks.push(`dist/${name} missing`);
      continue;
    }
    const html = fs.readFileSync(file, 'utf8');
    if (!/<script[^>]*type="module"[^>]*src="\/assets\/[^"]+"/.test(html)
      && !/<script[^>]*src="\/assets\/[^"]+"[^>]*type="module"/.test(html)) {
      entryChecks.push(`dist/${name} has no /assets/ module script entry`);
    }
    for (const token of ['experience-Dig7yGHz', 'experience-Bk8K5RnL', 'ui-Bhzuwrbn', 'ui-BhZgA_Se', 'modulepreload-polyfill']) {
      if (html.includes(token)) entryChecks.push(`dist/${name} references ${token}`);
    }
  }

  const problems = [];
  if (offendingFiles.length) problems.push(`offending files: ${offendingFiles.join(', ')}`);
  problems.push(...entryChecks);

  return {
    id: 'C',
    name: 'Build output free of captured bundles',
    ok: problems.length === 0,
    detail: problems.length === 0
      ? `Scanned ${files.length} dist files; no captured bundle names and both HTML entries reference /assets/ modules.`
      : problems.join('; '),
  };
}

function checkD() {
  const problems = [];
  for (const license of REQUIRED_LICENSES) {
    const file = path.join(root, license);
    if (!fs.existsSync(file)) problems.push(`${license} missing`);
    else if (fs.statSync(file).size === 0) problems.push(`${license} is empty`);
    else if (!fs.readFileSync(file, 'utf8').trim()) problems.push(`${license} has no content`);
  }
  try {
    const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
    const deps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
    for (const dep of REQUIRED_DEPENDENCIES) {
      if (!deps[dep]) problems.push(`package.json missing dependency ${dep}`);
    }
  } catch (error) {
    problems.push(`package.json unreadable: ${error.message}`);
  }
  return {
    id: 'D',
    name: 'Font licenses and required dependencies present',
    ok: problems.length === 0,
    detail: problems.length === 0
      ? 'Both OFL license files are non-empty and all required packages are declared.'
      : problems.join('; '),
  };
}

const checks = [checkA(), checkB(), checkC(), checkD()];
const ok = checks.every((check) => check.ok);
const report = {
  generatedAt: new Date().toISOString(),
  ok,
  checks,
};

const reportPath = path.join(root, 'docs', 'phase-3-provenance-check.json');
fs.mkdirSync(path.dirname(reportPath), { recursive: true });
fs.writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`);

console.log(`Provenance audit: ${ok ? 'PASS' : 'FAIL'}`);
for (const check of checks) {
  console.log(`  [${check.ok ? 'OK' : 'FAIL'}] ${check.id} — ${check.name}: ${check.detail}`);
}
console.log(`Report written to ${rel(reportPath)}`);
process.exit(ok ? 0 : 1);
