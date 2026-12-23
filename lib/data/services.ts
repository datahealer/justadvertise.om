import { ROUTES } from '@/lib/routes';

export interface Service {
  number: string;
  slug: string;
  icon: string;
  title: string;
  /** One line for cards. */
  text: string;
  /** Headline for the service page. */
  headline: string;
  /** Opening paragraphs for the service page. */
  overview: string[];
  /** What the client gets. */
  deliverables: { title: string; text: string }[];
  /** Tags from the company profile. */
  tags: string[];
  /** Master visual in /public/images/work (without extension). */
  visual: string;
  /** Where the card links. Defaults to /services/<slug>. */
  href?: string;
  faqs: { question: string; answer: string }[];
}

/**
 * The six services in the company profile, in the order the profile lists
 * them. Web design has its own landing page, so its card links there.
 */
export const SERVICES: Service[] = [
  {
    number: '01',
    slug: 'social-media-marketing',
    icon: '/images/icons/service-icon-1-6.png',
    title: 'Social Media Marketing',
    text: 'Pages set up, managed and grown. Content, replies, influencers, ads and analytics, handled.',
    headline: 'A social presence people actually stop for',
    overview: [
      'We know how important it is for a business to have a strong social media presence. Our social media marketing connects you with your audience, builds brand awareness and lifts your visibility online.',
      'Whether you need your profiles set up, your accounts managed, influencers to promote you or a full campaign launched, we are with you every step of the way. We do not just make content. We make content that stops the scroll.',
    ],
    deliverables: [
      { title: 'Page creation and management', text: 'Profiles set up properly, then planned, posted and looked after every week.' },
      { title: 'Content and campaigns', text: 'Designs, reels and captions in Arabic and English, built around a monthly plan.' },
      { title: 'Influencers and ads', text: 'The right faces and the right paid campaigns to put your brand in front of new people.' },
      { title: 'Response management and analytics', text: 'Comments and messages answered, and clear numbers on what is working.' },
    ],
    tags: ['Page Creation', 'SM Management', 'Influencer Management', 'Response Management', 'Content Creation', 'Ad Campaigns', 'Analytics'],
    visual: 'social-media',
    faqs: [
      { question: 'Which platforms do you manage?', answer: 'Instagram is at the heart of most of our work, and we also manage the other channels your audience uses. We recommend the mix after the discovery call.' },
      { question: 'Do you reply to comments and messages?', answer: 'Yes. Response management is part of the service, so customers hear back quickly and in your brand voice.' },
      { question: 'Can you run my ads as well?', answer: 'Yes. We plan, launch and monitor paid campaigns alongside your organic content and report on the results.' },
      { question: 'Do you work with influencers?', answer: 'We do. We shortlist creators who fit your brand, manage the collaboration and track what it delivered.' },
    ],
  },
  {
    number: '02',
    slug: 'videography',
    icon: '/images/icons/service-icon-1-4.png',
    title: 'Videography & Reels',
    text: 'Reels, promos, product demos and event films: scripted, shot, edited and ready to post.',
    headline: 'Video that turns viewers into customers',
    overview: [
      'In today’s digital age, video is king. We produce promotional videos, product demos and reels that engage your audience and tell your story.',
      'From script and storyboard to the final edit and motion graphics, every detail is handled in-house. A simple reel can turn viewers into customers when it is done right.',
    ],
    deliverables: [
      { title: 'Reels and short-form', text: 'Scroll-stopping reels planned around trends, your menu, your product or your space.' },
      { title: 'Scripting and storyboarding', text: 'A clear idea on paper before the camera comes out.' },
      { title: 'Production and editing', text: 'Professional shoots and edits that reflect the quality of your brand.' },
      { title: 'Motion graphics and animation', text: 'Logo reveals, animated explainers and titles that bring a brand to life.' },
    ],
    tags: ['Production', 'Reels', 'Scripting', 'Motion Graphics', 'Storyboarding', 'Video Editing'],
    visual: 'reels',
    faqs: [
      { question: 'Do you shoot at our location?', answer: 'Yes. We come to your restaurant, salon, showroom or event with our own equipment.' },
      { question: 'Can you cover live events?', answer: 'Yes. We capture events as they happen and turn them into highlight films and reels.' },
      { question: 'Do you make animated videos?', answer: 'We do. Logo animations, motion graphics and animated explainers are all part of the service.' },
      { question: 'Who writes the script?', answer: 'We do, with you. Scripting and storyboarding come before every shoot.' },
    ],
  },
  {
    number: '03',
    slug: 'photography',
    icon: '/images/icons/service-icon-1-1.png',
    title: 'Photography',
    text: 'Food, product, event, fashion and lifestyle photography with an eye for the detail that sells.',
    headline: 'Every shot should say something about your brand',
    overview: [
      'A picture is worth a thousand words, and we know the value of a great one. Our photographers have a keen eye for detail and capture the essence of your brand in every shot.',
      'Food, product, event coverage or lifestyle: we use top-of-the-line equipment and careful editing to deliver visuals that leave a lasting impression. Good food deserves more than just a pretty shot.',
    ],
    deliverables: [
      { title: 'Food photography', text: 'Menus, new dishes and seasonal offers shot to make people hungry.' },
      { title: 'Product photography', text: 'Clean, consistent product images for your store, catalogue and social feed.' },
      { title: 'Event coverage', text: 'Launches, conferences and campaigns captured as they happen.' },
      { title: 'Fashion and lifestyle', text: 'Styled shoots that show your brand the way your customers want to see it.' },
    ],
    tags: ['Food Photography', 'Product Photography', 'Event Photography', 'Fashion Photography', 'Social Media Content'],
    visual: 'photography',
    faqs: [
      { question: 'Do you edit the photos?', answer: 'Yes. Every delivered image is professionally edited and sized for where you will use it.' },
      { question: 'Can you shoot a full menu?', answer: 'Yes. Menu shoots are some of our most frequent projects for restaurants and cafés.' },
      { question: 'Do you cover corporate events?', answer: 'We do. Our event work includes conferences, launches and brand activations.' },
      { question: 'Can we use the photos anywhere?', answer: 'They are produced for your brand to use across your website, social media and print.' },
    ],
  },
  {
    number: '04',
    slug: 'web-design-development',
    icon: '/images/icons/service-icon-1-3.png',
    title: 'Web Design & Development',
    text: 'Websites and online stores that look good, load fast and are built for search.',
    headline: 'Your website is your storefront that never closes',
    overview: [
      'Your website is your online storefront, and it has to make a great first impression. We build websites that are both good to look at and easy to use.',
      'From design to development to maintenance, we have you covered, with search engines and user experience in mind from the first page.',
    ],
    deliverables: [
      { title: 'Web design', text: 'A design that carries your brand and guides visitors to act.' },
      { title: 'Development', text: 'Built with current technology and best practice, on any screen.' },
      { title: 'E-commerce', text: 'Online stores designed to sell and simple to run.' },
      { title: 'SEO and keywords', text: 'Structure and content search engines understand.' },
    ],
    tags: ['Web Design', 'Development', 'SEO', 'Keywords', 'E-commerce'],
    visual: 'web-cheese-cloud',
    href: ROUTES.websiteDevelopment,
    faqs: [],
  },
  {
    number: '05',
    slug: 'branding',
    icon: '/images/icons/service-icon-1-2.png',
    title: 'Branding',
    text: 'Logos, brand guidelines, company profiles, stationery and merchandise that make you memorable.',
    headline: 'A brand people recognise and remember',
    overview: [
      'Your brand is the face of your business, and it has to stand out from the competition. Our designers work closely with you to understand your identity and shape a brand that resonates with your audience.',
      'Before the logo comes to life, we build its mood: tone, colour and personality. Then, from logo design to brand guidelines, we give you a consistent and memorable image everywhere you show up.',
    ],
    deliverables: [
      { title: 'Logo design', text: 'From moodboard to final mark, with the story behind every curve.' },
      { title: 'Brand guidelines', text: 'Colours, type and rules that keep your brand consistent.' },
      { title: 'Company profile', text: 'A profile that presents your business with confidence.' },
      { title: 'Stationery and merchandise', text: 'Cards, packaging, menus and merchandise that carry the brand into the real world.' },
    ],
    tags: ['Logo Design', 'Brand Guidelines', 'Company Profile', 'Stationery', 'Merchandise'],
    visual: 'brand-azzan',
    faqs: [
      { question: 'I only need a logo. Is that possible?', answer: 'Yes. A logo can be a project on its own, and you can add guidelines and stationery later.' },
      { question: 'How does the process work?', answer: 'We start with discovery and moodboards to set the tone, then design concepts, refine with you and deliver the final files.' },
      { question: 'Do you design packaging and menus?', answer: 'Yes. Packaging, menus, stationery and merchandise are all part of our branding work.' },
      { question: 'Can you refresh an existing brand?', answer: 'Yes. We can evolve what you have so it stays familiar while looking current.' },
    ],
  },
  {
    number: '06',
    slug: 'content-creation',
    icon: '/images/icons/service-icon-1-5.png',
    title: 'Content Creation',
    text: 'Strategy, storytelling and writing in Arabic and English, made to be found and shared.',
    headline: 'Content with a reason to exist',
    overview: [
      'Our content creation is designed to help you stand out. We create custom content tailored to your business, so it matches your brand messaging and your goals.',
      'Blog posts, articles, social media content or video: we focus on informative, engaging work that is optimised for search engines and helps you build awareness, drive traffic and convert. Being seen is not the same as being remembered.',
    ],
    deliverables: [
      { title: 'Content strategy', text: 'What to say, where and how often, tied to what you want to achieve.' },
      { title: 'Storytelling', text: 'The story of your brand, told so people care.' },
      { title: 'Social and web copy', text: 'Captions, articles and website copy in Arabic and English.' },
      { title: 'SEO-optimised content', text: 'Writing that reads well for people and ranks well for search.' },
    ],
    tags: ['Content Strategy', 'Storytelling', 'Engaging Content', 'SEO Optimized', 'Content Marketing'],
    visual: 'social-media',
    faqs: [
      { question: 'Do you write in Arabic?', answer: 'Yes. We write in both Arabic and English, in the tone your audience speaks.' },
      { question: 'Can you plan our content calendar?', answer: 'Yes. A monthly plan is the starting point for most of our content work.' },
      { question: 'Do you write blog articles?', answer: 'We do. Articles and website copy are written to be useful to readers and visible on search.' },
      { question: 'Can you work with our in-house team?', answer: 'Yes. On part-time terms we plug into your team and fill the gaps.' },
    ],
  },
];

/** Link target for a service card or menu entry. */
export function serviceHref(service: Service): string {
  return service.href ?? `${ROUTES.services}/${service.slug}`;
}
