// Authored demo content. Public facts (names, prices, topics, service descriptions)
// are dated reference snapshots; all prose is original to this demo and is not copied
// from the reference site. Synthetic demo details are labelled in the UI.

export const SNAPSHOT = '29 Dec 2026';

export const PROJECTS = [
  {
    id: 'the-vault-sa', name: 'The Vault SA', domain: 'thevaultppf.co.za', url: 'https://thevaultppf.co.za',
    summary: 'A vehicle detailing and paint-protection film studio with a colour selector that helps drivers picture a finish before booking.',
    stack: 'HTML, CSS, JavaScript', type: 'website', featuredHome: true,
    demoVisual: { label: 'Detailing studio interface study', colors: ['#070707', '#a5121d', '#f4f4f4'], motif: 'Vault' },
  },
  {
    id: 'vital-socks', name: 'Vital Socks', domain: 'vitalsocks.co.za', url: 'https://vitalsocks.co.za',
    summary: 'A compression-sock shop with a fit finder for nurses, runners and anyone on their feet for long shifts.',
    stack: 'Custom Shopify theme', type: 'website', featuredHome: true,
    demoVisual: { label: 'Shop and fit-finder study', colors: ['#1464f4', '#3f2ed8', '#eaf1ff'], motif: 'VITAL' },
  },
  {
    id: 'otaku-tcg', name: 'Otaku TCG', domain: 'otakutcg.co.za', url: 'https://otakutcg.co.za',
    summary: 'A trading-card storefront built to make new releases, singles and pre-orders easy to browse.',
    stack: 'Shopify, Dawn', type: 'website', featuredHome: false,
    demoVisual: { label: 'Trading-card catalogue study', colors: ['#20113b', '#b44cff', '#ffd166'], motif: 'TCG' },
  },
  {
    id: 'cognexa', name: 'Cognexa', domain: 'cognexa.co.za', url: 'https://www.cognexa.co.za',
    summary: 'The related AI company: receptionists, workflow automation and custom AI builds for growing teams.',
    stack: 'HTML, CSS, JavaScript; AI automation', type: 'website', featuredHome: true,
    demoVisual: { label: 'AI operations interface study', colors: ['#051426', '#2ee6ff', '#0e5c77'], motif: 'X' },
  },
  {
    id: 'tiny-homes-sa', name: 'Tiny Homes SA', domain: 'tinyhomesa.com', url: 'https://tinyhomesa.com',
    summary: 'A prefab-housing configurator that lets buyers price, specify and enquire without visiting a showroom first.',
    stack: 'Next.js', type: 'website', featuredHome: true,
    demoVisual: { label: 'Housing configurator study', colors: ['#2a1a10', '#ff9a4d', '#f4e6d4'], motif: 'TINY' },
  },
  {
    id: 'dynamic-auctioneers', name: 'Dynamic Auctioneers', domain: 'dynamicauctioneers.co.za', url: 'https://dynamicauctioneers.co.za',
    summary: 'An auction and property-services brand presented with clear listings, upcoming sales and contact routes.',
    stack: 'Vite, GSAP', type: 'website', featuredHome: false,
    demoVisual: { label: 'Auction listing study', colors: ['#1b1b1b', '#d4af37', '#f5f1e6'], motif: 'BID' },
  },
  {
    id: 'austek-engineering', name: 'Austek Engineering', domain: 'austekengineering.co.za', url: 'https://austekengineering.co.za',
    summary: 'Industrial fabrication and engineering services with a practical quote-request path for site and factory teams.',
    stack: 'HTML, CSS, JavaScript', type: 'website', featuredHome: false,
    demoVisual: { label: 'Industrial fabrication study', colors: ['#101820', '#5c7cfa', '#cfd8e3'], motif: 'AUSTEK' },
  },
  {
    id: 'cajee-botes', name: 'Cajee Botes', domain: 'cajeebotes.com', url: 'https://cajeebotes.com',
    summary: 'Orthotics, prosthetics and compression care with assessment bookings handled through a focused mobile journey.',
    stack: 'React static pages', type: 'website', featuredHome: false,
    demoVisual: { label: 'Clinical booking study', colors: ['#101a35', '#7f8cff', '#e8eeff'], motif: 'CB' },
  },
  {
    id: 'peak-leads', name: 'Peak Leads', domain: 'peakleads.agency', url: 'https://peakleads.agency',
    summary: 'Trade-lead generation for service businesses, explained through a 3D site, service pages and a call-booking flow.',
    stack: 'Vite, three.js', type: 'website', featuredHome: false,
    demoVisual: { label: 'Lead-generation study', colors: ['#040b18', '#1d4ed8', '#9ad8ff'], motif: 'PEAK' },
  },
  {
    id: 'otaku-kulture', name: 'Otaku Kulture', domain: 'otakukulture.co.za', url: 'https://otakukulture.co.za',
    summary: 'Anime and car-culture merchandise for a community that discovers new drops through social feeds.',
    stack: 'Shopify', type: 'website', featuredHome: false,
    demoVisual: { label: 'Merch drop study', colors: ['#ff2e88', '#5a189a', '#ffe5f2'], motif: 'OTAKU' },
  },
  {
    id: 'position-xero', name: 'Position Xero', domain: 'local /experience', url: '/experience',
    summary: 'This immersive showcase: a scroll-driven 3D narrative built with three.js, GSAP and Vite.',
    stack: 'three.js, GSAP, Vite', type: 'internal', featuredHome: false,
    demoVisual: { label: 'Immersive showcase', colors: ['#05070a', '#2ee6ff', '#ff6a1f'], motif: 'XERO' },
  },
  {
    id: 'dnd-luxury', name: 'D&D Luxury', domain: 'dndlux.com', url: 'https://dndlux.com',
    summary: 'An SEO engagement for an existing luxury brand — listed for transparency, not as a website we built.',
    stack: 'SEO engagement', type: 'seo', featuredHome: false,
    demoVisual: { label: 'Search visibility engagement', colors: ['#17110c', '#d6b46c', '#fbf4e7'], motif: 'D&D' },
  },
];

