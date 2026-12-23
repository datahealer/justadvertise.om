import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import { ROUTES } from '@/lib/routes';
import { SERVICES, serviceHref } from '@/lib/data/services';
import { BRAND_LINES, FAQS, SITE, STATS } from '@/lib/data/site';
import { TEAM } from '@/lib/data/people';
import { WORK, workImage } from '@/lib/data/work';

const FOUNDER = TEAM[0];
const FIRST_NAME = FOUNDER.name.split(' ')[0];

export const metadata: Metadata = {
  title: `${FOUNDER.name}, Founder | ${SITE.name}`,
  description: `${FOUNDER.name} is the founder of ${SITE.name}, a creative agency in Muscat working across branding, content and digital marketing.`,
};

/** Four pieces of work for the founder page grid. */
const SHOWCASE = WORK.slice(0, 4);
const MARQUEE_REPEAT = [0, 1, 2, 3, 4];
const TAG_STYLES = ['tag-box', 'tag-box bg-2', 'tag-box bg-3'];

export default function Page() {
  return (
    <SiteShell headerVariant="two" footerVariant="founder">
      {/* Hero Section Start */}
      <section className="hero-section hero-4 bg-cover">
        <div className="hero-1-bg-stack" aria-hidden="true">
          <div className="hero-1-bg" style={{ backgroundImage: "url('/images/banner/hero-bg4-1.png')" }}></div>
          <div className="hero-1-bg" style={{ backgroundImage: "url('/images/background/hero-bg-3-1.jpg')" }}></div>
        </div>
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-xl-7 col-lg-6 col-md-6">
              <div className="hero-content">
                <h1 className="hero-title char-animation">
                  <span>Meet</span>
                  {FIRST_NAME}
                </h1>
                <div className="hero-items wow fadeInUp" data-wow-delay=".3s">
                  <div className="thumb">
                    <img src="/images/team/brand-tile-191x224.jpg" alt="" />
                  </div>
                  <div className="content">
                    <div className="text">
                      {FOUNDER.name} is the founder of {SITE.name}, the Muscat creative agency behind the branding,
                      content and digital marketing of {STATS.brands} brands.
                    </div>
                    <div className="social-icon">
                      <a href={SITE.instagramHref} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                        <i className="fab fa-instagram"></i>
                      </a>
                      <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                        <i className="fab fa-whatsapp"></i>
                      </a>
                      <a href={SITE.emailHref} aria-label="Email">
                        <i className="fa fa-envelope"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-5 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".3s">
              <div className="hero-image">
                <img src="/images/team/brand-tile-667x667.jpg" alt={SITE.name} />
                <div className="shape1">
                  <img src="/images/banner/shape-1.png" alt="" />
                </div>
                <div className="shape2">
                  <img src="/images/banner/shape-2.png" alt="" />
                </div>
                <div className="shape3">
                  <img src="/images/banner/shape-3.png" alt="" />
                </div>
                <div className="shape4">
                  <img src="/images/banner/shape-4.png" alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="marquee-section4">
          <div className="marquee-two">
            {MARQUEE_REPEAT.map((group) => (
              <div className="marquee-group" key={group}>
                <div className="text">{SITE.descriptor}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section Start */}
      <section className="about-section-4 fix section-padding">
        <div className="about-vec tm-gsap-animate-circle d-none d-xxl-block">
          <img src="/images/icons/about-vec-4-1.png" alt="" />
        </div>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-10">
              <div className="sec-title text-center mb-0">
                <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                  <img src="/images/icons/star.png" alt="" />
                  About {FIRST_NAME}
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  Leading an agency built on one idea: every brand deserves marketing{' '}
                  <span>made for it</span>
                </h2>
              </div>
            </div>
          </div>
          <div className="about-inner-block-4">
            <div className="inner-counter wow fadeInUp" data-wow-delay=".3s">
              <h3 className="count-box">
                <span className="count-text" data-speed="3000" data-stop={STATS.brands}>0</span>
              </h3>
              <div className="text">
                Brands Have Trusted <br className="d-block" />
                {FIRST_NAME}&rsquo;s Team So Far
              </div>
            </div>
            <div className="line"></div>
            <div className="about-content4 wow fadeInUp" data-wow-delay=".5s">
              <h5 className="title">{SITE.promise}</h5>
              <div className="about-text">
                {FIRST_NAME} leads {SITE.name} from Muscat, working with restaurants, salons, clinics, law firms and
                fintech names across Oman. The agency she runs is deliberately personal: every plan starts with a
                discovery call and is shaped around the client&rsquo;s needs and budget, in Arabic and in English.
              </div>
              <div className="about-bottom">
                <a href={ROUTES.about} className="about-btn">
                  <span className="text">
                    <span className="text-default">About the Agency  <i className="fa-regular fa-chevron-right"></i></span>
                    <span className="text-hover">About the Agency  <i className="fa-regular fa-chevron-right"></i></span>
                  </span>
                </a>
                <div className="client-top-items">
                  <div className="text">
                    {STATS.followersK}K+ on Instagram
                    <div className="guest-line">
                      <svg width="98" height="5" viewBox="0 0 98 5" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0.84 5C2.3 4.85 3.74 4.65 5.2 4.5C19.5 3.2 36 2.5 52.26 2.08C66 1.9 82 2.1 96.53 3.08C97.3 3.19 97.89 2.69 97.96 2.46C98.1 1.96 97.82 1.42 97.3 1.27C82 0.2 64 -0.1 44.97 0.42C30 0.9 14 1.8 0.84 3.23C0.3 3.3 0 3.88 0 4.12C0 4.6 0.4 5 0.84 5Z" fill="#8B5CF6" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Section Start */}
      <section className="service-section-4">
        <div className="service-light d-none d-xxl-block"><img src="/images/icons/service-light-4-1.png" alt="" /></div>
        <div className="service-light2 d-none d-xxl-block"><img src="/images/icons/service-light-4-2.png" alt="" /></div>
        <div className="service-inner-4 section-padding bg-cover" style={{ backgroundImage: "url('/images/background/service-bg-3-1.jpg')" }}>
          <div className="service-vec tm-gsap-animate-circle d-none d-xxl-block"><img src="/images/icons/service-vec4-1.png" alt="" /></div>
          <div className="container">
            <div className="sec-title">
              <div className="row g-4 justify-content-between align-items-end">
                <div className="col-xxl-7 col-xl-7 col-lg-8">
                  <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle"><img src="/images/icons/star.png" alt="" /> What Her Team Does</span>
                  <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">Six Services, <span>One Creative Team</span></h2>
                </div>
                <div className="col-xxl-3 col-xl-4 col-lg-4 wow fadeInUp" data-wow-delay=".3s">
                  <a href={ROUTES.services} className="btn-style-one">
                    <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                    <span className="btn-title">View All Services</span>
                    <span className="btn-arrow-right"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                  </a>
                </div>
              </div>
            </div>
            <div className="service-block-four-wrapper">
              {SERVICES.map((service, i) => {
                const href = serviceHref(service);
                return (
                  <div className="service-block-four" key={service.slug}>
                    <div className={`inner-box${i === 0 ? ' active' : ''}`}>
                      <div className="title-box">
                        <h4 className="title">{service.number}. {service.title}</h4>
                        <a href={href} className="arrow-icon" aria-label={service.title}>
                          <i className="fa-regular fa-arrow-right"></i>
                        </a>
                      </div>
                      <div className="content-box">
                        <div className="inner-content">
                          <div className="text">{service.text}</div>
                          <div className="tag-items">
                            {service.tags.slice(0, 2).map((tag, t) => (
                              <a href={href} className={TAG_STYLES[t]} key={tag}>{tag}</a>
                            ))}
                          </div>
                          {service.tags[2] && (
                            <a href={href} className={TAG_STYLES[2]}>{service.tags[2]}</a>
                          )}
                        </div>
                        <div className="image-box">
                          <img src={workImage(service.visual, '530x353')} alt={service.title} />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Funfact Section Start */}
      <section className="funfact-section-4">
        <div className="funfact-area-1 bg-cover" style={{ backgroundImage: "url('/images/icons/counter-bg.jpg')" }}>
          <div className="container">
            <div className="row g-4 align-items-center justify-content-between">
              <div className="col-lg-6">
                <div className="funfact-left-content">
                  <h2 className="title split-text split-in-right char-animation">
                    Ready to Be Remembered, Not Just Seen?
                  </h2>
                  <a href={ROUTES.contact} className="btn-style-one wow fadeInUp">
                    <span className="btn-arrow-left"> <img src="/images/icons/arrow-right.png" alt="" /> </span>
                    <span className="btn-title">Get In Touch</span>
                    <span className="btn-arrow-right"> <img src="/images/icons/arrow-right.png" alt="" /> </span>
                  </a>
                </div>
              </div>
              <div className="col-lg-5">
                <div className="funfact-counter-items">
                  <div className="count-box wow fadeInUp" data-wow-delay=".3s">
                    <h3 className="title"><span className="count-text" data-speed="3000" data-stop={STATS.brands} data-lag="0">0</span>+</h3>
                    <p>Brands Served</p>
                  </div>
                  <div className="line-border"></div>
                  <div className="count-box wow fadeInUp" data-wow-delay=".5s">
                    <h3 className="title"><span className="count-text" data-speed="3000" data-stop={STATS.followersK} data-lag="0">0</span>k+</h3>
                    <p>Instagram Community</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Section Start */}
      <section className="project-section-4 section-padding">
        <div className="project-light">
          <img src="/images/resource/project-light-4-1.png" alt="" />
        </div>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-10">
              <div className="sec-title text-center">
                <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                  <img src="/images/icons/star.png" alt="" />
                  Our Work
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  Work the Team Is <span className="d-xl-block">Proud to Sign</span>
                </h2>
              </div>
            </div>
          </div>
          <div className="row">
            {SHOWCASE.map((item, i) => (
              <div
                className="col-xl-6 col-lg-6 col-md-6 wow fadeInUp"
                data-wow-delay={i % 2 === 0 ? '.3s' : '.5s'}
                key={item.slug}
              >
                <div className="project-block-four">
                  <div className="inner-block">
                    <a href={ROUTES.portfolio}>
                      <div className="image-block">
                        <img src={workImage(item.visual, '641x616')} alt={item.title} />
                        <img src={workImage(item.visual, '641x616')} alt="" />
                      </div>
                      <div className="content-block">
                        <h4 className="title">{item.title}</h4>
                        <div className="text">{item.tags.join(' - ')}</div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="marquee-section style-2 style-four ">
        <div className="marquee-two">
          {MARQUEE_REPEAT.map((group) => (
            <div className="marquee-group" key={group}>
              {BRAND_LINES.map((line) => (
                <div className="text" key={line}>
                  <img src="/images/icons/star1-2.svg" alt="" />
                  {line}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Cta Banner Section Start */}
      <section className="cta-banner-section-4 scale-up-img fix section-padding">
        <div className="cta-banner-inner-4 fix">
          <img data-speed="0.4s" className="scale-up" src={workImage('web-azzan', '1800x773')} alt="" />
          <div className="content">
            <div className="sec-title mb-0">
              <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                Let&rsquo;s Create <br />
                Something Worth
                Noticing
              </h2>
              <a href={SITE.whatsappHref} className="btn-style-one wow fadeInUp" data-wow-delay=".3s" target="_blank" rel="noopener noreferrer">
                <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                <span className="btn-title">Message {FIRST_NAME}</span>
                <span className="btn-arrow-right"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Faq Section Section */}
      <section className="faq-section-4 section-padding pt-0">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-10 ">
              <div className="sec-title text-center">
                <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                  <img src="/images/icons/star.png" alt="" />
                  Frequently Asked Questions
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  Questions Before We Start? <span className="d-xl-block">Here Are the Answers</span>
                </h2>
              </div>
            </div>
          </div>
          <div className="row g-4">
            <div className="col-xl-8 col-lg-7 wow fadeInUp" data-wow-delay=".3s">
              {FAQS.slice(0, 5).map((faq, i) => (
                <div className={`faq-block-one style-new-2${i === 1 ? ' active' : ''}`} key={faq.question}>
                  <div className="title-box">
                    <div className="content">
                      <h5 className="title">{faq.question}</h5>
                    </div>
                    <span className="icon"><i className="fa-sharp fa-solid fa-plus"></i></span>
                  </div>
                  <div className="content-box">
                    <div className="inner">
                      <div className="text">{faq.answer}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="col-xl-4 col-lg-5">
              <div className="faqs-block-crm wow fadeInUp" data-wow-delay=".5s">
                <figure className="image mb-40"><img src="/images/icons/faq-icon-4-1.png" alt="" /></figure>
                <h4 className="mb-20">Still Have a Question?</h4>
                <div className="text">Ask us directly. A quick message is usually the fastest way to get a clear answer.</div>
                <a href={ROUTES.contact} className="btn-style-one">
                  <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                  <span className="btn-title">Contact Us</span>
                  <span className="btn-arrow-right"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
