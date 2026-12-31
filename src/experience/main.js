import '@fontsource-variable/inter';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import '@fontsource/ibm-plex-mono/600.css';

import { gsap } from 'gsap';
import { CHAPTERS, chapterStateAt } from './timeline.js';
import { createScroll } from './scroll.js';
import { createStage } from './renderer.js';
import { mountCalculator } from './ui/calculator.js';
import { mountLightSection } from './ui/light-section.js';
import { getCurrency } from '../lib/prefs.js';

const HTML = document.documentElement;
const BODY = document.body;
const params = new URLSearchParams(window.location.search);
const still = params.get('still') === '1';
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const requestedProgress = Number.parseFloat(params.get('progress') ?? '');

const shell = document.getElementById('experience-shell');
const canvas = document.getElementById('gl-canvas');
const track = document.getElementById('chapters');
const fallbackEl = document.getElementById('experience-fallback');
const navLinks = [...document.querySelectorAll('[data-chapter-link]')];
const sections = [...document.querySelectorAll('.exp-chapter[data-chapter]')];

let stage = null;
let scroll = null;
let calculator = null;
let lightSection = null;
let state = chapterStateAt(0);
let mode = still ? 'still' : (reducedMotionQuery.matches ? 'static' : 'motion');
let destroyed = false;

function webglAvailable() {
  try {
    const probe = document.createElement('canvas');
    return Boolean(window.WebGLRenderingContext && (probe.getContext('webgl2') || probe.getContext('webgl')));
  } catch {
    return false;
  }
}

function setModeAttribute() {
  HTML.dataset.experienceMode = mode;
  HTML.dataset.experienceStill = still ? 'true' : 'false';
}

function applyProgress(progress) {
  state = chapterStateAt(progress);

  if (shell) shell.dataset.progress = state.progress.toFixed(4);
  HTML.dataset.chapter = state.chapter.id;
  HTML.style.setProperty('--exp-progress', state.progress.toFixed(4));

  for (const section of sections) {
    section.dataset.active = section.dataset.chapter === state.chapter.id ? 'true' : 'false';
  }
  for (const link of navLinks) {
    if (link.dataset.chapterLink === state.chapter.id) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }

  if (stage) {
    stage.setProgress(state);
    if (mode === 'still') stage.render();
  }
}

function activateFallback(reason) {
  HTML.dataset.experienceWebgl = 'fallback';
  HTML.dataset.experienceFallback = reason;
  if (fallbackEl) fallbackEl.hidden = false;
  if (stage) {
    const previous = stage;
    stage = null;
    try { previous.dispose(); } catch { /* the context may already be lost */ }
  }
}

function initStage() {
  if (!canvas) {
    activateFallback('no-canvas');
    return;
  }
  if (!webglAvailable()) {
    activateFallback('no-webgl');
    return;
  }
  try {
    stage = createStage({ canvas, reducedMotion: mode !== 'motion', still: mode === 'still' });
    HTML.dataset.experienceWebgl = 'on';
  } catch (error) {
    console.warn('[experience] WebGL stage could not start; using static mode.', error);
    activateFallback('init-error');
  }
}

function onTick(time, deltaMs) {
  if (!stage) return;
  // gsap.ticker delta is in milliseconds; the stage expects seconds.
  stage.tick(time, deltaMs / 1000);
}

function recreateScroll() {
  const current = state.progress;
  if (scroll) scroll.destroy();
  scroll = createScroll({
    track,
    reducedMotion: mode !== 'motion',
    still: mode === 'still',
    onProgress: applyProgress,
  });
  scroll.setProgress(current, { immediate: true });
}

function onAnchorClick(event) {
  const anchor = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
  if (!anchor || !shell || !shell.contains(anchor)) return;
  const id = anchor.getAttribute('href').slice(1);
  if (!CHAPTERS.some((chapter) => chapter.id === id)) return;
  event.preventDefault();
  if (scroll) scroll.scrollToChapter(id);
  else document.getElementById(id)?.scrollIntoView();
  history.replaceState(null, '', `#${id}`);
}

function onReducedMotionChange(event) {
  if (still) return;
  const nextMode = event.matches ? 'static' : 'motion';
  if (nextMode === mode) return;
  mode = nextMode;
  setModeAttribute();
  if (stage) stage.setStill(mode === 'static');
  recreateScroll();
}

function onResize() {
  if (stage) stage.resize();
  if (scroll) scroll.refresh();
}

function onContextLost(event) {
  event.preventDefault();
  activateFallback('context-lost');
}

function destroy() {
  if (destroyed) return;
  destroyed = true;
  gsap.ticker.remove(onTick);
  if (scroll) { scroll.destroy(); scroll = null; }
  if (stage) { stage.dispose(); stage = null; }
  if (calculator) { calculator.destroy(); calculator = null; }
  if (lightSection) { lightSection.destroy(); lightSection = null; }
  window.removeEventListener('resize', onResize);
  document.removeEventListener('click', onAnchorClick);
  reducedMotionQuery.removeEventListener('change', onReducedMotionChange);
}

function init() {
  setModeAttribute();
  BODY.dataset.experienceReady = 'false';

  initStage();

  const calculatorHost = document.getElementById('exp-calculator');
  if (calculatorHost) {
    try {
      calculator = mountCalculator(calculatorHost, { currency: getCurrency() });
    } catch (error) {
      console.warn('[experience] Calculator could not mount.', error);
    }
  }

  lightSection = mountLightSection(document);

  scroll = createScroll({
    track,
    reducedMotion: mode !== 'motion',
    still: mode === 'still',
    onProgress: applyProgress,
  });

  if (canvas) canvas.addEventListener('webglcontextlost', onContextLost);
  gsap.ticker.add(onTick);
  document.addEventListener('click', onAnchorClick);
  reducedMotionQuery.addEventListener('change', onReducedMotionChange);
  window.addEventListener('resize', onResize);
  window.addEventListener('pagehide', destroy, { once: true });

  window.__PX_DEMO__ = {
    setProgress(value) {
      if (scroll) scroll.setProgress(value, { immediate: true });
      else applyProgress(value);
    },
    getState() {
      return {
        ready: HTML.dataset.experienceReady === 'true',
        progress: state.progress,
        chapter: state.chapter.id,
        index: state.index,
        local: state.local,
        webgl: HTML.dataset.experienceWebgl || 'unknown',
        fallback: HTML.dataset.experienceFallback || null,
        mode,
        still,
        chapters: CHAPTERS.map((chapter) => chapter.id),
        stage: stage ? stage.getInfo() : null,
      };
    },
  };

  const settle = () => {
    if (destroyed) return;
    if (scroll) scroll.refresh();
    const hasRequested = Number.isFinite(requestedProgress);
    if (hasRequested && scroll) scroll.setProgress(requestedProgress, { immediate: true });
    else applyProgress(state.progress);
    HTML.dataset.experienceReady = 'true';
    BODY.dataset.experienceReady = 'true';
  };

  if (document.fonts && document.fonts.ready) document.fonts.ready.then(settle).catch(settle);
  else settle();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
else init();
