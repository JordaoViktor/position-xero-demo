// Legacy anchor compatibility for old saved links. Maps retired demo project ids
// onto the current fictional demo records so /work#<old-id> style links keep working.

import demoProjects from './demo-projects.js';

export const LEGACY_PROJECT_ALIASES = Object.freeze({
  'the-vault-sa': 'atlas-detailing',
  'vital-socks': 'orbit-commerce',
  'otaku-tcg': 'orbit-commerce',
  'cognexa': 'signal-automation',
  'tiny-homes-sa': 'harbor-homes',
  'dynamic-auctioneers': 'harbor-homes',
  'austek-engineering': 'northline-works',
  'cajee-botes': 'northline-works',
  'peak-leads': 'signal-automation',
  'otaku-kulture': 'orbit-commerce',
  'dnd-luxury': 'northline-works',
});

export function resolveProjectId(id) {
  return LEGACY_PROJECT_ALIASES[id] || (id && demoProjects.some((p) => p.id === id) ? id : null);
}

export function legacyAliasesFor(projectId) {
  return Object.keys(LEGACY_PROJECT_ALIASES).filter((k) => LEGACY_PROJECT_ALIASES[k] === projectId);
}