export const PROJECT_BY_ID = Object.fromEntries(PROJECTS.map((p) => [p.id, p]));

export const HOME_FAQS = [
  { q: 'Is there a contract?', a: 'The monthly website packages are month-to-month. You can cancel before the next billing date with reasonable written notice. This demo explains the public snapshot; it is not a binding agreement.' },
  { q: 'Do I own my website?', a: 'Yes. Your domain, content and the website files are handed over to you. The monthly fee covers hosting, maintenance and the included work.' },
  { q: 'What do I need to send you?', a: 'Your logo and photos if you have them, the services or products you want to promote, your contact details and any copy or examples you already use. A short brief is enough to start.' },
  { q: 'How long does it take?', a: 'The reference promise is seven days from receiving the details we need. This is a reference snapshot, not a guarantee for every project.' },
  { q: 'Can you move my existing site?', a: 'A move depends on where your domain, hosting and email live. The onboarding questionnaire asks for those details so the work can be planned properly.' },
  { q: 'Are online shops or bookings included?', a: 'No. The four monthly packages cover up to five brochure-style pages. Shops, booking systems and larger builds are quoted separately.' },
];

export const PACKAGE_PROMISES = [
  { title: 'Live in 7 days', text: 'The public promise is a site live within seven days of receiving the content and access needed. This demo records that snapshot without making a new guarantee.' },
  { title: 'No lock-in', text: 'Monthly plans stay flexible. Cancel before the next billing date if the service is not right for you.' },
  { title: 'Yours to keep', text: 'Your domain and website files remain yours. We hand them over when you leave.' },
  { title: 'Human support', text: 'Questions go to the people doing the work, through WhatsApp or email — no ticket maze.' },
];

export const SMALL_CHANGES = [
  { title: 'What counts as a small change', text: 'Text edits, swapping a photo, updating opening hours, adding a service to an existing page or publishing a short notice within your monthly allowance.' },
  { title: 'Bigger jobs, quoted separately', text: 'New pages, redesigns, online shops, booking systems, integrations, campaigns and migration work are scoped and quoted before work starts.' },
  { title: 'Fair use', text: 'Monthly change time is for normal updates, not a bank of hours to spend on a second website. Unused time does not roll over.' },
];

