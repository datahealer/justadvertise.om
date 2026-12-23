import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import ContactForm from '@/components/ContactForm';
import InsightCards from '@/components/sections/InsightCards';
import TeamCards from '@/components/sections/TeamCards';
import { CLIENTS } from '@/lib/data/clients';
import { TESTIMONIALS } from '@/lib/data/people';
import { ENGAGEMENTS, SITE, STATS } from '@/lib/data/site';
import { WORK, type WorkItem, workImage } from '@/lib/data/work';
import { ROUTES } from '@/lib/routes';

export const metadata: Metadata = {
  title: 'Web Design & Development | Just Advertise',
  description:
    'Websites and online stores for businesses in Oman: designed, built for search and looked after by Just Advertise, in Arabic and English.',
};

/** The web offer, from the company profile (#WebDesign #Development #SEO #Keywords #Ecommerce). */
const WEB_SERVICES = [
  {
    title: 'Web Design',
    text: 'Look, layout and user experience',
    points: ['Page Layouts', 'Brand Styling', 'Mobile Views'],
    image: workImage('web-azzan', '391x202'),
    href: ROUTES.contact,
  },
  {
    title: 'Development',
    text: 'Built to work on every screen',
    points: ['Responsive Build', 'Arabic & English', 'Fast Loading'],
    image: workImage('web-cheese-cloud', '391x202'),
    href: ROUTES.contact,
  },
  {
    title: 'E-commerce Stores',
    text: 'Online stores made to sell',
    points: ['Product Pages', 'Online Ordering', 'Store Setup'],
    image: workImage('web-cheese-cloud', '391x202'),
    href: ROUTES.contact,
  },
  {
    title: 'SEO & Keywords',
    text: 'Made to be found on search',
    points: ['Keyword Research', 'Page Structure', 'Search-ready Copy'],
    image: workImage('web-azzan', '391x202'),
    href: ROUTES.seo,
  },
  {
    title: 'Care & Maintenance',
    text: 'Looked after once it is live',
    points: ['Content Updates', 'Fixes & Changes', 'Ongoing Support'],
    image: workImage('web-cheese-cloud', '391x202'),
    href: ROUTES.contact,
  },
];

const WEB_LINES = ['Web Design', 'Development', 'Online Stores', 'SEO & Keywords', 'Works 24/7'];

/** Discovery, Analysis, Creation, Delivery, as they apply to a website build. */
const WEB_PROCESS = [
  {
    title: 'Discover & Analyse',
    short: 'A discovery call about your business, your customers and your goals.',
    long: 'We get to know your brand, study your audience and your competitors, and agree what the website has to do for you.',
  },
  {
    title: 'Plan & Design',
    short: 'The pages, the content plan and a design that carries your brand.',
    long: 'We map the pages, plan the content in Arabic and English, and design until it looks like you. Scope and timeline are agreed here.',
  },
  {
    title: 'Build & Test',
    short: 'Built for every screen, with search engines in mind from page one.',
    long: 'The design becomes a working website or online store. We build for phones and desktops, and test it before anything goes live.',
  },
  {
    title: 'Launch & Support',
    short: 'We go live, hand over, and stay on to keep the site looked after.',
    long: 'We launch and walk you through your new site. After that we are still here for updates and maintenance, for as long as you need.',
  },
];

const WEB_FAQS = [
  {
    question: 'How long does a website take?',
    answer:
      'It depends on the scope. A few pages come together faster than a full online store. We agree the timeline with you in the plan, before any work starts, and keep you posted along the way.',
  },
  {
    question: 'Can I update the website myself?',
    answer:
      'Tell us on the discovery call how hands-on you want to be and we plan the build around it. Handover and guidance are part of every project. If you would rather not touch it, we can look after updates for you.',
  },
  {
    question: 'Can my website be in Arabic and English?',
    answer:
      'Yes. We design and write for both, so each language reads as if the site was made for it. We can go further when your audience needs it: the website we built for Azzan Al Sabari Advocates runs in four languages.',
  },
  {
    question: 'Can you build an online store and set up payments?',
    answer:
      'Yes. We design and launch online stores for Omani businesses, such as the ordering website we built for Cheese Cloud. Payment and delivery options depend on how you sell, so we advise on the right setup while planning.',
  },
  {
    question: 'Do you handle hosting and maintenance?',
    answer:
      'Maintenance is part of the service. We look after websites once they are live, so updates and fixes do not land on your desk. Hosting and domain needs differ from site to site, so we go through the options with you in the plan.',
  },
  {
    question: 'Is SEO included in the build?',
    answer:
      'Yes. Every site is built with search engines in mind from the first page: a clear structure, the right keywords and content people actually look for. If you want to keep climbing after launch, we carry on with content and SEO.',
  },
];

