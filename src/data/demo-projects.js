// Fictional demonstration dataset. Every business, metric, domain and artwork motif
// below is invented for this recruitment demo and must never be presented as a real
// client, real result or real trademark. Conventional pages and the immersive gallery
// consume the same records; all links stay internal to this demo.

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
    domain: 'atlas-detailing.example',
    url: '/work#atlas-detailing',
    type: 'website',
    stack: 'Concept study (fictional)',
    featuredHome: true,
    demoVisual: {
      label: 'Detailing studio interface study',
      colors: ['#0B1118', '#56DFFF', '#D9E2EC'],
      motif: 'ATLAS',
    },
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
    domain: 'harbor-homes.example',
    url: '/work#harbor-homes',
    type: 'website',
    stack: 'Concept study (fictional)',
    featuredHome: true,
    demoVisual: {
      label: 'Housing configurator study',
      colors: ['#12100D', '#FF8A45', '#F5F7FA'],
      motif: 'HARBOR',
    },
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
    domain: 'orbit-commerce.example',
    url: '/work#orbit-commerce',
    type: 'website',
    stack: 'Concept study (fictional)',
    featuredHome: true,
    demoVisual: {
      label: 'Product-tile storefront study',
      colors: ['#081420', '#56DFFF', '#F5F7FA'],
      motif: 'ORBIT',
    },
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
    domain: 'northline-works.example',
    url: '/work#northline-works',
    type: 'website',
    stack: 'Concept study (fictional)',
    featuredHome: false,
    demoVisual: {
      label: 'Industrial fabrication study',
      colors: ['#0E1620', '#90A3BA', '#D9E2EC'],
      motif: 'NORTHLINE',
    },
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
    domain: 'signal-automation.example',
    url: '/work#signal-automation',
    type: 'website',
    stack: 'Concept study (fictional)',
    featuredHome: true,
    demoVisual: {
      label: 'AI workflow interface study',
      colors: ['#0B1118', '#FF8A45', '#56DFFF'],
      motif: 'SIGNAL',
    },
  },
];

export const DEMO_PROJECT_BY_ID = Object.fromEntries(
  demoProjects.map((project) => [project.id, project]),
);

export default demoProjects;
