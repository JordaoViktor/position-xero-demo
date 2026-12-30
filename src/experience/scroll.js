import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { clamp01 } from './timeline.js';

gsap.registerPlugin(ScrollTrigger);

/**
 * Create the single scroll authority for the experience, combining native scroll,
 * GSAP ScrollTrigger progress reporting and (when motion is allowed) Lenis smoothing.
 * @param {object} options
 * @param {Document | Element} [options.root=document]
 * @param {Element} options.track scroll track element (contains the chapters)
 * @param {boolean} [options.reducedMotion=false]
 * @param {boolean} [options.still=false]
 * @param {(progress: number) => void} [options.onProgress]
 */
export function createScroll({ root = document, track, reducedMotion = false, still = false, onProgress } = {}) {
  const doc = root && root.nodeType === 9 ? root : (root && root.ownerDocument) || document;
  const win = doc.defaultView || window;

  let trigger = null;
  let lenis = null;
  let destroyed = false;

  const emit = (value) => {
    if (typeof onProgress === 'function') onProgress(clamp01(value));
  };

  const maxScrollY = () => {
    const docEl = doc.documentElement;
    if (!docEl) return 0;
    return Math.max(0, docEl.scrollHeight - (win.innerHeight || 0));
  };

  if (track && typeof ScrollTrigger.create === 'function') {
    trigger = ScrollTrigger.create({
      trigger: track,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => emit(self.progress),
      onRefresh: (self) => emit(self.progress),
    });
  }

  const onTicker = (time) => {
    if (lenis) lenis.raf(time * 1000);
  };

  if (!reducedMotion && !still) {
    lenis = new Lenis({
      autoRaf: false,
      smoothWheel: true,
      syncTouch: false,
    });
    gsap.ticker.add(onTicker);
    gsap.ticker.lagSmoothing(0);
    lenis.on('scroll', ScrollTrigger.update);
  }

  const findChapterElement = (id) => {
    if (typeof id !== 'string' || !id) return null;
    const scopes = [track, doc].filter(Boolean);
    for (const scope of scopes) {
      if (typeof scope.querySelectorAll !== 'function') continue;
      const nodes = scope.querySelectorAll('[data-chapter]');
      for (const node of nodes) {
        if (node.getAttribute('data-chapter') === id) return node;
      }
    }
    return null;
  };

  return {
    get progress() {
      if (trigger) return clamp01(trigger.progress);
      const max = maxScrollY();
      return max > 0 ? clamp01((win.scrollY || 0) / max) : 0;
    },

    refresh() {
      if (destroyed) return;
      ScrollTrigger.refresh();
    },

    setProgress(value, { immediate = true } = {}) {
      if (destroyed) return;
      const v = clamp01(value);
      const y = v * maxScrollY();

      if (lenis) {
        lenis.scrollTo(y, { immediate, force: true });
      } else if (typeof win.scrollTo === 'function') {
        win.scrollTo(0, y);
      }

      emit(v);
      ScrollTrigger.update();
    },

    scrollToChapter(id) {
      if (destroyed) return false;
      const el = findChapterElement(id);
      if (!el) return false;

      if (lenis) {
        lenis.scrollTo(el, { duration: 1.1 });
      } else if (typeof el.scrollIntoView === 'function') {
        el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
      return true;
    },

    destroy() {
      if (destroyed) return;
      destroyed = true;

      if (lenis) {
        gsap.ticker.remove(onTicker);
        try {
          lenis.off('scroll', ScrollTrigger.update);
        } catch {
          // Lenis may already be torn down internally.
        }
        lenis.destroy();
        lenis = null;
      }

      if (trigger) {
        trigger.kill();
        trigger = null;
      }
    },
  };
}
