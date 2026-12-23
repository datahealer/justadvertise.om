import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import ContactForm from '@/components/ContactForm';
import ServiceCards from '@/components/sections/ServiceCards';
import BrandSlider from '@/components/sections/BrandSlider';
import FaqColumns from '@/components/sections/FaqColumns';
import InsightCards from '@/components/sections/InsightCards';
import TeamCards from '@/components/sections/TeamCards';
import TestimonialSection from '@/components/sections/TestimonialSection';
import { ROUTES } from '@/lib/routes';
import { BRAND_LINES, PROCESS, SITE, STATS } from '@/lib/data/site';
import { WORK, workImage } from '@/lib/data/work';

export const metadata: Metadata = {
  title: 'Just Advertise | Creative Agency in Muscat, Oman',
};

/** The three pieces of work featured on the home page. */
const FEATURED_WORK = ['social-media-management', 'azzan-al-sabari-identity', 'cheese-cloud-website']
  .map((slug) => WORK.find((item) => item.slug === slug))
  .filter((item) => item !== undefined);

const MARQUEE_REPEAT = [0, 1, 2, 3, 4];

export default function Page() {
  return (
    <SiteShell headerVariant="one" footerVariant="newsletter">
      {/* Hero Section Start */}
      <section className="hero-section hero-1 bg-cover">
        <div className="hero-1-bg-stack" aria-hidden="true">
          <div className="hero-1-bg" style={{ backgroundImage: "url('/images/banner/hero-bg-1-1.jpg')" }}></div>
          <div className="hero-1-bg" style={{ backgroundImage: "url('/images/banner/hero-bg-2-1.png')" }}></div>
        </div>
        <div className="hero-oboject-1 tm-gsap-animate-circle">
          <img src="/images/icons/hero-object-1-1.png" alt="" />
        </div>
        <div className="hero-oboject-2 tm-gsap-animate-circle">
          <img src="/images/icons/hero-object-1-2.png" alt="" />
        </div>
        <div className="line-shape-animation cus-z-1 first w-100 h-100 d-flex flex-wrap">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div className="container">
          <div className="hero-content">
            <div className="line-ani">
              <svg width="283" height="26" viewBox="0 0 283 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path className="arrow-path" d="M281.958 9.2867C287.808 -5.23407 75.0926 -2.10704 2.45233 14.3507C-1.44595 14.8817 -0.44477 17.216 3.6793 16.6863C104.169 5.89575 175.017 4.9921 240.033 6.76138C334.734 9.62295 123.021 14.9105 110.28 21.2919C107.951 22.4583 106.638 25.9245 114.938 25.4909C195.706 18.049 277.839 19.5104 281.958 9.2867Z" fill="#8B5CF6" />
              </svg>
            </div>
            <h1 className="hero-title char-animation"><span>Let&rsquo;s Create</span> Something Worth Noticing</h1>
            <div className="content-items">
              <div className="circle-box wow fadeInUp" data-wow-delay=".3s">
                <img className="ani-circle" src="/images/banner/circle-creative-agency.png" width={169} height={169} alt="" />
                <a href={ROUTES.contact} className="arrow-icon" aria-label="Contact us">
                  <img src="/images/icons/right-arrow-1-1.png" alt="" />
                </a>
              </div>
              <div className="content wow fadeInUp" data-wow-delay=".5s">
                <div className="hero-text">
                  Just Advertise is a creative agency in Muscat. Branding, content and digital marketing for brands that want to be remembered, not just seen.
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

      {/* Feature Section Start */}
      <section className="feature-section-2 pt-100 pb-100">
        <div className="shape-1 float-bob-y">
          <img src="/images/resource/feature-shape-1-1.png" alt="" />
        </div>
        <div className="shape-2 float-bob-y">
          <img src="/images/resource/feature-shape-1-2.png" alt="" />
        </div>
        <div className="container">
          <div className="row g-5 g-xl-4">
            <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".3s">
              <div className="feature-block">
                <div className="inner-block">
                  <div className="icon">
                    <img src="/images/icons/icon-1-1.png" alt="" />
                  </div>
                  <div className="content-box">
                    <h4 className="title">Branding</h4>
                    <div className="text">
                      Logos, guidelines and identities that make your business the one people recognise.
                    </div>
                    <a href={`${ROUTES.services}/branding`} className="arrow-link">
                      <span className="text">Read More</span>
                      <svg width="19" height="16" viewBox="0 0 19 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 8.00008L15 8.00008M18.3361 8.01939C15.2241 7.82927 9 9.16017 9 16.0048M18.3361 7.98545C15.2241 8.17558 9 6.84467 9 0" stroke="#8B5CF6" strokeWidth="1.5" />
                      </svg>
                    </a>
                  </div>
                  <div className="border-line"></div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".5s">
              <div className="feature-block">
                <div className="inner-block">
                  <div className="icon">
                    <img src="/images/icons/icon-1-2.png" alt="" />
                  </div>
                  <div className="content-box">
                    <h4 className="title">Content</h4>
                    <div className="text">
                      Reels, photography and words in Arabic and English, made to stop the scroll.
                    </div>
                    <a href={`${ROUTES.services}/content-creation`} className="arrow-link">
                      <span className="text">Read More</span>
                      <svg width="19" height="16" viewBox="0 0 19 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 8.00008L15 8.00008M18.3361 8.01939C15.2241 7.82927 9 9.16017 9 16.0048M18.3361 7.98545C15.2241 8.17558 9 6.84467 9 0" stroke="#8B5CF6" strokeWidth="1.5" />
                      </svg>
                    </a>
                  </div>
                  <div className="border-line"></div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".7s">
              <div className="feature-block">
                <div className="inner-block">
                  <div className="icon">
                    <img src="/images/icons/icon-1-3.png" alt="" />
                  </div>
                  <div className="content-box">
                    <h4 className="title">Digital Marketing</h4>
                    <div className="text">
                      Social media, ads, influencers and websites working together to bring customers in.
                    </div>
                    <a href={`${ROUTES.services}/social-media-marketing`} className="arrow-link">
                      <span className="text">Read More</span>
                      <svg width="19" height="16" viewBox="0 0 19 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 8.00008L15 8.00008M18.3361 8.01939C15.2241 7.82927 9 9.16017 9 16.0048M18.3361 7.98545C15.2241 8.17558 9 6.84467 9 0" stroke="#8B5CF6" strokeWidth="1.5" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section Start */}
      <section className="about-section section-padding">
        <div className="light-shape-1">
          <img src="/images/icons/about-light-1-1.png" alt="" />
        </div>
        <div className="about-shape-1 tm-gsap-animate-circle">
          <img src="/images/icons/about-shape-1-1.png" alt="" />
        </div>
        <div className="light-shape-2">
          <img src="/images/icons/about-light-1-2.png" alt="" />
        </div>
        <div className="about-shape-2 tm-gsap-animate-circle">
          <img src="/images/icons/about-shape-1-2.png" alt="" />
        </div>
        <div className="container">
          <div className="row g-4">
            <div className="col-xxl-5 col-xl-6 col-lg-6 wow fadeInUp" data-wow-delay=".3s">
              <div className="about-image-1 fix">
                <img data-speed=".8" src={workImage('photography', '587x719')} alt="Food, lifestyle and event photography by Just Advertise" />
              </div>
            </div>
            <div className="col-xxl-7 col-xl-6 col-lg-6">
              <div className="about-content">
                <div className="sec-title mb-0">
                  <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                    <img src="/images/icons/star.png" alt="" />
                    Who We Are
                  </span>
                  <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                    A Creative Agency That Puts <span>You in Your Success Story</span>
                  </h2>
                </div>
                <div className="about-text wow fadeInUp" data-wow-delay=".2s">
                  We believe every client deserves marketing built around their needs and budget. From content creation to ad management, our team is dedicated to making your vision a reality. We are more than a social media agency. We are your partner in success.
                </div>
                <div className="about-list-items">
                  <ul className="wow fadeInUp" data-wow-delay=".3s">
                    <li>
                      <i className="fa-solid fa-circle-check"></i>
                      Personal, Not Packaged
                    </li>
                    <li>
                      <i className="fa-solid fa-circle-check"></i>
                      Arabic &amp; English Content
                    </li>
                  </ul>
                  <ul className="wow fadeInUp" data-wow-delay=".4s">
                    <li>
                      <i className="fa-solid fa-circle-check"></i>
                      Photo &amp; Video In-House
                    </li>
                    <li>
                      <i className="fa-solid fa-circle-check"></i>
                      On Time, Beyond Expectation
                    </li>
                  </ul>
                </div>
                <div className="about-thumb-items">
                  <div className="thumb1 wow fadeInUp" data-wow-delay=".5s">
                    <img src={workImage('reels', '264x167')} alt="Reels produced by Just Advertise" />
                  </div>
                  <div className="content wow fadeInUp" data-wow-delay=".6s">
                    <h3 className="count-box"><span className="count-text" data-speed="3000" data-stop={STATS.brands}>0</span>+</h3>
                    <p>
                      Brands Trust Us
                      With Their Story
                    </p>
                  </div>
                </div>
                <a href={ROUTES.about} className="btn-style-one wow fadeInUp" data-wow-delay=".8s">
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
      <section className="service-section section-padding bg-cover" style={{ backgroundImage: "url('/images/background/service-bg-1-1.jpg')" }}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-8 col-lg-9">
              <div className="sec-title text-center mb-60">
                <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                  <img src="/images/icons/star.png" alt="" />
                  What We Do
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  Everything Your Brand Needs, <span>Under One Roof</span>
                </h2>
              </div>
            </div>
          </div>
          <ServiceCards />
        </div>
      </section>

      {/* Project Section Start */}
      <section className="project-section section-padding">
        <div className="light-shape">
          <img src="/images/icons/ellipse1-1.png" alt="" />
        </div>
        <div className="container">
          <div className="sec-title text-center text-lg-start">
            <div className="row g-4 justify-content-between align-items-end">
              <div className="col-xl-7 col-lg-8">
                <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                  <img src="/images/icons/star.png" alt="" />
                  Our Work
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  Different Brands. Different Visions.
                  <span>One Creative Mindset.</span>
                </h2>
              </div>
              <div className="col-xl-3 col-lg-4 wow fadeInUp" data-wow-delay=".3s">
                <div className="project-btn text-center text-lg-end">
                  <a href={ROUTES.portfolio} className="btn-style-one">
                    <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                    <span className="btn-title">View All Work</span>
                    <span className="btn-arrow-right"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          {FEATURED_WORK.map((item, i) => (
            <div
              key={item.slug}
              className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp"
              data-wow-delay={['.3s', '.5s', '.7s'][i]}
            >
              <div className="project-block">
                <div className="inner-block">
                  <div className="image-block">
                    <img className="hover-img" src={workImage(item.visual, '587x543')} alt={item.title} />
                    <img className="hover-img" src={workImage(item.visual, '587x543')} alt="" />
                    <a href={ROUTES.portfolio} className="arrow-icon" aria-label={`See ${item.title}`}>
                      <img src="/images/icons/arrow-icon.png" alt="" />
                    </a>
                  </div>
                  <div className="content-block">
                    <h4 className="title">
                      <a href={ROUTES.portfolio}>{item.title}</a>
                    </h4>
                    <ul>
                      <li>{item.tags[0]}</li>
                      <li className="dot"></li>
                      <li>{item.tags[1]}</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Marquee Section Start */}
      <div className="marquee-area2 section-padding pb-0">
        {(['style-2', 'style-3'] as const).map((style) => (
          <div className={`marquee-section ${style}`} key={style}>
            <div className="marquee-two">
              {MARQUEE_REPEAT.map((group) => (
                <div className="marquee-group" key={group}>
                  {BRAND_LINES.map((line) => (
                    <div className="text" key={line}>
                      <img
                        src={style === 'style-2' ? '/images/icons/star1-2.svg' : '/images/icons/star1-1.svg'}
                        alt=""
                      />
                      {line}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Work Process Section Start */}
      <section className="work-process-section section-padding">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-6">
              <div className="work-process-content-1">
                <div className="sec-title mb-0">
                  <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                    <img src="/images/icons/star.png" alt="" />
                    How We Work
                  </span>
                  <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                    From First Call <span>to Final Delivery</span>
                  </h2>
                </div>
                <div className="work-process-thumb wow fadeInUp" data-wow-delay=".3s">
                  <img src="/images/icons/work-process-shape1-1.png" alt="" className="tm-gsap-animate-circle" />
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="working-block-one wow fadeInUp">
                <div className="inner-block top-margin-none">
                  <div className="step">
                    Step 01
                  </div>
                  <div className="content-box">
                    <h4 className="title">{PROCESS[0].title}</h4>
                    <div className="text">
                      {PROCESS[0].text}
                    </div>
                    <div className="line"></div>
                  </div>
                </div>
              </div>
              <div className="working-block-one wow fadeInUp" data-wow-delay=".2s">
                <div className="inner-block active">
                  <div className="step">
                    Step 02
                  </div>
                  <div className="content-box">
                    <h4 className="title">{PROCESS[1].title}</h4>
                    <div className="text">
                      {PROCESS[1].text}
                    </div>
                    <div className="line"></div>
                  </div>
                </div>
              </div>
              <div className="working-block-one wow fadeInUp" data-wow-delay=".4s">
                <div className="inner-block">
                  <div className="step">
                    Step 03
                  </div>
                  <div className="content-box">
                    <h4 className="title">{PROCESS[2].title}</h4>
                    <div className="text">
                      {PROCESS[2].text}
                    </div>
                    <div className="line"></div>
                  </div>
                </div>
              </div>
              <div className="working-block-one wow fadeInUp" data-wow-delay=".6s">
                <div className="inner-block">
                  <div className="step">
                    Step 04
                  </div>
                  <div className="content-box">
                    <h4 className="title">{PROCESS[3].title}</h4>
                    <div className="text">
                      {PROCESS[3].text}
                    </div>
                    <div className="line"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section Start */}
      <section className="video-section section-padding pt-0">
        <div className="video-light-shape-1">
          <img src="/images/icons/video-shape-1-1.png" alt="" />
        </div>
        <div className="video-image fix">
          <img data-speed=".8" src={workImage('social-media', '1800x763')} alt="Social media pages managed by Just Advertise" />
          <div className="content">
            <a href={`${SITE.instagramHref}reels/`} className="play-now" target="_blank" rel="noopener noreferrer" aria-label="Watch our reels on Instagram">
              <i className="icon fa-solid fa-play"></i>
              <span className="ripple"></span>
            </a>
            <h3 className="title char-animation">See How We Turn Ideas Into Content Worth Watching</h3>
          </div>
        </div>
      </section>

      {/* Choose Us Section Start */}
      <section className="choose-us-section section-padding pt-0">
        <div className="container">
          <div className="row g-4">
            <div className="col-xl-6 col-lg-6">
              <div className="choose-us-content-1">
                <div className="sec-title mb-0">
                  <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                    <img src="/images/icons/star.png" alt="" />
                    Why Us
                  </span>
                  <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                    Why Settle for Ordinary <span>When You Can Have Extraordinary?</span>
                  </h2>
                </div>
                <div className="choose-text wow fadeInUp" data-wow-delay=".2s">
                  Our philosophy is simple: we do not just meet your needs, we exceed them. Every plan is built around your business, your audience and your budget.
                </div>
                <div className="feature-box-wrapper">
                  <div className="feature-box">
                    <div className="inner-box border-add">
                      <div className="icon">
                        <img src="/images/icons/choose-us-icon1-1.png" alt="" />
                      </div>
                      <div className="content-box">
                        <h4 className="title">Personal, Not Packaged</h4>
                        <div className="text">
                          No copy-paste packages. Your plan starts with a discovery call and is shaped around what your brand actually needs.
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="feature-box">
                    <div className="inner-box">
                      <div className="icon">
                        <img src="/images/icons/choose-us-icon1-2.png" alt="" />
                      </div>
                      <div className="content-box">
                        <h4 className="title">One Team, Every Skill</h4>
                        <div className="text">
                          Strategy, design, photography, video, web and content from one team, so your brand looks and sounds the same everywhere.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="choose-client-info">
                  <div className="info-content">
                    <p>{STATS.brands} brands and counting</p>
                  </div>
                  <div className="ball-icon">
                    <img src="/images/icons/ball.png" alt="" />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-6 col-lg-6 wow fadeInUp" data-wow-delay=".3s">
              <div className="choose-us-image-1">
                <img src={workImage('brand-mama-maria', '570x800')} alt="Mama Maria branding by Just Advertise" />
                <div className="choose-counter">
                  <div className="">
                    <h3 className="count-box"><span className="count-text" data-speed="3000" data-stop={STATS.followersK}>0</span>K+</h3>
                    <p>
                      Following Our Work
                      on Instagram
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials (hidden until real quotes are added) */}
      <TestimonialSection />

      {/* Faq Section Start */}
      <section className="faq-section section-padding">
        <div className="faq-light-shape">
          <img src="/images/icons/faq-light-1-1.png" alt="" />
        </div>
        <div className="faq-shape tm-gsap-animate-circle">
          <img src="/images/icons/faq-shape-1-1.png" alt="" />
        </div>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-9">
              <div className="sec-title text-center mb-60">
                <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                  <img src="/images/icons/star.png" alt="" />
                  Faqs
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  Questions Before We Start? <br />
                  <span> Here Are the Answers</span>
                </h2>
              </div>
            </div>
          </div>
          <FaqColumns limit={8} />
        </div>
      </section>

      {/* Feature Section Start */}
      <section className="feature-section section-padding">
        <div className="light-shape-1">
          <img src="/images/icons/feature-light-1-1.png" alt="" />
        </div>
        <div className="shape-1 tm-gsap-animate-circle">
          <img src="/images/icons/feature-shape-1-1.png" alt="" />
        </div>
        <div className="container">
          <div className="row g-4">
            <div className="col-xl-8 col-lg-7 wow fadeInUp" data-wow-delay=".2s">
              <div className="feature-box-style1">
                <div className="feature-frame">
                  <img src="/images/icons/feature-frame1-1.png" alt="" />
                </div>
                <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                  <img src="/images/icons/star.png" alt="" />
                  What We&rsquo;re Known For
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  Creative That Looks Good <span className="d-xl-block">and Works Hard</span>
                </h2>
                <a href={ROUTES.contact} className="btn-style-one wow fadeInUp" data-wow-delay=".8s">
                  <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                  <span className="btn-title">Get in Touch</span>
                  <span className="btn-arrow-right"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                </a>
              </div>
            </div>
            <div className="col-xl-4 col-lg-5 wow fadeInUp" data-wow-delay=".4s">
              <div className="feature-box-style2">
                <div className="image">
                  <img src="/images/resource/object.png" alt="" />
                </div>
                <div className="content">
                  <h4 className="title font-weight-500">
                    Reels That <span className="d-block">Stop the Scroll</span>
                  </h4>
                  <div className="text">
                    Scripted, shot and edited in-house for restaurants, salons, launches and events.
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-5 wow fadeInUp" data-wow-delay=".6s">
              <div className="feature-box-style2 bg-theme-color">
                <div className="image">
                  <img src="/images/resource/object2.png" alt="" />
                </div>
                <div className="content">
                  <h4 className="title font-weight-500">
                    Photography <span className="d-block">With Appetite</span>
                  </h4>
                  <div className="text">
                    Food, product, event and lifestyle shoots that make people want to visit.
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-8 col-lg-7 wow fadeInUp" data-wow-delay=".8s">
              <div className="feature-box-style3 fix">
                <div className="row">
                  <div className="col-md-6">
                    <div className="image top_view">
                      <img src="/images/resource/object3.png" alt="" />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="content content-style-2">
                      <h4 className="title font-weight-500 split-text split-in-right">
                        Brand Identity
                        Creation
                      </h4>
                      <div className="text wow fadeInUp" data-wow-delay=".3s">
                        Before the logo comes to life, we build its mood. Then we carry it across guidelines, stationery, packaging and every post you publish.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section section-padding bg-cover" style={{ backgroundImage: "url('/images/background/team-bg-1-1.jpg')" }}>
        <div className="light-shape">
          <img src="/images/icons/team-light-1-1.png" alt="" />
        </div>
        <div className="team-shape tm-gsap-animate-circle">
          <img src="/images/icons/team-shape-1-1.png" alt="" />
        </div>
        <div className="container">
          <div className="sec-title text-center">
            <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
              <img src="/images/icons/star.png" alt="" />
              Our Team
            </span>
            <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
              Meet the People <br />
              <span>Behind the Work</span>
            </h2>
          </div>
          <TeamCards />
        </div>
      </section>

      {/* Brand Section Start */}
      <BrandSlider />

      {/* Clients by industry (the template's award layout) */}
      <section className="award-section section-padding">
        <div className="award-shape-1">
          <img src="/images/icons/award-shape-1-2.png" alt="" />
        </div>
        <div className="award-light-shape">
          <img src="/images/icons/award-light-1-1.png" alt="" />
        </div>
        <div className="award-shape-2">
          <img src="/images/icons/award-shape-1-3.png" alt="" />
        </div>
        <div className="container">
          <div className="row g-4">
            <div className="col-xl-6 col-lg-6">
              <div className="award-box-items-one">
                <div className="inner-block">
                  <div className="icon-box">
                    <span className="year">01</span>
                    <div className="icon">
                      <img src="/images/icons/icon-1-1.png" alt="" />
                    </div>
                  </div>
                  <div className="content-box">
                    <h4 className="title">Food &amp; Hospitality</h4>
                    <div className="text">Kalabash, Akiko, La Lusail, Mama Maria, SteakCo, Cheese Cloud and more.</div>
                  </div>
                </div>
              </div>
              <div className="award-box-items-one">
                <div className="inner-block">
                  <div className="icon-box">
                    <span className="year">02</span>
                    <div className="icon">
                      <img src="/images/icons/icon-1-2.png" alt="" />
                    </div>
                  </div>
                  <div className="content-box">
                    <h4 className="title">Beauty &amp; Wellness</h4>
                    <div className="text">Blush Salon, Blush Spa, Top One Beauty Lounge and the British Osteopathy Centre.</div>
                  </div>
                </div>
              </div>
              <div className="award-box-items-one">
                <div className="inner-block style-bottom-0">
                  <div className="icon-box">
                    <span className="year">03</span>
                    <div className="icon">
                      <img src="/images/icons/icon-1-3.png" alt="" />
                    </div>
                  </div>
                  <div className="content-box">
                    <h4 className="title">Finance &amp; Corporate</h4>
                    <div className="text">OMPAY, Binance, Azzan Al Sabari Advocates and Petrolink Services.</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-6 col-lg-6">
              <div className="award-right-items-1">
                <div className="sec-title mb-0">
                  <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                    <img src="/images/icons/star.png" alt="" />
                    Who We Work With
                  </span>
                  <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                    From Neighbourhood Cafés <span>to Global Names</span>
                  </h2>
                </div>
                <div className="award-text wow fadeInUp" data-wow-delay=".2s">
                  Every business is unique. That is why every plan <br /> we write is unique too.
                </div>
                <div className="award-thumb tm-gsap-animate-circle">
                  <img src="/images/icons/award-shape-1-1.png" alt="" />
                </div>
                <div className="content wow fadeInUp" data-wow-delay=".6s">
                  <h3 className="count-box"><span className="count-text" data-speed="3000" data-stop={STATS.brands}>0</span></h3>
                  <div className="text">
                    Brands Have Trusted Us With Their Story
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section section-padding">
        <div className="vec-shape d-none d-xl-block">
          <img src="/images/resource/contact-shape-1-2.png" alt="" />
        </div>
        <div className="contact-image fix">
          <img data-speed=".8" src={workImage('photography', '830x652')} alt="" />
        </div>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="contact-content-1">
                <div className="sec-title mb-0">
                  <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                    <img src="/images/icons/star.png" alt="" />
                    Contact us
                  </span>
                  <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                    One Conversation Could <span className="d-xl-block">Change Your Brand</span>
                  </h2>
                </div>
                <div className="contact-text wow fadeInUp" data-wow-delay=".2s">
                  Tell us about your business and what you want to achieve. We will set up a discovery call and take it from there.
                </div>
                <div className="contact-list-items">
                  <div className="contact-list wow fadeInUp" data-wow-delay=".4s">
                    <h4 className="title">Location</h4>
                    <div className="contact-icon">
                      <div className="icon">
                        <img src="/images/icons/location.svg" alt="" />
                      </div>
                      <p>{SITE.location}</p>
                    </div>
                  </div>
                  <div className="line"></div>
                  <div className="contact-list wow fadeInUp" data-wow-delay=".6s">
                    <h4 className="title">Talk to us</h4>
                    <div className="contact-icon">
                      <div className="icon">
                        <img src="/images/icons/email.svg" alt="" />
                      </div>
                      <p>
                        <a href={SITE.emailHref} className="d-block">{SITE.email}</a>
                        <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer">
                          {SITE.phone} (call or WhatsApp)
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="contact-form-style-1">
                <div className="line-shape d-none d-xl-block">
                  <img src="/images/resource/contact-shape-1-1.png" alt="" />
                </div>
                <ContactForm id="contact-form" className="contact-form-box">
                  <div className="row g-4">
                    <div className="col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".2s">
                      <div className="form-clt">
                        <input type="text" name="name" placeholder="Your Name *" required />
                      </div>
                    </div>
                    <div className="col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".4s">
                      <div className="form-clt">
                        <input type="email" name="email" placeholder="Email Address" />
                      </div>
                    </div>
                    <div className="col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".6s">
                      <div className="form-clt">
                        <input type="tel" name="phone" placeholder="Phone" />
                      </div>
                    </div>
                    <div className="col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".7s">
                      <div className="form-clt">
                        <input type="text" name="subject" placeholder="What do you need? (Optional)" />
                      </div>
                    </div>
                    <div className="col-lg-12 wow fadeInUp" data-wow-delay=".8s">
                      <div className="form-clt">
                        <textarea name="message" placeholder="Tell us about your brand" required></textarea>
                      </div>
                    </div>
                    <div className="col-lg-12 wow fadeInUp" data-wow-delay=".9s">
                      <div className="contact-button">
                        <button type="submit" className="btn-style-one">
                          <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                          <span className="btn-title">Send on WhatsApp</span>
                          <span className="btn-arrow-right"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </ContactForm>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Insights Section */}
      <section className="news-section-3 fix section-padding">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-6 col-lg-8">
              <div className="sec-title text-center">
                <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                  <img src="/images/icons/star.png" alt="" />
                  Insights
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  Ideas Worth
                  <span> Stopping For</span>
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