/** Real web work first, then the branding that often comes with it. */
const WEB_WORK = [
  ...WORK.filter((work) => work.category === 'Web'),
  ...WORK.filter((work) => work.category === 'Branding'),
];
const WORK_LEFT = WEB_WORK.filter((_, i) => i % 2 === 0);
const WORK_RIGHT = WEB_WORK.filter((_, i) => i % 2 === 1);

const ENGAGEMENT_IMAGES = [
  workImage('web-azzan', '232x378'),
  workImage('web-cheese-cloud', '232x378'),
  workImage('brand-azzan', '232x378'),
];

const DELAYS = ['.2s', '.4s', '.6s', '.8s', '.9s'];

function WorkCard({ work, innerClass, delay }: { work: WorkItem; innerClass: string; delay: string }) {
  const image = workImage(work.visual, '750x570');
  return (
    <div className="project-block-three wow fadeInUp" data-wow-delay={delay}>
      <div className={innerClass}>
        <div className="image-block">
          <img className="hover-img " src={image} alt={`${work.title}: ${work.client}`} />
          <img className="hover-img " src={image} alt="" />
          <div className="tag-items">
            {work.tags.map((tag) => (
              <a href={ROUTES.portfolio} key={tag}>{tag}</a>
            ))}
          </div>
        </div>
        <div className="content-block">
          <div className="text">
            {work.client}
          </div>
          <h4 className="title">
            <a href={ROUTES.portfolio}>{work.title}</a>
          </h4>
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  const hasTestimonials = TESTIMONIALS.length > 0;

  return (
    <SiteShell headerVariant="two" footerVariant="cta">
      {/* Hero Section Start */}
      <section className="hero-section-3">
        <div className="hero-3 bg-cover">
          <div className="hero-1-bg-stack" aria-hidden="true">
            <div className="hero-1-bg" style={{ backgroundImage: "url('/images/background/hero-bg-3-1.jpg')" }}></div>
            <div className="hero-1-bg" style={{ backgroundImage: "url('/images/banner/hero-bg4-1.png')" }}></div>
          </div>
          <div className="email-items">
            <img src="/images/icons/line.png" alt="" />
            <a href={SITE.emailHref}>{SITE.email}</a>
          </div>
          <div className="social-icon-items">
            <div className="line"></div>
            <span>FOLLOW US -</span>
            <div className="social-icon">
              <a href={SITE.instagramHref} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i className="fa-brands fa-instagram"></i></a>
              <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><i className="fa-brands fa-whatsapp"></i></a>
            </div>
          </div>
          <div className="container">
            <div className="row g-4 align-items-end">
              <div className="col-xl-8 col-lg-7">
                <h1 className="hero-title char-animation">
                  A Website That Works For You <br />
                  <span className="icon"><img src="/images/icons/hero-icon.png" alt="" /></span>
                  24/7
                  <span className="line-ani">
                    <svg width="283" height="26" viewBox="0 0 283 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M281.958 9.28669C287.808 -5.23407 75.0931 -2.10704 2.45282 14.3507C-1.44547 14.8817 -0.444281 17.216 3.67979 16.6863C104.169 5.89575 175.017 4.9921 240.034 6.76138C334.735 9.62295 123.022 14.9105 110.28 21.2919C107.951 22.4583 106.638 25.9244 114.939 25.4909C195.707 18.049 277.839 19.5104 281.958 9.28669Z" fill="#8B5CF6" />
                    </svg>
                  </span>
                </h1>
              </div>
              <div className="col-xl-4 col-lg-5">
                <div className="hero-content">
                  <div className="hero-vec d-none d-lg-block">
                    <img className="tm-gsap-animate-circle" src="/images/resource/hero-vec-3-1.png" alt="" />
                  </div>
                  <div className="hero-list wow fadeInUp" data-wow-delay=".3s">
                    <a href={ROUTES.portfolio}>
                      Web Design
                    </a>
                    <a href={ROUTES.portfolio}>
                      Online Stores
                    </a>
                  </div>
                  <div className="text wow fadeInUp" data-wow-delay=".5s">
                    Just Advertise designs, builds and looks after websites and online stores for businesses in Oman, in Arabic and English.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="hero-image wow fadeInUp" data-wow-delay=".5s">
            <a href={ROUTES.contact} className="circle-box">
              <span className="">
                get <i className="fa-sharp fa-regular fa-arrow-up-right"></i>  <span className="d-block">started</span>
              </span>
            </a>
            <img src={workImage('web-cheese-cloud', '1460x622')} alt="The Cheese Cloud website, designed and built by Just Advertise" />
          </div>
        </div>
      </section>

      {/* Brand Section Start */}
      <div className="brand-section-3 section-padding">
        <div className="brand-light">
          <img src="/images/icons/brand-light-3-1.png" alt="" />
        </div>
        <div className="brand-vec tm-gsap-animate-circle">
          <img src="/images/icons/brand-vec-3-1.png" alt="" />
        </div>
        <div className="container">
          <div className="brand-text char-animation">
            <span className="line"></span>
            Trusted by {STATS.brands} brands across Oman
            <span className="line2"></span>
          </div>
          <div className="swiper brand-slider-3 ja-brand-row">
            <div className="swiper-wrapper">
              {CLIENTS.map((client) => (
                <div className="swiper-slide" key={client.name}>
                  <div className="brand-box-2">
                    <span className="brand-img-1">
                      <img src={client.logo} alt={client.name} />
                    </span>
                    <span className="brand-img-1">
                      <img src={client.logo} alt="" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* About Section Start */}
      <section className="about-section-3 section-padding pt-0">
        <div className="about-arrow">
          <img src="/images/icons/about-arrow-3-1.png" alt="" />
        </div>
        <div className="container">
          <div className="row sec-title">
            <div className="col-lg-3">
              <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                <img src="/images/icons/star.png" alt="" />
                Who We Are
              </span>
            </div>
            <div className="col-lg-8">
              <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                We design, build and look after websites and online stores for brands <span> ready to be found</span>
              </h2>
            </div>
          </div>
          <div className="row">
            <div className="col-xl-8">
              <div className="about-items-3">
                <div className="about-light d-none d-xl-block">
                  <img src="/images/icons/about-light-3-1.png" alt="" />
                </div>
                <div className="thumb-1 wow fadeInUp" data-wow-delay=".3s">
                  <img src={workImage('web-azzan', '446x518')} alt="The Azzan Al Sabari law firm website, built by Just Advertise" />
                </div>
                <div className="about-content-3 wow fadeInUp" data-wow-delay=".5s">
                  <h3 className="count-box"><span className="count-text" data-speed="3000" data-stop="2">0</span></h3>
                  <div className="text">
                    Languages as standard. We design and write for Arabic and English.
                  </div>
                  <ul className="about-list">
                    <li>
                      Design that carries your brand
                    </li>
                    <li>
                      Built to work on any screen
                    </li>
                    <li>
                      Structured for search engines
                    </li>
                    <li>
                      Looked after once it is live
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-8 wow fadeInUp" data-wow-delay=".7s">
              <div className="about-icon-box-3">
                <div className="icon-box-1">
                  <div className="icon">
                    <img src="/images/icons/about-icon3-1.png" alt="" />
                  </div>
                  <div className="content">
                    <h4 className="title">
                      Arabic & English
                    </h4>
                    <div className="text">
                      One site, both audiences. Copy and layout made for each language.
                    </div>
                  </div>
                </div>
                <div className="icon-box-1 bb-none">
                  <div className="icon">
                    <img src="/images/icons/about-icon3-2.png" alt="" />
                  </div>
                  <div className="content">
                    <h4 className="title">
                      Built for Search
                    </h4>
                    <div className="text">
                      Clear structure and the right keywords, in place from the first page.
                    </div>
                  </div>
                </div>
                <a href={ROUTES.about} className="btn-style-one">
                  <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                  <span className="btn-title">Discover More</span>
                  <span className="btn-arrow-right"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Section Start */}
      <section className="service-section-3 section-padding pt-0">
        <div className="service-light">
          <img src="/images/resource/service-light-3-1.png" alt="" />
        </div>
        <div className="service-inner-3 section-padding bg-cover" style={{ backgroundImage: "url('/images/background/service-bg-3-1.jpg')" }}>
          <div className="service-vec tm-gsap-animate-circle d-none d-xxl-block">
            <img src="/images/resource/service-vec-3-1.png" alt="" />
          </div>
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-xl-8 col-lg-9">
                <div className="sec-title text-center mb-60">
                  <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                    <img src="/images/icons/star.png" alt="" />
                    What We Build
                  </span>
                  <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                    Everything Your Website Needs, Under <span>One Roof</span>
                  </h2>
                </div>
              </div>
            </div>
            {WEB_SERVICES.map((service, i) => {
              const innerClass =
                i === 1 ? 'inner-box active' : i === WEB_SERVICES.length - 1 ? 'inner-box bb-bottom-add' : 'inner-box';
              return (
                <div className="service-block-three wow fadeInUp" data-wow-delay={DELAYS[i % DELAYS.length]} key={service.title}>
                  <div className={innerClass}>
                    <div className="image-box"><a href={service.href}><img src={service.image} alt="" /></a></div>
                    <div className="content-box">
                      <div className="content">
                        <h4 className="title"><a href={service.href}>{service.title}</a></h4>
                        <div className="text">
                          {service.text}
                        </div>
                      </div>
                      <ul className="service-list-item">
                        {service.points.map((point) => (
                          <li key={point}>
                            {point}
                          </li>
                        ))}
                      </ul>
                      <div className="icon-box"><a href={service.href} aria-label={service.title}><i className="icon fa-regular fa-arrow-right"></i></a></div>
                    </div>
                  </div>
                </div>
              );
            })}
            <div className="service-button wow fadeInUp" data-wow-delay=".3s">
              <a href={ROUTES.services} className="btn-style-one">
                <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                <span className="btn-title">All Services</span>
                <span className="btn-arrow-right"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Section Start */}
      <div className="marquee-area2 section-padding pb-0">
        <div className="marquee-section style-2">
          <div className="marquee-two">
            {Array.from({ length: 5 }, (_, group) => (
              <div className="marquee-group" key={group} aria-hidden={group > 0}>
                {WEB_LINES.map((line) => (
                  <div className="text" key={line}><img src="/images/icons/star1-2.svg" alt="" />{line}</div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="marquee-section style-3">
          <div className="marquee-two">
            {Array.from({ length: 4 }, (_, group) => (
              <div className="marquee-group" key={group} aria-hidden="true">
                {WEB_LINES.map((line) => (
                  <div className="text" key={line}><img src="/images/icons/star1-1.svg" alt="" />{line}</div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Project Section Start */}
      <section className="project-section-3 section-padding">
        <div className="project-light">
          <img src="/images/icons/project-light3-1.png" alt="" />
        </div>
        <div className="container">
          <div className="row g-4 g-xl-5">
            <div className="col-lg-6 col-md-6">
              <div className="sec-title mb-0">
                <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                  <img src="/images/icons/star.png" alt="" />
                  Our Work
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  Websites and Brands We Have <span>Brought to Life</span>
                </h2>
              </div>
              {WORK_LEFT.map((work, i) => (
                <WorkCard
                  key={work.slug}
                  work={work}
                  innerClass={i === 0 ? 'inner-block' : 'inner-block style-height-2'}
                  delay=".5s"
                />
              ))}
            </div>
            <div className="col-lg-6 col-md-6">
              {WORK_RIGHT.map((work, i) => (
                <WorkCard
                  key={work.slug}
                  work={work}
                  innerClass={i === 0 ? 'inner-block top-margin-none' : 'inner-block style-height-2'}
                  delay={i === 0 ? '.3s' : '.5s'}
                />
              ))}
              <div className="project-button wt-hover-btn-wrapper text-center wow fadeInUp" data-wow-delay=".4s">
                <a href={ROUTES.portfolio} className="project-btn wt-hover-btn wt-hover-btn-item">
                  View All Work
                  <span className="d-block"><img src="/images/resource/arrow.png" alt="" /></span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Working Process Section Start */}
      <section className="work-process-section-3 hzAccordion-section">
        <div className="vec-shape tm-gsap-animate-circle d-none d-xxl-block">
          <img src="/images/icons/work-process-vec3-1.png" alt="" />
        </div>
        <div className="light-shape">
          <img src="/images/icons/work-process-light-3-1.png" alt="" />
        </div>
        <div className="work-process-inner-3 section-padding bg-cover" style={{ backgroundImage: "url(/images/background/work-process-bg-3-1.jpg)" }}>
          <div className="container">
            <div className="sec-title text-center">
              <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                <img src="/images/icons/star.png" alt="" />
                Working Process
              </span>
              <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                From First Call to Launch, <br /> One Clear <span>Step at a Time</span>
              </h2>
            </div>
            <div className="row">
              <div className="client-gallery-wraper">
                <div className="options">
                  {WEB_PROCESS.map((step, i) => {
                    const number = `0${i + 1}`;
                    return (
                      <div className={i === 0 ? 'option active wow fadeInUp' : 'option wow fadeInUp'} data-wow-delay={DELAYS[i % DELAYS.length]} key={step.title}>
                        <div className="client-content">
                          <div className="search-icon">
                            <div className="count"><span>.</span> {number}</div>
                          </div>
                          <div className="default-content">
                            <div>
                              <h4 className="title">{step.title}</h4>
                              <div className="text">{step.short}</div>
                            </div>
                          </div>
                          <div className="label">
                            <div className="info">
                              <div className="cont">
                                <div className="count"><span>.</span> {number}</div>
                                <div className="lg-count">{number}</div>
                                <h4 className="sub-title">{step.title}</h4>
                                <div className="text">
                                  {step.long}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section Start */}
      <section className="team-section-3 section-padding">
        <div className="container">
          <div className="sec-title text-center text-lg-start">
            <div className="row g-4 justify-content-between align-items-end">
              <div className="col-xl-7 col-lg-8">
                <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                  <img src="/images/icons/star.png" alt="" />
                  The Team
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  The People Behind
                  <span> Your Website</span>
                </h2>
              </div>
              <div className="col-xl-3 col-lg-4 wow fadeInUp" data-wow-delay=".3s">
                <div className="project-btn text-center text-lg-end">
                  <a href={ROUTES.team} className="btn-style-one">
                    <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                    <span className="btn-title">Meet the Team</span>
                    <span className="btn-arrow-right"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <TeamCards />
        </div>
      </section>

      {/* Ways To Work Section Start (was the template's awards list) */}
      <section className="award-section-3">
        <div className="award-light">
          <img src="/images/icons/award-light3-1.png" alt="" />
        </div>
        <div className="award-light2">
          <img src="/images/icons/award-light3-2.png" alt="" />
        </div>
        <div className="award-vec tm-gsap-animate-circle d-none d-xxl-block">
          <img src="/images/icons/award-vec-3-1.png" alt="" />
        </div>
        <div className="award-inner-3 section-padding bg-cover" style={{ backgroundImage: "url(/images/background/award-bg-3-1.jpg)" }}>
          <div className="container">
            <div className="sec-title text-center">
              <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                <img src="/images/icons/star.png" alt="" />
                How We Work Together
              </span>
              <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                A Plan Built Around  <br /> <span>Your Needs and Budget</span>
              </h2>
              <div className="text mt-3 wow fadeInUp">
                There is no price list. Every website is scoped and quoted after a discovery call, <br className="d-none d-md-block" /> and you choose how involved we stay once it is live.
              </div>
            </div>
            <div className="award-block-three ja-engagement-list wow fadeInUp">
              {ENGAGEMENTS.map((engagement, i) => (
                <div
                  className={i === 0 ? 'list-item border-add' : 'list-item wow fadeInUp'}
                  data-wow-delay={i === 0 ? undefined : DELAYS[(i - 1) % DELAYS.length]}
                  key={engagement.name}
                >
                  <div className="text-left-items">
                    <div className="text">{engagement.name}</div>
                    <h5 className="title">{engagement.summary}</h5>
                  </div>
                  <div className="text-2">0{i + 1}</div>
                  <div className="hover-image d-none d-md-block bg-cover" style={{ backgroundImage: `url('${ENGAGEMENT_IMAGES[i % ENGAGEMENT_IMAGES.length]}')` }}></div>
                </div>
              ))}
            </div>
            <div className="text-center mt-5 wow fadeInUp" data-wow-delay=".3s">
              <a href={ROUTES.contact} className="btn-style-one">
                <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                <span className="btn-title">Get a Quote</span>
                <span className="btn-arrow-right"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section Start: renders only once real client quotes exist */}
      {hasTestimonials && (
        <section className="testimonial-section-3 fix section-padding">
          <div className="testimonial-light1">
            <img src="/images/icons/testimonial-light3-1.png" alt="" />
          </div>
          <div className="testimonial-light2">
            <img src="/images/icons/testimonial-light3-2.png" alt="" />
          </div>
          <div className="container">
            <div className="sec-title">
              <div className="row g-4 justify-content-between align-items-end">
                <div className="col-xl-7 col-lg-8">
                  <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                    <img src="/images/icons/star.png" alt="" />
                    Testimonials
                  </span>
                  <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                    What Our Clients <br />
                    Say <span>About Us</span>
                  </h2>
                </div>
                <div className="col-xl-4 col-lg-5 wow fadeInUp" data-wow-delay=".3s">
                  <div className="client-top-items justify-content-start justify-content-xl-end">
                    <div className="text">
                      {STATS.brands} brands <br className="d-block" /> across Oman
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {['testimonial-slider-3', 'testimonial-slider-4'].map((slider) => (
            <div className={`swiper ${slider}`} key={slider}>
              <div className="swiper-wrapper gt-slide-transtion">
                {TESTIMONIALS.map((testimonial) => (
                  <div className="swiper-slide gt-brand-slide-element" key={testimonial.name}>
                    <div className="testimonial-block-three">
                      <div className="inner-box">
                        <div className="quote-icon">
                          <img src="/images/icons/quote-icon-3-1.png" alt="" />
                        </div>
                        <div className="text">
                          {testimonial.quote}
                        </div>
                        <div className="infu">
                          <div className="name-info">
                            <h5 className="name">{testimonial.name}</h5>
                            <span>{testimonial.title}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Faq Section Start */}
      <section className={hasTestimonials ? 'faq-section-3 section-padding pt-0' : 'faq-section-3 section-padding'}>
        <div className="faq-light">
          <img src="/images/icons/faq-light-3-1.png" alt="" />
        </div>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-7 col-lg-8">
              <div className="sec-title text-center">
                <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                  <img src="/images/icons/star.png" alt="" />
                  Faqs
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  Thinking About a New Website? Start With <span>These Answers</span>
                </h2>
              </div>
            </div>
          </div>
          <div className="row g-4">
            <div className="col-xl-5 col-lg-6 wow fadeInUp" data-wow-delay=".3s">
              <div className="faq-inner-items">
                <div className="content">
                  <h3 className="title">Get Answers</h3>
                  <div className="text">
                    Every website starts with a discovery call. Tell us what you need the site to do and we come back with a plan, a timeline and a quote.
                  </div>
                  <div className="icon-box">
                    <div className="icon">
                      <i className="fa-regular fa-check"></i>
                    </div>
                    <div className="icon-content">
                      <h6 className="icon-title">Tailored Quotes</h6>
                      <div className="text-2">
                        No price list. Your plan is built around your needs and budget.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-7 col-lg-6 wow fadeInUp" data-wow-delay=".5s">
              {WEB_FAQS.map((faq, i) => (
                <div className={i === 0 ? 'faq-block-one new-style-add active' : 'faq-block-one new-style-add'} key={faq.question}>
                  <div className="title-box">
                    <div className="content">
                      <h5 className="title">{faq.question}</h5>
                    </div>
                    <span className="icon"><i className="fa-sharp fa-solid fa-plus"></i></span>
                  </div>
                  <div className={i === 0 ? 'content-box show' : 'content-box'}>
                    <div className="inner">
                      <div className="text">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section Start */}
      <section className="contact-section-3">
        <div className="contact-light d-none d-xxl-block">
          <img src="/images/icons/contact-light-3-1.png" alt="" />
        </div>
        <div className="contact-inner-3 section-padding">
          <div className="contact-vec tm-gsap-animate-circle d-none d-xxl-block">
            <img src="/images/icons/contact-vec-3-1.png" alt="" />
          </div>
          <div className="container">
            <div className="row g-4">
              <div className="col-lg-6">
                <div className="sec-title mb-0">
                  <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                    <img src="/images/icons/star.png" alt="" />
                    Contact us
                  </span>
                  <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                    Your New Website <span>Starts Here</span>
                  </h2>
                  <div className="text wow fadeInUp" data-wow-delay=".3s">
                    Tell us about your business and what you need the site to do. We will reply with next steps and set up a discovery call.
                  </div>
                </div>
                <div className="contact-wrapper">
                  <div className="contact-widget wow fadeInUp" data-wow-delay="100ms" data-wow-duration="1500ms">
                    <div className="contact-badge">
                      <div className="conpany-logo"><img src="/images/logo/white-logo2.png" alt={SITE.name} width={135} height={70} /></div>
                      <h5 className="title">Book a Discovery Call</h5>
                    </div>
                    <div className="contact-social">
                      <h5 className="title">Follow Us</h5>
                      <div className="social-icons">
                        <a href={SITE.instagramHref} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i className="fa-brands fa-instagram"></i></a>
                        <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><i className="fa-brands fa-whatsapp"></i></a>
                      </div>
                    </div>
                  </div>
                  <div className="contact-info wow fadeInUp" data-wow-delay="200ms" data-wow-duration="1500ms">
                    <div className="info-list">
                      <div className="subtitle">Email</div>
                      <div className="title"><a href={SITE.emailHref}>{SITE.email}</a></div>
                    </div>
                    <div className="info-list">
                      <div className="subtitle">Phone / WhatsApp</div>
                      <div className="title"><a href={SITE.phoneHref}>{SITE.phone}</a></div>
                    </div>
                    <div className="info-list">
                      <div className="subtitle">Location</div>
                      <div className="title">{SITE.location}</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-column col-lg-6">
                {/* Contact Form */}
                <div className="contact-form3 wow fadeInUp" data-wow-delay="300ms" data-wow-duration="1500ms">
                  <ContactForm id="contact-form">
                    <div className="row">

                      <div className="form-group col-md-6">
                        <label htmlFor="name">Your Name <span className="color3">*</span></label>
                        <input type="text" id="name" name="name" placeholder="Your Name" required />
                      </div>

                      <div className="form-group col-md-6">
                        <label htmlFor="email">Email <span className="color3">*</span></label>
                        <input type="email" id="email" name="email" placeholder="Your Email" required />
                      </div>

                      <div className="form-group col-lg-12">
                        <label htmlFor="subject">Subject <span className="color3">*</span></label>
                        <input type="text" id="subject" name="subject" placeholder="New website, online store, redesign..." required />
                      </div>

                      <div className="form-group col-lg-12">
                        <label htmlFor="message">Message <span className="color3">*</span></label>
                        <textarea id="message" name="message" placeholder="Tell us about your business and what you need" rows={15} required></textarea>
                      </div>

                      <div className="form-group col-lg-12">
                        <div className="btn-box">
                          <button type="submit" className="btn-style-one">
                            <span className="btn-arrow-left">
                              <img src="/images/icons/right-arrow-1-2.png" alt="" />
                            </span>
                            <span className="btn-title">Send on WhatsApp</span>
                            <span className="btn-arrow-right">
                              <img src="/images/icons/right-arrow-1-2.png" alt="" />
                            </span>
                          </button>
                        </div>
                      </div>

                    </div>
                  </ContactForm>

                </div>
                {/* End Contact Form */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News Section Start */}
      <section className="news-section-3 fix section-padding">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-7 col-lg-8">
              <div className="sec-title text-center">
                <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                  <img src="/images/icons/star.png" alt="" />
                  Insights
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  Ideas Worth
                  <span> Stopping the Scroll For</span>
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