const A = (path, category, title, summary, minutes, sections, related = []) => ({
  path, category, title, summary, minutes,
  sections: sections.map(([heading, text]) => ({ heading, text })), related,
});

export const GUIDES = [
  A('/south-africa-small-business-website-statistics', 'Data', 'South African small business website statistics',
    'A dated snapshot of the public data points used to frame website and search conversations for local businesses.', 6,
    [
      ['What the snapshot tracks', 'Digital participation, search behaviour and the share of local buyers who check a business online before making contact. Figures stay in a clearly dated reference box rather than being presented as fresh market research.'],
      ['How to read statistics without hype', 'A national percentage is not a promise for your town or trade. Use the numbers to ask better questions about how customers currently find you, then compare them with your own enquiries.'],
      ['What to do next', 'If your website is hard to read on a phone, has no clear next step, or hides your services behind vague copy, fix those basics before chasing a new trend.'],
    ], ['/blog/local-seo-for-service-businesses', '/web-design-prices-south-africa']),
  A('/web-design-prices-south-africa', 'Guide', 'What a website costs in South Africa: once-off quotes vs monthly packages',
    'Understand the first-year and ongoing costs of a coded website, without confusing a low sticker price with the total bill.', 7,
    [
      ['Once-off builds vs monthly care', 'A traditional project quotes design and development up front, then usually adds hosting, maintenance and change requests later. A monthly package spreads the build, hosting and upkeep across one predictable fee.'],
      ['What pushes a quote up', 'Extra templates, bespoke integrations, e-commerce, booking engines, copywriting, photography, multiple languages and rushed timelines all add cost. Ask which of those are inside each quote.'],
      ['A fair comparison', 'Compare the first year and years two and three. Check who owns the domain and site files, how many changes are included, what hosting covers and how quickly small edits happen.'],
    ], ['/website-cost-calculator-south-africa', '/packages']),
  A('/free-website-vs-website-builder', 'Guide', 'Free website builder or a coded site: what does free really cost?',
    'A clear look at the trade-offs between DIY website builders, once-off developers and an ongoing monthly package.', 8,
    [
      ['Where DIY builders make sense', 'A builder can be a sensible start if your budget is tiny, your needs are simple and you enjoy doing the work yourself. Watch for plan limits, templates that look like everyone else’s and the time spent learning the tool.'],
      ['What a coded site changes', 'A custom coded site gives you a leaner page, a design shaped around your offer, and fewer plugin surprises. You still need to collect the words, photos and business details the build depends on.'],
      ['Match the tool to the job', 'Choose by the outcome you need: enquiries, bookings, sales or a clear online home. Do not pay for a shop if a five-page service site solves the problem.'],
    ], ['/website-cost-calculator-south-africa', '/packages']),
];

