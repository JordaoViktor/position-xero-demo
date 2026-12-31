// Light editorial section that follows the dark scroll chapters.
// Progressive enhancement only: without JS the section is still readable
// (see .exp-light CSS fallbacks for still/reduced-motion modes).

export function mountLightSection(root = document) {
  const section = root.getElementById ? root.getElementById('more') : root.querySelector('#more');
  if (!section) return { destroy() {} };

  const revealEls = [...section.querySelectorAll('[data-light-reveal]')];
  const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const showAll = () => revealEls.forEach((el) => el.classList.add('is-in'));

  let observer = null;
  if (reduceQuery.matches || typeof IntersectionObserver === 'undefined') {
    showAll();
  } else {
    observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach((el) => observer.observe(el));
  }

  // Let the fixed header adapt to the light surface once the section reaches the top area.
  let headerObserver = null;
  if (typeof IntersectionObserver !== 'undefined') {
    headerObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        document.documentElement.dataset.experienceLight = entry.isIntersecting ? 'true' : 'false';
      }
    }, { rootMargin: '0px 0px -82% 0px', threshold: 0 });
    headerObserver.observe(section);
  }

  // Soft spotlight that follows the pointer over the light surface.
  const setSpot = (event) => {
    const rect = section.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 100;
    const y = ((event.clientY - rect.top) / Math.max(1, rect.height)) * 100;
    section.style.setProperty('--lx', `${x.toFixed(1)}%`);
    section.style.setProperty('--ly', `${y.toFixed(1)}%`);
    section.dataset.pointer = 'true';
  };
  const clearSpot = () => {
    section.style.removeProperty('--lx');
    section.style.removeProperty('--ly');
    section.dataset.pointer = 'false';
  };
  if (!reduceQuery.matches) section.addEventListener('pointermove', setSpot, { passive: true });
  section.addEventListener('pointerleave', clearSpot, { passive: true });

  return {
    destroy() {
      if (observer) observer.disconnect();
      if (headerObserver) headerObserver.disconnect();
      delete document.documentElement.dataset.experienceLight;
      section.removeEventListener('pointermove', setSpot);
      section.removeEventListener('pointerleave', clearSpot);
    },
  };
}
