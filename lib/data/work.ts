import { SITE } from './site';

export interface WorkItem {
  slug: string;
  title: string;
  /** Who it was for. */
  client: string;
  /** Two short labels shown under the title. */
  tags: [string, string];
  /** Filter group on the portfolio page. */
  category: 'Social Media' | 'Video' | 'Photography' | 'Web' | 'Branding';
  summary: string;
  /** Master visual in /public/images/work (without extension). */
  visual: string;
  /** Where "view" goes. The work itself lives on Instagram. */
  href: string;
}

/**
 * Work shown in the company profile and on Instagram. Descriptions say what
 * was made, not what it achieved: add results only when a client confirms them.
 */
export const WORK: WorkItem[] = [
  {
    slug: 'social-media-management',
    title: 'Pages People Follow',
    client: 'Kalabash, Cheese Cloud, Blush and Akiko',
    tags: ['Social Media', 'Management'],
    category: 'Social Media',
    summary: 'Day-to-day page management, content and campaigns for restaurants, cafés and salons across Muscat.',
    visual: 'social-media',
    href: SITE.instagramHref,
  },
  {
    slug: 'reels-and-teasers',
    title: 'Reels, Teasers and Launch Films',
    client: 'La Lusail, Blush Spa and Akiko',
    tags: ['Videography', 'Reels'],
    category: 'Video',
    summary: 'Pre-launch teasers, menu reels and behind-the-scenes films, scripted, shot and edited in-house.',
    visual: 'reels',
    href: SITE.instagramHref,
  },
  {
    slug: 'food-and-event-photography',
    title: 'Food, Lifestyle and Event Photography',
    client: 'Binance, Blush Salon and restaurants across Muscat',
    tags: ['Photography', 'Events'],
    category: 'Photography',
    summary: 'From conference stages to the perfect noodle pull: photography that captures the moment and the brand.',
    visual: 'photography',
    href: SITE.instagramHref,
  },
  {
    slug: 'azzan-al-sabari-identity',
    title: 'A Law Firm Identity',
    client: 'Azzan Al Sabari Advocates & Legal Consultants',
    tags: ['Branding', 'Stationery'],
    category: 'Branding',
    summary: 'Logo, stationery and a full brand system for a Muscat law firm.',
    visual: 'brand-azzan',
    href: SITE.instagramHref,
  },
  {
    slug: 'azzan-al-sabari-website',
    title: 'A Multilingual Law Firm Website',
    client: 'Azzan Al Sabari Advocates & Legal Consultants',
    tags: ['Web Design', 'Development'],
    category: 'Web',
    summary: 'A website in four languages for a firm that advises investors coming to Oman.',
    visual: 'web-azzan',
    href: SITE.instagramHref,
  },
  {
    slug: 'cheese-cloud-website',
    title: 'An Online Home for a Dessert Brand',
    client: 'Cheese Cloud',
    tags: ['Web Design', 'E-commerce'],
    category: 'Web',
    summary: 'A website with online ordering for a home-grown pastry and cake brand.',
    visual: 'web-cheese-cloud',
    href: SITE.instagramHref,
  },
  {
    slug: 'mama-maria-branding',
    title: 'A Mediterranean Brand with Character',
    client: 'Mama Maria Mediterranean',
    tags: ['Branding', 'Packaging'],
    category: 'Branding',
    summary: 'A logo with a face you remember, carried across packaging and social content.',
    visual: 'brand-mama-maria',
    href: SITE.instagramHref,
  },
];

/** Crop of a master visual made with scripts/work-image.sh. */
export function workImage(visual: string, size: string): string {
  return `/images/work/${visual}-${size}.jpg`;
}
