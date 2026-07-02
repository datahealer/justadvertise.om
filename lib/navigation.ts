import { ROUTES } from './routes';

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
      { label: 'About Founder', href: ROUTES.founder },
      { label: 'Team', href: ROUTES.team },
      { label: 'Testimonials', href: ROUTES.testimonials },
      { label: 'Faq', href: ROUTES.faq },
    ],
  },
  { label: 'Portfolio', href: ROUTES.portfolio },
  {
    label: 'Services',
    href: '#',
    children: [
      { label: 'Branding & Marketing', href: ROUTES.home },
      { label: 'SEO', href: ROUTES.seo },
      { label: 'Website Development', href: ROUTES.websiteDevelopment },
      { label: 'All Services', href: ROUTES.services },
    ],
  },
  { label: 'Pricing', href: ROUTES.pricing },
  { label: 'Insights', href: ROUTES.insights },
  { label: 'Contact', href: ROUTES.contact },
];
