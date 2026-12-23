import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import InsightCards from '@/components/sections/InsightCards';
import { ROUTES } from '@/lib/routes';
import { ENGAGEMENTS, STATS } from '@/lib/data/site';
import { SERVICES, serviceHref } from '@/lib/data/services';
import { CLIENTS } from '@/lib/data/clients';
import { WORK, workImage } from '@/lib/data/work';
import { TESTIMONIALS } from '@/lib/data/people';

export const metadata: Metadata = {
  title: 'SEO | Just Advertise',
  description:
    'Search optimisation for businesses in Oman, built into our web design and content work. Keyword research, on-page and technical SEO, and content in Arabic and English.',
};

const DELAYS = ['.3s', '.5s', '.7s'];

/** SEO sits inside two of the six services: web design and content creation. */
const webService = SERVICES.find((service) => service.slug === 'web-design-development');
const contentService = SERVICES.find((service) => service.slug === 'content-creation');
const webHref = webService ? serviceHref(webService) : ROUTES.websiteDevelopment;
const contentHref = contentService ? serviceHref(contentService) : ROUTES.services;

/** The five things search work is made of. Generic SEO activities, described plainly. */
const SEO_SERVICES = [
  {
    number: '01',
    title: 'SEO Audit & Strategy',
    text: 'We look at how your site reads to search engines today, see who shows up ahead of you and why, then set clear priorities. You get a plan, not a pile of jargon.',
    visual: 'web-azzan',
    href: ROUTES.contact,
    cta: 'Ask for an Audit',
  },
  {
    number: '02',
    title: 'On-Page SEO',
    text: 'Titles, headings, descriptions and copy tuned to the words your customers use, in Arabic and in English. Every page gets one clear job to do.',
    visual: 'web-cheese-cloud',
    href: webHref,
    cta: 'See Web Design',
  },
  {
    number: '03',
    title: 'Technical SEO',
    text: 'Pages that load fast, work on a phone and follow a structure search engines can read. We build it in from the first page, or fix it on the site you already have.',
    visual: 'web-azzan',
    href: webHref,
    cta: 'See Web Design',
  },
  {
    number: '04',
    title: 'Content Marketing',
    text: 'Articles, pages and captions that answer what people are searching for. Written for readers first, so they can rank and still sound like you.',
    visual: 'social-media',
    href: contentHref,
    cta: 'See Content Creation',
  },
  {
    number: '05',
    title: 'Link Building',
    text: 'Listings, directories and mentions from places that matter in Oman. Earned through real work and real relationships, never bought in bulk.',
    visual: 'photography',
    href: ROUTES.contact,
    cta: 'Talk to Us',
  },
];

/** The two website projects, plus the content work that feeds search. */
const SEO_WORK = ['azzan-al-sabari-website', 'cheese-cloud-website', 'social-media-management']
  .map((slug) => WORK.find((item) => item.slug === slug))
  .filter((item): item is (typeof WORK)[number] => Boolean(item));

/** Discovery, analysis, creation and delivery, as they apply to search. */
const SEO_PROCESS = [
  {
    step: 'Step 01',
    title: 'Discovery & Audit',
    text: 'A discovery call, then a close look at your site, your competitors and what people in Oman search for.',
  },
  {
    step: 'Step 02',
    title: 'Keyword & Content Plan',
    text: 'We choose the Arabic and English keywords worth going after and match each one to a page.',
  },
  {
    step: 'Step 03',
    title: 'Create, Deliver, Refine',
    text: 'We fix, write and publish on time, then keep refining with what the numbers tell us.',
  },
];