export const ARTICLES = [
  // Websites
  A('/blog/pay-monthly-website-south-africa', 'Websites', 'Pay Monthly Websites in South Africa: What to Check',
    'What a monthly website fee should cover, from hosting and maintenance to changes and ownership.', 5,
    [
      ['What the monthly fee pays for', 'A healthy monthly plan bundles the build, hosting, maintenance and an agreed amount of change time. Ask what happens to the price after a promotional period and whether VAT is included.'],
      ['Questions before you sign', 'Find out who owns the domain and site files, how much notice is needed to cancel, what counts as a small change and how quickly urgent edits are handled.'],
      ['A simple test', 'If you stopped paying, would you still control the domain and content? A fair agreement lets you leave and keep the work you paid for.'],
    ], ['/packages', '/blog/move-website-domain-email']),
  A('/blog/move-website-domain-email', 'Websites', 'Changing Web Designer? How to Move Your Site',
    'Where your domain, hosting and email live, and how to move them without losing enquiries.', 5,
    [
      ['Find the three addresses', 'Your domain registrar, website host and email provider may be different companies. List each one and who has the login before changing anything.'],
      ['Copy before you cut over', 'Set up the new host, import content and test forms before pointing the domain. Keep the old site reachable until the new one is verified.'],
      ['Email is separate', 'Moving a website does not automatically move mailboxes. Record the mail provider and DNS records first so a launch does not silence your inbox.'],
    ], ['/get-started', '/contact']),
  A('/blog/website-or-facebook-page', 'Websites', 'Need a Website If You Have a Facebook Page?',
    'A Facebook page suits people who already know you; a website also helps buyers who find you through search.', 4,
    [
      ['What a social page does well', 'Facebook and Instagram are useful for updates, community and reviews. They are less reliable as a permanent catalogue of services or a page you fully control.'],
      ['What a website adds', 'A website owns the layout, gives search engines a clear source of truth and lets a visitor read exactly what you do without logins or feed clutter.'],
      ['Use both', 'Link the website from social and social from the site. Send campaign traffic to a focused page so you can see which channel creates enquiries.'],
    ], ['/web-design-south-africa', '/packages']),
  A('/blog/co-za-or-com', 'Websites', '.co.za or .com: Which Domain Should You Use?',
    'What each ending signals to a South African buyer, and how to protect the name you choose.', 4,
    [
      ['Local trust vs global reach', 'A .co.za ending gives local customers an immediate cue that you are South African. A .com is familiar internationally and is often the right choice for exporters.'],
      ['Check before you print', 'Search for the name, the closer variants, social handles and obvious trademark conflicts. A cheap domain is not a bargain if it confuses customers.'],
      ['Own one account', 'Keep the domain in a business account you can access. Your web partner can manage DNS without being the only person who controls renewals.'],
    ], ['/web-design-south-africa', '/contact']),
  A('/blog/local-vs-remote-agency', 'Websites', 'Local vs Remote Agency: Does It Matter?',
    'What depends on your town and what depends on the process, regardless of where your web team sits.', 4,
    [
      ['What being local can help with', 'A nearby team can be useful for in-person meetings, local market context and meeting township or trade-specific buyers. It is not a substitute for clear communication.'],
      ['What remote teams can do well', 'Most builds are managed online: brief, structure, content collection, previews and revisions. Ask for a clear process, named contact and a shared plan rather than assuming proximity equals quality.'],
      ['How to decide', 'Speak to two or three teams, ask how they handle changes, handover and ownership, then choose the one with the clearest process for your project.'],
    ], ['/about', '/how-we-work']),
  A('/blog/website-redesign-without-losing-rankings', 'Websites', 'Website Redesign SEO: Keep Your Rankings',
    'How to rebuild a website without throwing away the pages and links search engines already trust.', 5,
    [
      ['Audit what already performs', 'List the pages that earn impressions, clicks and enquiries. Those URLs, headings and internal links are the assets to protect during a redesign.'],
      ['Redirect every changed URL', 'A one-to-one permanent redirect maps each old address to the closest new page. Redirecting everything to the homepage wastes context and frustrates visitors.'],
      ['Test before launch', 'Check titles, structured data, forms, load speed and mobile layouts on a preview. Compare the first weeks after launch so a dip is spotted early.'],
    ], ['/blog/local-seo-for-service-businesses', '/contact']),
  A('/blog/website-visitors-no-enquiries', 'Websites', 'Visitors but No Enquiries? Where to Look',
    'A practical checklist for finding out why people visit your site and leave without calling.', 4,
    [
      ['Check the offer above the fold', 'Within a few seconds a visitor should know what you do, where you work and what action to take. Replace clever slogans with a clear service and a visible next step.'],
      ['Find friction on mobile', 'Slow-loading images, tiny tap targets, long unlabelled forms and hidden prices all give people a reason to leave. Test the site on a mid-range phone.'],
      ['Measure meaningful actions', 'Verify form submissions, phone-link taps and WhatsApp clicks. A page that looks busy in analytics is not the same as one producing enquiries.'],
    ], ['/blog/conversion-tracking-for-lead-generation', '/contact']),
  A('/blog/hand-built-website-vs-wordpress', 'Websites', 'Custom Website vs WordPress: Which Fits You?',
    'How each approach handles editing, upkeep, plugins and page speed.', 5,
    [
      ['WordPress works when you need its ecosystem', 'It suits sites that depend on its large plug-in catalogue or an in-house editor already trained on the platform. The trade-off is ongoing updates and plugin complexity.'],
      ['Why we build in code', 'A hand-built site ships only what the business needs. That usually means a lighter page, fewer security surfaces, and a design shaped around your services instead of pre-made blocks.'],
      ['Choose by ownership needs', 'Ask who will make edits, how often new pages appear and whether the site needs a shop or membership area. The answer should pick the platform, not the other way round.'],
    ], ['/web-design-south-africa', '/packages']),
  A('/blog/what-is-a-landing-page', 'Websites', 'What Is a Landing Page and Why Does It Matter for Lead Gen?',
    'A landing page is a single page built around one decision. Here is how it differs from a homepage.', 4,
    [
      ['One job per page', 'A landing page removes the main menu and competing offers. Every headline, proof point and button supports a single action such as requesting a quote or booking a call.'],
      ['What to include', 'State who the page is for, what problem it solves, what happens after the click, and why you are credible. Add a short form and a friction-reducing detail such as response time.'],
      ['How it fits a campaign', 'Build a specific landing page for each campaign or service. It is easier to judge the results and improve the copy when only one variable changes.'],
    ], ['/contact', '/packages']),
  A('/blog/conversion-tracking-for-lead-generation', 'Websites', 'Conversion Tracking for Lead Generation',
    'Why a count of booked jobs is more useful than a count of form submissions or clicks.', 6,
    [
      ['Count actions that matter', 'A form submission, a WhatsApp conversation and a phone call are different stages. Record each with a clear name and only mark a sale when a customer actually books or pays.'],
      ['Close the loop offline', 'Ask the sales team where each lead came from. A simple source field or call-notes workflow reveals campaign value that analytics alone cannot see.'],
      ['Start small', 'Track one campaign, one landing page and one conversion step properly. Fix the data flow before adding more tools or dashboards.'],
    ], ['/contact', '/packages']),
  // SEO
  A('/blog/local-or-national-seo', 'SEO', 'Local SEO or National SEO: Which Fits Your Business?',
    'Local search is about customers near you; national search is about demand across a wider market.', 5,
    [
      ['Start with the service area', 'If you serve one city or a group of nearby suburbs, local search is usually the priority. A customer nearby is more likely to book or visit.'],
      ['When national makes sense', 'If you deliver products or remote services across provinces, national content and landing pages matter more. Many businesses need a local base and a wider service page.'],
      ['Build for the decision', 'Use location pages only when they offer genuinely distinct information. Duplicate city pages with the name swapped rarely deserve to rank.'],
    ], ['/seo-south-africa', '/web-design-south-africa']),
  A('/blog/does-blogging-help-seo', 'SEO', 'Does Blogging Help SEO for a Small Business?',
    'A blog helps when each post answers a real question and points readers to the next step.', 4,
    [
      ['What works', 'Explain a specific problem a customer has, answer it honestly and link to the service page that solves it. Depth matters more than publishing volume.'],
      ['What wastes time', 'Unedited AI articles, reposted news and keyword lists without a reader in mind add pages without adding trust. Search engines are good at ignoring thin content.'],
      ['A realistic cadence', 'One useful article a month beats four rushed ones. Update old posts when prices, platforms or advice change.'],
    ], ['/blog/what-is-seo', '/seo']),
  A('/blog/what-is-seo', 'SEO', 'What Is SEO and Will It Help My Business?',
    'A plain-English explanation of how search engines find, understand and rank a local business.', 5,
    [
      ['How search engines understand a site', 'Search engines crawl pages, follow links, read the structure and content, then decide what a page is about. Clear headings, descriptive copy and a logical site structure make that job easier.'],
      ['Why business details matter', 'For local searches, your name, address, phone number, services and service area need to agree across your website and Google Business Profile. Consistency builds confidence.'],
      ['What SEO cannot do', 'Good SEO cannot make an offer people do not want or fix a poor reputation. It helps the right people find and understand what you already offer.'],
    ], ['/seo', '/blog/local-seo-for-service-businesses']),
  A('/blog/how-long-does-seo-take', 'SEO', 'How Long Does SEO Take to Work?',
    'No one can promise a date for page one. These are the factors that decide how quickly search gains appear.', 5,
    [
      ['Technical health first', 'If pages are blocked, duplicated or slow, improvements will not show until those problems are fixed. Crawling and indexing are the first milestones.'],
      ['Competition and history', 'A young site in a busy city has more ground to cover than a established business with a clear niche. Local visibility can move sooner than national rankings.'],
      ['Measure the right things', 'Watch impressions, qualified visits, calls, WhatsApp starts and booked jobs. Rankings are a useful symptom, not the business result itself.'],
    ], ['/seo-south-africa', '/packages']),
  A('/blog/local-seo-for-service-businesses', 'SEO', 'Local SEO for Service Businesses: How to Rank in Your City',
    'The five pillars of local visibility: profile, reviews, citations, service pages and genuine local relevance.', 6,
    [
      ['1. Google Business Profile', 'Claim and complete the profile for the category your customers actually search for. Add services, hours, photos and a website link, then keep them current.'],
      ['2. Reviews and questions', 'Ask satisfied customers for specific, honest reviews. Reply to every review and add the questions customers frequently ask to your website and profile.'],
      ['3. Citations and service pages', 'Use the same business details on trusted directories. Give each major service and town a useful page with local proof, not just a swapped heading.'],
    ], ['/seo-pretoria', '/seo-johannesburg']),
  A('/blog/how-to-get-your-business-on-google', 'SEO', 'How to Get Your Business on Google',
    'The practical route: a Google Business Profile where eligible, a crawlable website, and consistent contact details.', 4,
    [
      ['Start with a Business Profile', 'If customers can visit or contact you in a defined service area, create or claim the profile and verify it. Complete the services, hours and description accurately.'],
      ['Give Google a website to trust', 'Add your business name, phone number and service area to the website footer and contact page. Make sure the site loads on mobile and is not blocking crawlers.'],
      ['Build local evidence', 'Ask happy customers for reviews, list yourself in relevant directories and publish pages about the services people search for.'],
    ], ['/seo', '/web-design-south-africa']),
  A('/blog/why-competitor-ranks-higher', 'SEO', 'Why a Competitor Ranks Above You on Google',
    'A competitor shows above you? Diagnose what searchers see and what the competing page gives them.', 5,
    [
      ['Look at the results page', 'Check whether your competitor ranks with a local pack listing, a service page or an article. Each result type is won differently.'],
      ['Compare page quality', 'Open both pages on a phone. Which one explains the service more clearly, loads faster, shows proof and makes contact easier?'],
      ['Find the gap', 'Maybe you lack a page for that service, your profile is incomplete or your reviews are older. Fix the biggest gap before rewriting everything.'],
    ], ['/seo-south-africa', '/contact']),
  A('/blog/what-is-position-zero', 'SEO', 'What Is Position Zero on Google?',
    'Position zero is the featured answer above the ordinary results. Here is how to earn it honestly.', 4,
    [
      ['What a featured snippet is', 'It is a short answer pulled from a page that answers a question directly. It can be a paragraph, list or table depending on the question.'],
      ['How to make an answer easy to lift', 'Put a clear question in a heading and answer it in the next two or three sentences. Follow with detail for readers who want more.'],
      ['Do not chase every query', 'Aim for questions real customers ask. A useful answer that wins a click or call matters more than a vanity snippet.'],
    ], ['/ai-seo-south-africa', '/seo']),
  A('/blog/why-competitor-ranks-higher', 'SEO', 'Why a Competitor Ranks Above You on Google',
    'A competitor shows above you? Diagnose what searchers see and what the competing page gives them.', 5,
    [
      ['Look at the results page', 'Check whether your competitor ranks with a local pack listing, a service page or an article. Each result type is won differently.'],
      ['Compare page quality', 'Open both pages on a phone. Which one explains the service more clearly, loads faster, shows proof and makes contact easier?'],
      ['Find the gap', 'Maybe you lack a page for that service, your profile is incomplete or your reviews are older. Fix the biggest gap before rewriting everything.'],
    ], ['/seo-south-africa', '/contact']),
  // AI SEO
  A('/blog/what-is-ai-seo', 'AI SEO', 'What Is AI SEO? A Plain Guide',
    'AI search optimisation is about being understood and cited by answer engines as well as ranked in blue links.', 6,
    [
      ['What changes with AI answers', 'Tools such as ChatGPT, Perplexity and Google AI Overviews summarise sources rather than only listing pages. They need clear facts, named expertise and text they can quote accurately.'],
      ['What stays the same', 'Crawlable pages, specific service explanations, consistent business details and genuine reviews still matter. There is no shortcut around a useful website.'],
      ['How to begin', 'Write precise answers to the questions customers ask, publish the people and process behind your work, and keep your structured data accurate.'],
    ], ['/ai-seo-south-africa', '/seo-south-africa']),
  A('/blog/how-to-rank-in-google-ai-overviews', 'AI SEO', 'How to Rank in Google AI Overviews',
    'There is no separate switch for AI Overviews. The work starts with pages Google can understand and trust.', 5,
    [
      ['Answer the question directly', 'Use a clear heading, a concise answer and supporting detail. Avoid burying the conclusion after a long story.'],
      ['Show who is responsible', 'Name the author or business, link to services and contact details, and keep dates and prices current.'],
      ['Earn corroboration', 'Mention your business accurately on relevant directories, partner sites and interviews. Answer engines compare claims across the web.'],
    ], ['/blog/what-is-ai-seo', '/contact']),
  A('/blog/track-ai-traffic-google-analytics', 'AI SEO', 'Track ChatGPT Traffic in Google Analytics 4',
    'Where AI referrals show up, and how to keep reporting honest when some visits arrive without a referrer.', 5,
    [
      ['Check AI assistants in GA4', 'Look for a channel group or source names linked to AI assistants. Compare them with organic search rather than treating every new channel as a replacement for it.'],
      ['Capture the landing page', 'A chat referral usually starts on an article or service page. Review which page answered the question and what the visitor did next.'],
      ['Accept the blind spot', 'Some AI tools strip referrers or summarise without sending a click. Use enquiries and branded search as additional signals.'],
    ], ['/blog/what-is-ai-seo', '/packages']),
  A('/blog/what-is-ai-seo', 'AI SEO', 'What Is AI SEO? A Plain Guide',
    'AI search optimisation is about being understood and cited by answer engines as well as ranked in blue links.', 6,
    [
      ['What changes with AI answers', 'Tools such as ChatGPT, Perplexity and Google AI Overviews summarise sources rather than only listing pages. They need clear facts, named expertise and text they can quote accurately.'],
      ['What stays the same', 'Crawlable pages, specific service explanations, consistent business details and genuine reviews still matter. There is no shortcut around a useful website.'],
      ['How to begin', 'Write precise answers to the questions customers ask, publish the people and process behind your work, and keep your structured data accurate.'],
    ], ['/ai-seo-south-africa', '/seo-south-africa']),
  A('/blog/how-to-rank-in-google-ai-overviews', 'AI SEO', 'How to Rank in Google AI Overviews',
    'There is no separate switch for AI Overviews. The work starts with pages Google can understand and trust.', 5,
    [
      ['Answer the question directly', 'Use a clear heading, a concise answer and supporting detail. Avoid burying the conclusion after a long story.'],
      ['Show who is responsible', 'Name the author or business, link to services and contact details, and keep dates and prices current.'],
      ['Earn corroboration', 'Mention your business accurately on relevant directories, partner sites and interviews. Answer engines compare claims across the web.'],
    ], ['/blog/what-is-ai-seo', '/contact']),
  A('/blog/track-ai-traffic-google-analytics', 'AI SEO', 'Track ChatGPT Traffic in Google Analytics 4',
    'Where AI referrals show up, and how to keep reporting honest when some visits arrive without a referrer.', 5,
    [
      ['Check AI assistants in GA4', 'Look for a channel group or source names linked to AI assistants. Compare them with organic search rather than treating every new channel as a replacement for it.'],
      ['Capture the landing page', 'A chat referral usually starts on an article or service page. Review which page answered the question and what the visitor did next.'],
      ['Accept the blind spot', 'Some AI tools strip referrers or summarise without sending a click. Use enquiries and branded search as additional signals.'],
    ], ['/blog/what-is-ai-seo', '/packages']),
  A('/blog/track-ai-traffic-google-analytics', 'AI SEO', 'Track ChatGPT Traffic in Google Analytics 4',
    'Where AI referrals show up, and how to keep reporting honest when some visits arrive without a referrer.', 5,
    [
      ['Check AI assistants in GA4', 'Look for a channel group or source names linked to AI assistants. Compare them with organic search rather than treating every new channel as a replacement for it.'],
      ['Capture the landing page', 'A chat referral usually starts on an article or service page. Review which page answered the question and what the visitor did next.'],
      ['Accept the blind spot', 'Some AI tools strip referrers or summarise without sending a click. Use enquiries and branded search as additional signals.'],
    ], ['/blog/what-is-ai-seo', '/packages']),
  A('/blog/what-is-position-zero', 'SEO', 'What Is Position Zero on Google?',
    'Position zero is the featured answer above the ordinary results. Here is how to earn it honestly.', 4,
    [
      ['What a featured snippet is', 'It is a short answer pulled from a page that answers a question directly. It can be a paragraph, list or table depending on the question.'],
      ['How to make an answer easy to lift', 'Put a clear question in a heading and answer it in the next two or three sentences. Follow with detail for readers who want more.'],
      ['Do not chase every query', 'Aim for questions real customers ask. A useful answer that wins a click or call matters more than a vanity snippet.'],
    ], ['/ai-seo-south-africa', '/seo']),
  A('/blog/how-to-get-your-business-on-google', 'SEO', 'How to Get Your Business on Google',
    'The practical route: a Google Business Profile where eligible, a crawlable website, and consistent contact details.', 4,
    [
      ['Start with a Business Profile', 'If customers can visit or contact you in a defined service area, create or claim the profile and verify it. Complete the services, hours and description accurately.'],
      ['Give Google a website to trust', 'Add your business name, phone number and service area to the website footer and contact page. Make sure the site loads on mobile and is not blocking crawlers.'],
      ['Build local evidence', 'Ask happy customers for reviews, list yourself in relevant directories and publish pages about the services people search for.'],
    ], ['/seo', '/web-design-south-africa']),
  A('/blog/local-seo-for-service-businesses', 'SEO', 'Local SEO for Service Businesses: How to Rank in Your City',
    'The five pillars of local visibility: profile, reviews, citations, service pages and genuine local relevance.', 6,
    [
      ['1. Google Business Profile', 'Claim and complete the profile for the category your customers actually search for. Add services, hours, photos and a website link, then keep them current.'],
      ['2. Reviews and questions', 'Ask satisfied customers for specific, honest reviews. Reply to every review and add the questions customers frequently ask to your website and profile.'],
      ['3. Citations and service pages', 'Use the same business details on trusted directories. Give each major service and town a useful page with local proof, not just a swapped heading.'],
    ], ['/seo-pretoria', '/seo-johannesburg']),
  A('/blog/does-blogging-help-seo', 'SEO', 'Does Blogging Help SEO for a Small Business?',
    'A blog helps when each post answers a real question and points readers to the next step.', 4,
    [
      ['What works', 'Explain a specific problem a customer has, answer it honestly and link to the service page that solves it. Depth matters more than publishing volume.'],
      ['What wastes time', 'Unedited AI articles, reposted news and keyword lists without a reader in mind add pages without adding trust. Search engines are good at ignoring thin content.'],
      ['A realistic cadence', 'One useful article a month beats four rushed ones. Update old posts when prices, platforms or advice change.'],
    ], ['/blog/what-is-seo', '/seo']),
];

// Keep the first authored record for each path (some drafts were repeated while composing).
const __seenArticlePaths = new Set();
for (let i = ARTICLES.length - 1; i >= 0; i--) {
  const p = ARTICLES[i].path;
  if (__seenArticlePaths.has(p)) ARTICLES.splice(i, 1); else __seenArticlePaths.add(p);
}
export const ARTICLE_BY_PATH = Object.fromEntries(ARTICLES.map((a) => [a.path, a]));
export const GUIDE_BY_PATH = Object.fromEntries(GUIDES.map((a) => [a.path, a]));
export const ALL_EDITORIAL = [...GUIDES, ...ARTICLES];
