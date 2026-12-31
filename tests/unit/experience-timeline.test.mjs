import test from 'node:test';
import assert from 'node:assert/strict';
import { CHAPTERS, clamp01, chapterStateAt, chapterById } from '../../src/experience/timeline.js';

test('CHAPTERS has 7 ordered, contiguous, uniquely identified chapters', () => {
  assert.equal(CHAPTERS.length, 7);
  assert.equal(CHAPTERS[0].start, 0);
  assert.equal(CHAPTERS[CHAPTERS.length - 1].end, 1);
  for (let i = 0; i < CHAPTERS.length; i += 1) {
    const chapter = CHAPTERS[i];
    assert.ok(chapter.start < chapter.end, chapter.id);
    if (i > 0) assert.equal(chapter.start, CHAPTERS[i - 1].end, chapter.id);
    assert.ok(chapter.label && typeof chapter.label === 'string');
  }
  assert.equal(new Set(CHAPTERS.map((c) => c.id)).size, CHAPTERS.length);
  assert.deepEqual(CHAPTERS.map((c) => c.id), [
    'intro', 'proof', 'discovery', 'calculator', 'method', 'services', 'outro',
  ]);
});

test('chapterStateAt resolves chapter boundaries to the expected local progress', () => {
  const at = (p) => chapterStateAt(p);

  const zero = at(0);
  assert.equal(zero.chapter.id, 'intro');
  assert.equal(zero.index, 0);
  assert.equal(zero.local, 0);
  assert.equal(zero.progress, 0);

  const nearEndIntro = at(0.1499);
  assert.equal(nearEndIntro.chapter.id, 'intro');
  assert.ok(nearEndIntro.local > 0.99 && nearEndIntro.local < 1);

  const proof = at(0.15);
  assert.equal(proof.chapter.id, 'proof');
  assert.equal(proof.index, 1);
  assert.equal(proof.local, 0);

  const discovery = at(0.34);
  assert.equal(discovery.chapter.id, 'discovery');
  assert.equal(discovery.local, 0);

  const calculator = at(0.44);
  assert.equal(calculator.chapter.id, 'calculator');
  assert.equal(calculator.local, 0);

  const method = at(0.58);
  assert.equal(method.chapter.id, 'method');
  assert.equal(method.local, 0);

  const services = at(0.73);
  assert.equal(services.chapter.id, 'services');
  assert.equal(services.local, 0);

  const outro = at(0.91);
  assert.equal(outro.chapter.id, 'outro');
  assert.equal(outro.local, 0);
});

test('chapterStateAt clamps out-of-range and missing progress', () => {
  const one = chapterStateAt(1);
  assert.equal(one.chapter.id, 'outro');
  assert.equal(one.index, CHAPTERS.length - 1);
  assert.equal(one.local, 1);
  assert.equal(one.progress, 1);

  const below = chapterStateAt(-0.5);
  assert.equal(below.chapter.id, 'intro');
  assert.equal(below.local, 0);
  assert.equal(below.progress, 0);

  const above = chapterStateAt(2);
  assert.equal(above.chapter.id, 'outro');
  assert.equal(above.local, 1);
  assert.equal(above.progress, 1);

  for (const missing of [NaN, undefined, null, '']) {
    const state = chapterStateAt(missing);
    assert.equal(state.chapter.id, 'intro');
    assert.equal(state.local, 0);
    assert.equal(state.progress, 0);
  }
});

test('local progress stays within [0, 1] across the whole range', () => {
  for (let p = -0.2; p <= 1.2; p += 0.01) {
    const state = chapterStateAt(p);
    assert.ok(state.local >= 0 && state.local <= 1, `local out of range at ${p}`);
    assert.ok(state.progress >= 0 && state.progress <= 1, `progress out of range at ${p}`);
    assert.ok(state.index >= 0 && state.index < CHAPTERS.length);
    assert.equal(state.chapter, CHAPTERS[state.index]);
  }
});

test('clamp01 handles numeric, string and invalid input', () => {
  assert.equal(clamp01(0), 0);
  assert.equal(clamp01(1), 1);
  assert.equal(clamp01(0.5), 0.5);
  assert.equal(clamp01(-2), 0);
  assert.equal(clamp01(4), 1);
  assert.equal(clamp01('0.25'), 0.25);
  assert.equal(clamp01(NaN), 0);
  assert.equal(clamp01(undefined), 0);
  assert.equal(clamp01(null), 0);
  assert.equal(clamp01(''), 0);
  assert.equal(clamp01('not-a-number'), 0);
});

test('chapterById finds known chapters and returns undefined for unknown input', () => {
  assert.equal(chapterById('calculator'), CHAPTERS[3]);
  assert.equal(chapterById('outro'), CHAPTERS[6]);
  assert.equal(chapterById('nope'), undefined);
  assert.equal(chapterById(undefined), undefined);
  assert.equal(chapterById(123), undefined);
});