const SEO_FAQS = [
  {
    question: 'How long does SEO take to work?',
    answer:
      'Months, not days. Search engines need time to read your changes and to trust your pages, so expect steady progress over several months rather than a jump overnight. We will not promise you a position or a date. We will show you what is moving, every month.',
  },
  {
    question: 'Do you research Arabic keywords as well as English?',
    answer:
      'Yes. People in Oman search in both languages, often for the same thing in very different words. We research each language on its own and write for both, so your Arabic pages are not just a translation of the English ones.',
    example: { en: 'best café in Muscat', ar: 'أفضل كافيه في مسقط' },
  },
  {
    question: 'Do I need a new website for SEO?',
    answer:
      'Not always. If your current site is sound, we improve what is there. If it is slow, awkward on a phone or hard to update, a rebuild is often the quicker route. We will tell you honestly which one it is after the audit.',
  },
  {
    question: 'What do you report on?',
    answer:
      'A plain-language review each month: the searches bringing people to your site, how your pages are doing for the keywords we agreed, what we published or fixed, and what comes next. No jargon and no vanity numbers.',
  },
  {
    question: 'How much does SEO cost?',
    answer:
      'It depends on your site, your market and how much content you need, so we quote after the discovery call. SEO can be part of a website project, a content plan, or a part-time or full-time engagement.',
  },
];

/** What people tend to look for in each sector we work with. */
const SECTOR_SEARCHES: Record<(typeof CLIENTS)[number]['sector'], string> = {
  'Food & Hospitality': 'Menus, tables, delivery',
  'Beauty & Wellness': 'Bookings near me',
  'Finance & Corporate': 'Expertise and trust',
  'Retail & Lifestyle': 'Products and prices',
};

type Sector = (typeof CLIENTS)[number]['sector'];

/** Listed in the order above, and only while a client on the sheet belongs to it. */
const SECTORS = (Object.keys(SECTOR_SEARCHES) as Sector[]).filter((sector) =>
  CLIENTS.some((client) => client.sector === sector),
);

