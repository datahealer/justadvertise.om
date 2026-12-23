import { ROUTES } from '@/lib/routes';

export type InsightBlock =
  | { type: 'p'; text: string }
  | { type: 'h'; text: string }
  | { type: 'quote'; text: string }
  | { type: 'list'; items: string[] };

export interface Insight {
  slug: string;
  title: string;
  category: string;
  /** Display date. */
  date: { day: string; month: string; year: string };
  excerpt: string;
  /** Image set in /public/images/insights/<slug>-<size>.jpg */
  body: InsightBlock[];
}

/** Articles written from the ideas the agency shares on Instagram. */
export const INSIGHTS: Insight[] = [
  {
    slug: 'still-no-website',
    title: 'It’s Almost 2027 and You Still Don’t Have a Website?',
    category: 'Web Design',
    date: { day: '18', month: 'Dec', year: '2026' },
    excerpt:
      'A social page is rented space. A website is the part of the internet your business actually owns, and it works 24/7.',
    body: [
      { type: 'p', text: 'Plenty of good businesses in Oman still run entirely on an Instagram page and a WhatsApp number. It works, until someone searches for you on Google, wants to see a menu or a price list at midnight, or simply needs a reason to trust a name they have never heard before.' },
      { type: 'h', text: 'A website is not just an online page' },
      { type: 'p', text: 'It is your business identity, and it works 24/7. It builds trust, attracts new customers and lets people discover your products or services anytime, anywhere. Whether you are a small business or an established brand, your website is the first impression that sets you apart.' },
      { type: 'quote', text: 'Your social pages bring the attention. Your website is where that attention turns into an order, a booking or a call.' },
      { type: 'h', text: 'What a good one does for you' },
      { type: 'list', items: [
        'Shows up when people search for what you sell, not only for your name.',
        'Answers the questions customers ask every day, so your team does not have to.',
        'Takes orders, bookings and enquiries while you sleep.',
        'Looks and sounds like your brand, in Arabic and in English.',
      ] },
      { type: 'h', text: 'Where to start' },
      { type: 'p', text: 'You do not need fifty pages. Start with a clear home page, what you offer, proof that people trust you and an easy way to reach you. Build it properly for search engines and mobile from day one, then grow it as the business grows. If you are selling products, an online store can come next.' },
      { type: 'p', text: 'If 2027 is the year you finally do it, talk to us. We design, build and look after websites and online stores for businesses across Oman.' },
    ],
  },
  {
    slug: '30-posts-zero-impact',
    title: '30 Posts, Zero Impact: Why Posting More Is Not a Strategy',
    category: 'Social Media',
    date: { day: '11', month: 'Dec', year: '2026' },
    excerpt:
      'Successful content is not about how many posts you publish. It is about whether your message actually lands.',
    body: [
      { type: 'p', text: 'A full content calendar feels productive. Thirty posts a month, every slot filled, every occasion covered. Then the month ends and nothing has changed: the same followers, the same quiet inbox, the same tables empty on a Tuesday.' },
      { type: 'h', text: 'Being seen is not the same as being remembered' },
      { type: 'p', text: 'People scroll past hundreds of posts a day. The ones they remember gave them a reason to stop: a craving, a laugh, a useful answer, a face they recognise. Content that only exists to fill a slot gives them none of that.' },
      { type: 'quote', text: 'We do not just make content. We make content that stops the scroll.' },
      { type: 'h', text: 'What to do instead' },
      { type: 'list', items: [
        'Decide what each post is for before you make it: awareness, a visit, an order or a message.',
        'Say one thing per post, and say it in the first second.',
        'Show the product the way customers experience it. Good food deserves more than just a pretty shot.',
        'Post less if you have to, and put the saved time into better ideas and better production.',
        'Look at the numbers every month and do more of what worked.',
      ] },
      { type: 'p', text: 'Twelve posts that people save, share and act on will always beat thirty that nobody notices. If your calendar is full and your results are not, that is exactly the problem we like to solve.' },
    ],
  },
  {
    slug: 'better-product-fewer-customers',
    title: 'Better Product, Fewer Customers?',
    category: 'Branding',
    date: { day: '04', month: 'Dec', year: '2026' },
    excerpt:
      'Quality means little if nobody knows about it. Why the best product in the market does not always win, and what to do about it.',
    body: [
      { type: 'p', text: 'Every market has one. The café with the better coffee and the shorter queue. The salon with the better stylists and the emptier chairs. The owner knows the product is stronger than the competition and cannot understand why the competition is busier.' },
      { type: 'h', text: 'Quality means little if nobody knows about it' },
      { type: 'p', text: 'Customers do not choose the best product. They choose the best product they have heard of, from a brand that feels familiar and trustworthy. Advertising attracts the customer. The experience decides whether they come back. You need both.' },
      { type: 'quote', text: 'Copying your competitors will not make you stand out. Learn from them. Do not become them.' },
      { type: 'h', text: 'Close the gap' },
      { type: 'list', items: [
        'Give your brand a face: a name, a look and a voice people recognise instantly.',
        'Show the quality. Professional photos and video make the difference visible before anyone visits.',
        'Tell people why you are different, in plain words, again and again.',
        'Be where your customers already are, consistently, not only when sales are slow.',
      ] },
      { type: 'p', text: 'A great product is the hardest part, and you already have it. Making sure people know about it is the part we can take off your hands.' },
    ],
  },
];

export function insightHref(insight: Insight): string {
  return `${ROUTES.insights}/${insight.slug}`;
}

/** Sized image for an article, generated by scripts/insight-images.sh. */
export function insightImage(insight: Insight, size: string): string {
  return `/images/insights/${insight.slug}-${size}.jpg`;
}
