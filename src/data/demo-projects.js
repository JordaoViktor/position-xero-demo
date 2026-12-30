// Fictional demonstration dataset. Every business, metric and artwork motif below is
// invented for this recruitment demo and must never be presented as a real client,
// real result or real trademark. Phase 4 extends this module with the rest of the
// synthetic site content; 3D panels and conventional pages consume the same records.

export const DEMO_DISCLAIMER =
  'Simulated case studies: invented businesses and illustrative numbers, not real clients or results.';

export const demoProjects = [
  {
    id: 'atlas-detailing',
    name: 'Atlas Detailing',
    sector: 'Automotive',
    simulated: true,
    summary: 'An interactive quoting interface for a fictional detailing studio.',
    metric: { label: 'Illustrative quote uplift', value: '+24%' },
    artwork: { motif: 'vehicle', accent: '#56DFFF' },
    href: '/work#atlas-detailing',
  },
  {
    id: 'harbor-homes',
    name: 'Harbor Modular',
    sector: 'Modular housing',
    simulated: true,
    summary: 'A configurator sketch for a fictional prefab-housing maker.',
    metric: { label: 'Illustrative qualified enquiries', value: '18/month' },
    artwork: { motif: 'house', accent: '#FF8A45' },
    href: '/work#harbor-homes',
  },
  {
    id: 'orbit-commerce',
    name: 'Orbit Commerce',
    sector: 'Retail',
    simulated: true,
    summary: 'A product-tile storefront study for a fictional retail brand.',
    metric: { label: 'Illustrative conversion change', value: '+12%' },
    artwork: { motif: 'tiles', accent: '#56DFFF' },
    href: '/work#orbit-commerce',
  },
  {
    id: 'northline-works',
    name: 'Northline Works',
    sector: 'Industrial services',
    simulated: true,
    summary: 'An enquiry dashboard and quote path for a fictional fabrication shop.',
    metric: { label: 'Illustrative sample leads', value: '32/month' },
    artwork: { motif: 'machined', accent: '#D9E2EC' },
    href: '/work#northline-works',
  },
  {
    id: 'signal-automation',
    name: 'Signal Automation',
    sector: 'AI workflows',
    simulated: true,
    summary: 'A workflow diagram and inbox UI study for a fictional automation studio.',
    metric: { label: 'Illustrative time saved', value: '8 h/week' },
    artwork: { motif: 'workflow', accent: '#FF8A45' },
    href: '/work#signal-automation',
  },
];

export const DEMO_PROJECT_BY_ID = Object.fromEntries(
  demoProjects.map((project) => [project.id, project]),
);
