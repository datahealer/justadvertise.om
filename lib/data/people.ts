import { ROUTES } from '@/lib/routes';

export interface TeamMember {
  name: string;
  role: string;
  /** Portrait in /public/images/team. Leave empty to show the brand tile. */
  photo?: string;
  href?: string;
  instagram?: string;
}

/**
 * Real people only. Add members here once the agency confirms names, roles
 * and photos; every team section on the site reads from this list.
 */
export const TEAM: TeamMember[] = [
  { name: 'Arwa Al Barwani', role: 'Founder', href: ROUTES.founder },
];

export interface Testimonial {
  quote: string;
  name: string;
  /** Role and company, e.g. "Owner, Kalabash". */
  title: string;
}

/**
 * Real client quotes only. While this list is empty the testimonial sections
 * are not rendered, so nothing invented ever goes live.
 */
export const TESTIMONIALS: Testimonial[] = [];
