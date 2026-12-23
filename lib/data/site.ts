import { CLIENTS } from './clients';
/**
 * Just Advertise — the facts every page draws on.
 *
 * Sources: the 2026 company profile, the clientele sheet and the agency's
 * Instagram (@justadvertise_om). Keep claims here verifiable: no invented
 * numbers, awards, reviews or people.
 */
export const SITE = {
  name: 'Just Advertise',
  legalName: 'Positive Minds SPC',
  descriptor: 'Creative Agency',
  pillars: ['Branding', 'Content', 'Digital Marketing'],
  tagline: "Let's create something worth noticing.",
  taglineAr: 'نحوّل أفكارك إلى محتوى يلفت الأنظار',
  promise: 'We put the “you” in your success story.',
  location: 'Muscat, Sultanate of Oman',
  city: 'Muscat',
  country: 'Oman',
  phone: '+968 9666 0286',
  phoneHref: 'tel:+96896660286',
  whatsappHref: 'https://wa.me/96896660286',
  email: 'arwa.barwani@justadvertise.co',
  emailHref: 'mailto:arwa.barwani@justadvertise.co',
  domain: 'justadvertise.co',
  instagramHandle: '@justadvertise_om',
  instagramHref: 'https://www.instagram.com/justadvertise_om/',
  threadsHref: 'https://www.threads.net/@justadvertise_om',
} as const;

/** Numbers we can stand behind. */
export const STATS = {
  /** Every brand in the client list. */
  brands: CLIENTS.length,
  /** Core services in the company profile. */
  services: 6,
  /** Instagram community, rounded down (6,337 in Dec 2026). */
  followersK: 6,
} as const;

/** Short lines in the agency's own voice, used for marquees and accents. */
export const BRAND_LINES = [
  'Branding',
  'Content',
  'Digital Marketing',
  'Stop the Scroll',
  'Made in Muscat',
] as const;

export interface ProcessStep {
  step: string;
  title: string;
  text: string;
}

/** "Approach & Methodology" from the company profile. */
export const PROCESS: ProcessStep[] = [
  {
    step: 'Step 01',
    title: 'Discovery',
    text: 'We get on a discovery call and get to know each other: your brand, your goals and what success looks like to you.',
  },
  {
    step: 'Step 02',
    title: 'Analysis',
    text: 'We study your business, your audience and your competitors. Everything about “you”, before a single post is planned.',
  },
  {
    step: 'Step 03',
    title: 'Creation',
    text: 'Ideas, scripts, shoots, designs and builds. We put our heart into making the vision a reality.',
  },
  {
    step: 'Step 04',
    title: 'Delivery',
    text: 'We deliver on time and beyond expectation, then keep refining with what the numbers tell us.',
  },
];

export interface EngagementModel {
  name: string;
  badge?: string;
  summary: string;
  bestFor: string;
  includes: string[];
}

/** How clients work with the agency. No list prices: every quote is tailored. */
export const ENGAGEMENTS: EngagementModel[] = [
  {
    name: 'One-off Project',
    summary: 'A defined piece of work with a clear start and finish.',
    bestFor: 'A logo, a website, a shoot or a launch campaign',
    includes: [
      'Discovery call and creative brief',
      'Fixed scope and timeline',
      'Concept, production and revisions',
      'Final files ready to publish',
      'Handover and guidance',
    ],
  },
  {
    name: 'Part-Time',
    badge: 'Most flexible',
    summary: 'We work alongside you on flexible, mentored terms.',
    bestFor: 'Growing brands that need a steady creative hand',
    includes: [
      'Monthly content plan',
      'Agreed number of shoots, reels and designs',
      'Page and response management',
      'Monthly insights review',
      'Scale up or down as you grow',
    ],
  },
  {
    name: 'Full-Time',
    summary: 'We go full-fledged and handle everything for you.',
    bestFor: 'Brands that want a complete marketing team on call',
    includes: [
      'Strategy, branding and content end to end',
      'Photography and videography on demand',
      'Social media, ads and influencer management',
      'Website care and SEO',
      'Analytics and reporting',
    ],
  },
];

export interface Faq {
  question: string;
  answer: string;
}

export const FAQS: Faq[] = [
  {
    question: 'What does Just Advertise do?',
    answer:
      'We are a creative agency in Muscat working across branding, content and digital marketing. That covers social media marketing, videography and reels, photography, web design and development, branding, graphic design, animation and content creation, all under one roof.',
  },
  {
    question: 'How do we get started?',
    answer:
      'With a discovery call. We get to know your business, analyse your brand and audience, then come back with a plan and a quote. From there it is creation and delivery, on time.',
  },
  {
    question: 'Which industries do you work with?',
    answer:
      'Restaurants, cafés and hospitality are a big part of our work, alongside beauty and wellness, fintech, legal, healthcare, retail and energy. Our clientele ranges from neighbourhood cafés to names like OMPAY and Binance.',
  },
  {
    question: 'Do you create content in Arabic and English?',
    answer:
      'Yes. We write, design and shoot for both, and most of our campaigns run bilingually so your message lands with everyone in Oman.',
  },
  {
    question: 'How much does it cost?',
    answer:
      'Every client gets a plan built around their needs and budget, so we quote after the discovery call. You can hire us for a single project, part-time on flexible terms, or full-time to handle everything.',
  },
  {
    question: 'What is the difference between part-time and full-time?',
    answer:
      'Part-time means we support your team on flexible, mentored terms with an agreed monthly scope. Full-time means we run the whole thing for you: strategy, content, shoots, pages, ads and reporting.',
  },
  {
    question: 'Do you shoot on location?',
    answer:
      'Yes. Our photographers and videographers come to your restaurant, salon, office or event. Food, product, lifestyle, fashion and live event coverage are all part of what we do.',
  },
  {
    question: 'Can you build my website or online store?',
    answer:
      'Yes. We design and develop websites and e-commerce stores that look good, load fast and are built for search engines, and we look after them once they are live.',
  },
  {
    question: 'Do you run ads and work with influencers?',
    answer:
      'We do both. We plan and manage paid campaigns, bring in the right influencers for your brand, and report on what worked.',
  },
  {
    question: 'I already have a brand. Can you just handle my social media?',
    answer:
      'Of course. Many clients come to us for one thing, such as page management or monthly reels, and add more as they grow.',
  },
];
