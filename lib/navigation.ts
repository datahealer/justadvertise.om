import { ROUTES } from './routes';
import { SERVICES, serviceHref } from './data/services';

export interface NavItem {
  label: string;
  href: string;
  /** Present for top-level dropdown parents. */
  children?: NavItem[];
}

/**
 * The primary navigation tree. Rendered once by the desktop menu in
 * `Header`; `js/script.js` clones this markup into the mobile menu and the
 * sticky-header menu at runtime (as the original site does), so it stays a
 * single source of truth.
 */
export const NAVIGATION: NavItem[] = [
  { label: 'Home', href: ROUTES.home },
  {
    label: 'About',
    href: '#',
    children: [
      { label: 'About Us', href: ROUTES.about },
      { label: 'Our Founder', href: ROUTES.founder },
      { label: 'Team', href: ROUTES.team },
      { label: 'FAQ', href: ROUTES.faq },
    ],
  },
  { label: 'Work', href: ROUTES.portfolio },
  {
    label: 'Services',
    href: '#',
    children: [
      ...SERVICES.map((service) => ({ label: service.title, href: serviceHref(service) })),
      { label: 'SEO', href: ROUTES.seo },
      { label: 'All Services', href: ROUTES.services },
    ],
  },
  { label: 'How We Work', href: ROUTES.pricing },
  { label: 'Insights', href: ROUTES.insights },
  { label: 'Contact', href: ROUTES.contact },
];
