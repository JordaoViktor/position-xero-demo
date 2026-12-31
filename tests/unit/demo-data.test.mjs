import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import demoProjects, { DEMO_PROJECT_BY_ID } from '../../src/data/demo-projects.js';
import { LEGACY_PROJECT_ALIASES, resolveProjectId, legacyAliasesFor } from '../../src/data/demo-aliases.js';
import { PROJECTS, ARTICLES, GUIDES, ARTICLE_BY_PATH, GUIDE_BY_PATH } from '../../src/content.js';
import { SERVICE_PAGES, COGNEXA_PAGE, CAREERS, LEGAL_PAGES } from '../../src/content-pages.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

test('demoProjects describes exactly 5 fictional, simulated case studies', () => {
  assert.equal(demoProjects.length, 5);
  const ids = demoProjects.map((p) => p.id);
  assert.deepEqual([...ids].sort(), [
    'atlas-detailing', 'harbor-homes', 'northline-works', 'orbit-commerce', 'signal-automation',
  ]);
  assert.equal(new Set(ids).size, 5);
  for (const project of demoProjects) {
    assert.equal(project.simulated, true, project.id);
    assert.ok(typeof project.name === 'string' && project.name.trim(), project.id);
    assert.ok(typeof project.sector === 'string' && project.sector.trim(), project.id);
    assert.ok(typeof project.summary === 'string' && project.summary.trim(), project.id);
    assert.ok(project.metric && typeof project.metric.label === 'string' && project.metric.label.trim(), project.id);
    assert.ok(project.metric && typeof project.metric.value === 'string' && project.metric.value.trim(), project.id);
    assert.ok(typeof project.domain === 'string' && project.domain.endsWith('.example'), project.id);
    assert.equal(project.href, `/work#${project.id}`);
    assert.ok(Array.isArray(project.demoVisual?.colors) && project.demoVisual.colors.length === 3, project.id);
    assert.ok(project.demoVisual.colors.every((c) => typeof c === 'string' && c.trim()), project.id);
    assert.ok(typeof project.demoVisual.motif === 'string' && project.demoVisual.motif.trim(), project.id);
    assert.ok(typeof project.demoVisual.label === 'string' && project.demoVisual.label.trim(), project.id);
    assert.equal(typeof project.featuredHome, 'boolean', project.id);
  }
});

test('DEMO_PROJECT_BY_ID covers all demo projects', () => {
  assert.equal(Object.keys(DEMO_PROJECT_BY_ID).length, demoProjects.length);
  for (const project of demoProjects) {
    assert.equal(DEMO_PROJECT_BY_ID[project.id], project);
  }
});

test('legacy aliases resolve old ids to valid current project ids', () => {
  const validIds = new Set(demoProjects.map((p) => p.id));
  const aliasKeys = Object.keys(LEGACY_PROJECT_ALIASES);
  assert.ok(aliasKeys.length > 0);
  for (const [legacy, target] of Object.entries(LEGACY_PROJECT_ALIASES)) {
    assert.ok(target && validIds.has(target), `${legacy} -> ${target}`);
    assert.equal(resolveProjectId(legacy), target);
  }
  assert.equal(resolveProjectId('tiny-homes-sa'), 'harbor-homes');
  assert.equal(resolveProjectId('atlas-detailing'), 'atlas-detailing');
  assert.equal(resolveProjectId('nope'), null);

  const orbitAliases = legacyAliasesFor('orbit-commerce');
  for (const expected of ['vital-socks', 'otaku-tcg', 'otaku-kulture']) {
    assert.ok(orbitAliases.includes(expected), expected);
  }
  assert.deepEqual(legacyAliasesFor('atlas-detailing'), ['the-vault-sa']);
  assert.deepEqual(legacyAliasesFor('unknown-project'), []);
});

test('content manifest exposes 5 projects, 21 unique articles and resolvable lookups', () => {
  assert.equal(PROJECTS.length, 5);
  assert.equal(ARTICLES.length, 21);
  const paths = ARTICLES.map((a) => a.path);
  assert.equal(new Set(paths).size, 21);
  for (const article of ARTICLES) {
    assert.equal(ARTICLE_BY_PATH[article.path], article);
  }
  for (const guide of GUIDES) {
    assert.equal(GUIDE_BY_PATH[guide.path], guide);
  }
  assert.equal(Object.keys(ARTICLE_BY_PATH).length, ARTICLES.length);
  assert.equal(Object.keys(GUIDE_BY_PATH).length, GUIDES.length);
});

test('content-pages exposes expected service, careers and legal routes', () => {
  assert.equal(Object.keys(SERVICE_PAGES).length, 9);
  assert.match(COGNEXA_PAGE.title, /fictional/i);
  assert.equal(CAREERS.roles.length, 3);
  for (const role of CAREERS.roles) {
    assert.ok(role.path.startsWith('/careers/'), role.path);
  }
  assert.ok(LEGAL_PAGES['/terms']);
  assert.ok(LEGAL_PAGES['/privacy']);
  assert.ok(LEGAL_PAGES['/subscription-agreement']);
});

function walkFiles(dir, predicate) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full, predicate));
    else if (predicate(full)) out.push(full);
  }
  return out;
}

const FORBIDDEN_TOKENS = [
  'wa.me', '27662412155', '27664121555', '066 241 2155', 'hello@positionxero',
  'positionxero.com', 'thevaultppf', 'vitalsocks', 'otakutcg', 'otakukulture',
  'tinyhomesa', 'austekengineering', 'cajeebotes', 'peakleads', 'dndlux',
  'dynamicauctioneers', 'Ronnie', 'Keegan', 'Botes', 'Haumann',
  'experience-Dig7yGHz', 'experience-Bk8K5RnL', 'modulepreload-polyfill',
  'ui-Bhzuwrbn', 'ui-BhZgA_Se', 'GeneralSans', 'Satoshi', '/fonts/GeneralSans',
  'Google Sites', 'Squarespace', 'xneelo', 'Afrihost',
];

const ALLOWED_URL_FRAGMENTS = [
  'www.w3.org',
  'https://…',
  'https://.',
  'demo-plumbing.example',
  'demo-portfolio.example',
  'yourbusiness.example',
];

test('source safety scan finds no forbidden real-world tokens or external URLs', () => {
  const files = [
    ...walkFiles(path.join(root, 'src'), (f) => /\.(js|mjs|css)$/.test(f)),
    ...['home.html', 'index.html', 'experience.html']
      .map((name) => path.join(root, name))
      .filter((f) => fs.existsSync(f)),
  ];
  assert.ok(files.length > 0);

  const violations = [];
  const urlViolations = [];

  for (const file of files) {
    const rel = path.relative(root, file);
    const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
    lines.forEach((line, index) => {
      const lineNo = index + 1;
      for (const token of FORBIDDEN_TOKENS) {
        if (line.includes(token)) violations.push(`${rel}:${lineNo} forbidden token "${token}"`);
      }
      const urlMatches = line.match(/\bhttps?:\/\/[^\s'"`<>)]+/g) || [];
      for (const url of urlMatches) {
        if (ALLOWED_URL_FRAGMENTS.some((allowed) => url.includes(allowed))) continue;
        urlViolations.push(`${rel}:${lineNo} external URL "${url}"`);
      }
    });
  }

  assert.deepEqual(violations, [], `Forbidden tokens found:\n${violations.join('\n')}`);
  assert.deepEqual(urlViolations, [], `External URLs found:\n${urlViolations.join('\n')}`);
});
