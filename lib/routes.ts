/**
 * Single source of truth for the site's routes.
 *
 * The original static site linked between pages by their `.html` filenames.
 * Every internal link in the converted app references `ROUTES` so paths live
 * in one place, and `LEGACY_TO_ROUTE` documents the filename → route mapping
 * used while porting the markup.
 */
export const ROUTES = {
  home: '/',
  about: '/about',
  founder: '/founder',
  team: '/team',
  testimonials: '/testimonials',
  faq: '/faq',
  portfolio: '/portfolio',
  /** Index; each service lives at /services/<slug> (see lib/data/services). */
  services: '/services',
  seo: '/seo',
  websiteDevelopment: '/website-development',
  pricing: '/pricing',
  /** Index; each article lives at /insights/<slug> (see lib/data/insights). */
  insights: '/insights',
  contact: '/contact',
} as const;

/** Old static filename → new route. */
export const LEGACY_TO_ROUTE: Record<string, string> = {
  'index.html': ROUTES.home,
  'page-about.html': ROUTES.about,
  'about-arwa-al-barwani.html': ROUTES.founder,
  'page-team.html': ROUTES.team,
  'page-testimonial.html': ROUTES.testimonials,
  'page-faq.html': ROUTES.faq,
  'page-projects.html': ROUTES.portfolio,
  'page-services.html': ROUTES.services,
  'seo-service.html': ROUTES.seo,
  'website-development.html': ROUTES.websiteDevelopment,
  'page-pricing.html': ROUTES.pricing,
  'news-grid.html': ROUTES.insights,
  'page-contact.html': ROUTES.contact,
};