export default function Page() {
  return (
    <SiteShell headerVariant="one" footerVariant="cta">
      {/* Hero Section Start */}
      <section className="hero-section-2 hero-2 bg-cover">
        <div className="hero-1-bg-stack" aria-hidden="true">
          <div className="hero-1-bg" style={{ backgroundImage: "url('/images/banner/hero-bg-1-1.jpg')" }}></div>
          <div className="hero-1-bg" style={{ backgroundImage: "url('/images/banner/hero-bg-2-1.png')" }}></div>
        </div>
        <div className="line-shape-animation cus-z-1 first w-100 h-100 d-flex flex-wrap">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div className="roket-shape float-bob-y">
          <img src="/images/icons/roket2-1.png" alt="" />
        </div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title wow fadeInUp" data-wow-delay=".3s">
              Get Found When Oman
              <span> Goes Searching</span>
            </h1>
            <div className="hero-items wow fadeInUp" data-wow-delay=".5s">
              <div className="hero-info">
                <div className="ratting-top">
                  <span>{STATS.brands} </span>
                  <div className="star">
                    <div className="text">
                      brands we have
                      <br />
                      worked with
                    </div>
                  </div>
                </div>
              </div>
              <div className="content">
                <div className="hero-text">
                  Quality means little if nobody can find you. We make sure your website shows up when people in Oman search, in Arabic and in English.
                </div>
                <a href={ROUTES.contact} className="btn-style-one">
                  <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                  <span className="btn-title">Talk to Us</span>
                  <span className="btn-arrow-right"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section Start */}
      <section className="about-section-2 fix section-padding">
        <div className="about-light">
          <img src="/images/icons/about-light-2-1.png" alt="" />
        </div>
        <div className="about-vec tm-gsap-animate-circle">
          <img src="/images/icons/about-object-2-1.png" alt="" />
        </div>
        <div className="container">
          <div className="about-items-2">
            <h2 className="title title tx-title sec_title  tm-itm-title tm-itm-anim">
              A website works 24/7, but only if people can find it. We build search into your site and your content, so the right customers in Oman land on you, not on someone else.
            </h2>
            <div className="about-btn wow fadeInUp">
              <a href={webHref} className="btn-style-one">
                <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                <span className="btn-title">See Web Design</span>
                <span className="btn-arrow-right"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
              </a>
            </div>
            <div className="about-thumb wow fadeInUp" data-wow-delay=".3s">
              <img src={workImage('social-media', '1320x458')} alt="Social pages and content managed by Just Advertise" />
            </div>
          </div>
        </div>
      </section>

      {/* Service Section Start */}
      <div className="service-section-2 section-padding bg-cover" style={{ backgroundImage: "url('/images/background/service-bg-2-1.jpg')" }}>
        <div className="container">
          <div className="sec-title text-center text-lg-start">
            <div className="row g-4 justify-content-between align-items-end">
              <div className="col-xl-7 col-lg-7">
                <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                  <img src="/images/icons/star.png" alt="img" />
                  What We Do
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  Five Ways We Help
                  <span>People Find You</span>
                </h2>
              </div>
              <div className="col-xl-5 col-lg-5 wow fadeInUp" data-wow-delay=".3s">
                <div className="sercice-top-text text-end">
                  <div className="top-text">
                    Search is part of our web design and content work, not a separate add-on.
                  </div>
                  <a href={ROUTES.services} className="btn-style-one">
                    <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                    <span className="btn-title">View All Services</span>
                    <span className="btn-arrow-right"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="service-hover-box-item">
            <div className="service-line"></div>
            <div className="row">
              <div className="col-xl-6 col-lg-6 wow fadeInUp" data-wow-delay=".3s">
                {SEO_SERVICES.map((item, i) => (
                  <div className="service-block-two" key={item.number}>
                    <div className={i === 0 ? 'inner-box active' : 'inner-box'} data-index={i + 1}>
                      <h4 className="title">
                        <a href={item.href}>
                          <span className="number">{item.number}</span> {item.title}
                        </a>
                      </h4>
                      <a href={item.href} className="arrow-icon" aria-label={item.cta}>
                        <i className="fa-solid fa-arrow-right"></i>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
              <div className="col-xl-6 col-lg-6 wow fadeInUp" data-wow-delay=".5s">
                <div className="service-hover-image">
                  {SEO_SERVICES.map((item, i) => {
                    const image = workImage(item.visual, '536x630');
                    return (
                      <div className={i === 0 ? 'image-box active' : 'image-box'} data-index={i + 1} key={item.number}>
                        <div className="image">
                          <img src={image} alt={item.title} className="hover-img" />
                          <img src={image} alt="" className="hover-img" />
                        </div>
                        <div className="content-box">
                          <div className="text">{item.text}</div>
                          <a href={item.href} className="link-btn">
                            {item.cta}
                            <svg width="19" height="16" viewBox="0 0 19 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M0 8.00008L15 8.00008M18.3361 8.01939C15.2241 7.82927 9 9.16017 9 16.0048M18.3361 7.98545C15.2241 8.17558 9 6.84467 9 0" stroke="#8B5CF6" strokeWidth="1.5" />
                            </svg>
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Project Section Start */}
      <section className="project-section-2 fix tm-project-area section-padding">
        <div className="container">
          <div className="sec-title text-center">
            <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
              <img src="/images/icons/star.png" alt="img" />
              Our Work
            </span>
            <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
              Real Work for <br /> <span>Real Brands in Oman</span>
            </h2>
          </div>
          <div className="des-portfolio-wrap">
            {SEO_WORK.map((item) => (
              <div className="project-block-two des-portfolio-panel" key={item.slug}>
                <div className="inner-block">
                  <div className="image-block">
                    <img src={workImage(item.visual, '1320x550')} alt={`${item.title}: ${item.client}`} />
                  </div>
                  <div className="content-block">
                    <h4 className="title">
                      <a href={ROUTES.portfolio}>{item.title}</a>
                    </h4>
                    <div className="tag-items">
                      <a href={ROUTES.portfolio} className="tag-text">{item.tags[0]}</a>
                      <span className="dot"></span>
                      <a href={ROUTES.portfolio} className="tag-text">{item.tags[1]}</a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Process Section */}
      <section className="work-process-section-2">
        <div className="work-process-light">
          <img src="/images/icons/work-process-light-2-1.png" alt="" />
        </div>
        <div className="work-process-vec tm-gsap-animate-circle">
          <img src="/images/icons/work-process-vec2-1.png" alt="" />
        </div>
        <div className="work-process-inner-2 section-padding bg-cover" style={{ backgroundImage: "url('/images/background/work-process-bg-2-1.jpg')" }}>
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-xl-8 col-lg-10">
                <div className="sec-title text-center">
                  <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                    <img src="/images/icons/star.png" alt="img" />
                    Working Process
                  </span>
                  <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                    A Clear Plan for Search,
                    <span className="d-md-block">One Step at a Time</span>
                  </h2>
                </div>
              </div>
            </div>
            <div className="line"></div>
            <div className="row">
              {SEO_PROCESS.map((step, i) => (
                <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay={DELAYS[i % DELAYS.length]} key={step.step}>
                  <div className="working-block-two">
                    <div className="step-btn">
                      {step.step}
                    </div>
                    <div className="inner-block">
                      <div className="icon-box">
                        <img src="/images/icons/process-icon-2-1.png" alt="" />
                      </div>
                      <div className="dot"></div>
                      <h4 className="title">
                        {step.title}
                      </h4>
                      <div className="text">
                        {step.text}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="how-it-client-wrapper wow fadeInUp" data-wow-delay=".3s">
              <div className="client-info">
                <h5 className="info-title">
                  Good work deserves to be found. Let&rsquo;s see where your site stands today.
                </h5>
              </div>
              <div className="clieng-btn">
                <div className="floower-shape">
                  <img src="/images/resource/shape-2-1.png" alt="" />
                </div>
                <a href={ROUTES.contact} className="btn-style-one">
                  <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                  <span className="btn-title">Get in Touch</span>
                  <span className="btn-arrow-right"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section Start */}
      <section className="feature-section section-padding">
        <div className="container">
          <div className="row g-4">
            <div className="col-xl-6 col-lg-6 wow fadeInUp" data-wow-delay=".2s">
              <div className="feature-box-style1 style-2">
                <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                  <img src="/images/icons/star.png" alt="img" />
                  What You Get
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  Local Search for Oman Businesses, Built for <span>Steady Growth</span>
                </h2>
                <div className="feature-button">
                  <a href={ROUTES.contact} className="btn-style-one mt-0 wow fadeInUp" data-wow-delay=".8s">
                    <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                    <span className="btn-title">Get in Touch</span>
                    <span className="btn-arrow-right"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                  </a>
                </div>
              </div>
            </div>
            <div className="col-xl-6 col-lg-6 wow fadeInUp" data-wow-delay=".4s">
              <div className="feature-box-style2 style-2">
                <div className="image">
                  <img src="/images/resource/object4.png" alt="" />
                </div>
                <div className="content">
                  <h4 className="title font-weight-500">
                    Keyword Research
                    <span className="d-block">in Arabic and English</span>
                  </h4>
                  <div className="text">
                    We find the words people in Oman actually type, in both languages, and build your pages around them. No guessing, no keyword stuffing.
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-8 col-lg-7 wow fadeInUp" data-wow-delay=".8s">
              <div className="feature-box-style3 style-2 fix">
                <div className="row align-items-center">
                  <div className="col-md-6 d-none d-xl-block">
                    <div className="image2 ja-feature-photo">
                      <img src={workImage('social-media', '342x476')} alt="Content planned and produced by Just Advertise" />
                    </div>
                  </div>
                  <div className="col-xl-6">
                    <div className="content content-style-2">
                      <h4 className="title font-weight-500 split-text split-in-right">
                        Content That Ranks and Reads Well
                      </h4>
                      <div className="text wow fadeInUp" data-wow-delay=".3s">
                        Pages and articles that answer real questions from real customers. Written for people first, with search engines kept in mind from the first line.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-5 wow fadeInUp" data-wow-delay=".6s">
              <div className="feature-box-style4">
                <div className="image">
                  <img src="/images/resource/object5.png" alt="" />
                </div>
                <div className="content">
                  <h4 className="title">
                    Reporting in Plain Words
                  </h4>
                  <div className="text">
                    A monthly look at what people searched, how your pages did and what comes next.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Faq Section Start */}
      <section className="faq-section-2">
        <div className="faq-light">
          <img src="/images/icons/faq-light-2-1.png" alt="" />
        </div>
        <div className="faq-light2">
          <img src="/images/icons/faq-light-2-2.png" alt="" />
        </div>
        <div className="faq-vec tm-gsap-animate-circle">
          <img src="/images/icons/faq-vec-2-1.png" alt="" />
        </div>
        <div className="faq-vec2 tm-gsap-animate-circle">
          <img src="/images/icons/faq-vec-2-2.png" alt="" />
        </div>
        <div className="faq-inner-2 fix section-padding bg-cover" style={{ backgroundImage: "url('/images/background/faq-bg-2-1.jpg')" }}>
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-9">
                <div className="sec-title text-center mb-60">
                  <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                    <img src="/images/icons/star.png" alt="img" />
                    Faqs
                  </span>
                  <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                    Questions About Search? <br />
                    <span> Straight Answers Here</span>
                  </h2>
                </div>
              </div>
            </div>
            <div className="row justify-content-center">
              <div className="col-lg-10 wow fadeInUp" data-wow-delay=".3s">
                {SEO_FAQS.map((faq, i) => (
                  <div className={i === 0 ? 'faq-block-two active' : 'faq-block-two'} key={faq.question}>
                    <div className="title-box">
                      <div className="content">
                        <span className="number">{String(i + 1).padStart(2, '0')}</span>
                        <div className="line"></div>
                        <h5 className="title">{faq.question}</h5>
                      </div>
                      <span className="icon"><i className="fa-sharp fa-solid fa-plus"></i></span>
                    </div>
                    <div className={i === 0 ? 'content-box show' : 'content-box'}>
                      <div className="inner">
                        <div className="text">
                          {faq.answer}
                          {faq.example && (
                            <>
                              {' '}One customer types &ldquo;{faq.example.en}&rdquo;. Another types{' '}
                              <span className="ja-ar" lang="ar">{faq.example.ar}</span>. Both should find you.
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section Start */}
      <section className="pricing-section-2 fix section-padding">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="sec-title text-center">
                <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                  <img src="/images/icons/star.png" alt="img" />
                  How We Work Together
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  Pick the Way of Working <br />
                  <span> That Fits Your Business</span>
                </h2>
              </div>
            </div>
          </div>
          <div className="row">
            {ENGAGEMENTS.map((plan, i) => (
              <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay={DELAYS[i % DELAYS.length]} key={plan.name}>
                <div className={plan.badge ? 'pricing-block style-2' : 'pricing-block'}>
                  <div className="inner-box">
                    {plan.badge && <div className="recommend">{plan.badge}</div>}
                    <div className="pricing-header">
                      <h6 className="sub-title">
                        {plan.name}
                      </h6>
                      <h2 className="price ja-plan-summary">
                        {plan.summary}
                      </h2>
                      <p className="ja-plan-best">Best for: {plan.bestFor}</p>
                      <div className="pricing-flower">
                        <img src="/images/icons/pricing-flower-2-1.png" alt="" />
                      </div>
                    </div>
                    <ul className="pricing-list">
                      {plan.includes.map((line) => (
                        <li key={line}><img src="/images/icons/check-2-1.png" alt="" />{line}</li>
                      ))}
                    </ul>
                    <div className="pricing-button">
                      <a href={ROUTES.contact} className="pricing-btn">
                        Get a quote
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section Start: renders only once real client quotes exist */}
      {TESTIMONIALS.length > 0 && (
        <section className="testimonial-section-2">
          <div className="testimonial-inner-2 section-padding bg-cover" style={{ backgroundImage: "url(/images/background/testimonial-bg-2-1.jpg)" }}>
            <div className="container">
              <div className="row justify-content-center">
                <div className="col-xxl-6 col-xl-7 col-lg-8">
                  <div className="sec-title text-center mb-30">
                    <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                      <img src="/images/icons/star.png" alt="img" />
                      Testimonial
                    </span>
                    <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                      What Our Clients <span>Say About Us</span>
                    </h2>
                  </div>
                </div>
              </div>
              <div className="row justify-content-center align-items-center">
                <div className="col-xl-2 d-none d-xl-block">
                  <button className="array-prev" aria-label="Previous"><i className="fas fa-long-arrow-left"></i></button>
                </div>
                <div className="col-xl-8">
                  <div className="swiper testimonial-slider-2">
                    <div className="swiper-wrapper">
                      {TESTIMONIALS.map((testimonial) => (
                        <div className="swiper-slide" key={testimonial.name}>
                          <div className="testimonial-block-two">
                            <div className="inner-box">
                              <div className="quote-icon">
                                <img src="/images/icons/quote-icon-2-1.png" alt="" />
                              </div>
                              <div className="text">
                                {testimonial.quote}
                              </div>
                              <div className="author-info">
                                <div className="info">
                                  <h6 className="name">{testimonial.name}</h6>
                                  <div className="designation">{testimonial.title}</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="swiper-dot text-center mt-5">
                      <div className="dot"></div>
                    </div>
                  </div>
                </div>
                <div className="col-xl-2 text-end d-none d-xl-block">
                  <button className="array-next" aria-label="Next"><i className="fas fa-long-arrow-right"></i></button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Industries Section Start (the template's award list, made truthful) */}
      <section className="award-section-2 section-padding">
        <div className="award-light">
          <img src="/images/icons/award-light-2-1.png" alt="" />
        </div>
        <div className="award-vec tm-gsap-animate-circle">
          <img src="/images/icons/award-vec-2-1.png" alt="" />
        </div>
        <div className="container">
          <div className="sec-title mb-60 text-center text-lg-start">
            <div className="row g-4 justify-content-between align-items-end">
              <div className="col-xl-6 col-lg-8">
                <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                  <img src="/images/icons/star.png" alt="img" />
                  Industries
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  Every Sector Gets
                  <span>Searched Differently</span>
                </h2>
              </div>
              <div className="col-xl-4">
                <div className="text">
                  We have worked with {STATS.brands} brands in Oman, from restaurants to law firms. People look for each one in their own way, so a keyword plan is never copy and paste.
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-xl-3 col-lg-4 wow fadeInUp" data-wow-delay=".3s">
              <div className="award-image1 ja-rounded-photo">
                <img src={workImage('photography', '281x508')} alt="Food, lifestyle and event photography by Just Advertise" />
              </div>
            </div>
            <div className="col-xl-9 col-lg-8 mt-4 mt-lg-0 wow fadeInUp" data-wow-delay=".5s">
              <div className="award-block-two">
                {SECTORS.map((sector, i) => (
                  <div className="list-item" key={sector}>
                    <div className="content-box">
                      <div className="title-box">
                        <div className="year">
                          {String(i + 1).padStart(2, '0')}
                        </div>
                        <h5 className="title">
                          {sector}
                        </h5>
                      </div>
                      <div className="right-text">
                        <div className="text">
                          {SECTOR_SEARCHES[sector]}
                        </div>
                        <a href={ROUTES.portfolio} className="arrow-icon" aria-label={`See our work in ${sector}`}>
                          <img src="/images/icons/arrow.png" alt="" />
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News Section Start */}
      <section className="news-section-3 fix section-padding">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-6 col-lg-8">
              <div className="sec-title text-center">
                <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                  <img src="/images/icons/star.png" alt="img" />
                  Insights
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  Ideas for Brands That
                  <span>Want to Be Noticed</span>
                </h2>
              </div>
            </div>
          </div>
          <InsightCards />
        </div>
      </section>
    </SiteShell>
  );
}
