import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import ServiceCards from '@/components/sections/ServiceCards';

export const metadata: Metadata = { title: 'Just Advertise – Digital Marketing Excellence' };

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
            <h1 className="hero-title char-animation"><span>We Build Digital</span> Experiences That Grow Your Business</h1>
            <div className="content-items">
              <div className="circle-box wow fadeInUp" data-wow-delay=".3s">
                <img className="ani-circle" src="/images/banner/circle1-1.png" alt="" />
                <a href="#" className="arrow-icon">
                  <img src="/images/icons/right-arrow-1-1.png" alt="" />
                </a>
              </div>
              <div className="content wow fadeInUp" data-wow-delay=".5s">
                <div className="hero-text">
                  From startups to established companies, we create high-impact digital solutions that attract, engage, and convert customers.
                </div>
                <a href="/about" className="btn-style-one">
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
          <img src="/images/resource/feature-shape-1-1.png" alt="img" />
        </div>
        <div className="shape-2 float-bob-y">
          <img src="/images/resource/feature-shape-1-2.png" alt="img" />
        </div>
        <div className="container">
          <div className="row g-5 g-xl-4">
            <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".3s">
              <div className="feature-block">
                <div className="inner-block">
                  <div className="icon">
                    <img src="/images/icons/icon-1-1.png" alt="img" />
                  </div>
                  <div className="content-box">
                    <h4 className="title">Creative Branding</h4>
                    <div className="text">
                      It is a long established fact that read will be distracted by the readable content of a page when
                    </div>
                    <a href="/about" className="arrow-link">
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
                    <img src="/images/icons/icon-1-2.png" alt="img" />
                  </div>
                  <div className="content-box">
                    <h4 className="title">Analytics &amp; Strategy</h4>
                    <div className="text">
                      It is a long established fact that read will be distracted by the readable content of a page when
                    </div>
                    <a href="/about" className="arrow-link">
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
                    <img src="/images/icons/icon-1-3.png" alt="img" />
                  </div>
                  <div className="content-box">
                    <h4 className="title">Content Creation</h4>
                    <div className="text">
                      It is a long established fact that read will be distracted by the readable content of a page when
                    </div>
                    <a href="/about" className="arrow-link">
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
          <img src="/images/icons/about-light-1-1.png" alt="img" />
        </div>
        <div className="about-shape-1 tm-gsap-animate-circle">
          <img src="/images/icons/about-shape-1-1.png" alt="img" />
        </div>
        <div className="light-shape-2">
          <img src="/images/icons/about-light-1-2.png" alt="img" />
        </div>
        <div className="about-shape-2 tm-gsap-animate-circle">
          <img src="/images/icons/about-shape-1-2.png" alt="img" />
        </div>
        <div className="container">
          <div className="row g-4">
            <div className="col-xxl-5 col-xl-6 col-lg-6 wow fadeInUp" data-wow-delay=".3s">
              <div className="about-image-1 fix">
                <img data-speed=".8" src="/images/resource/about-1-1.jpg" alt="" />
              </div>
            </div>
            <div className="col-xxl-7 col-xl-6 col-lg-6">
              <div className="about-content">
                <div className="sec-title mb-0">
                  <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                    <img src="/images/icons/star.png" alt="img" />
                    Who We Are
                  </span>
                  <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                    A Creative Digital Agency Focused <span>on Real Results</span>
                  </h2>
                </div>
                <div className="about-text wow fadeInUp" data-wow-delay=".2s">
                  It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a moreIt is
                </div>
                <div className="about-list-items">
                  <ul className="wow fadeInUp" data-wow-delay=".3s">
                    <li>
                      <i className="fa-solid fa-circle-check"></i>
                      Creativity Meets Strategy
                    </li>
                    <li>
                      <i className="fa-solid fa-circle-check"></i>
                      Design. Develop. Deliver
                    </li>
                  </ul>
                  <ul className="wow fadeInUp" data-wow-delay=".4s">
                    <li>
                      <i className="fa-solid fa-circle-check"></i>
                      Innovative Development
                    </li>
                    <li>
                      <i className="fa-solid fa-circle-check"></i>
                      Unleashing Digital Power.
                    </li>
                  </ul>
                </div>
                <div className="about-thumb-items">
                  <div className="thumb1 wow fadeInUp" data-wow-delay=".5s">
                    <img src="/images/resource/about-1-2.jpg" alt="" />
                  </div>
                  <div className="content wow fadeInUp" data-wow-delay=".6s">
                    <h3 className="count-box"><span className="count-text" data-speed="3000" data-stop="92">5</span>%</h3>
                    <p>
                      Satisfied Clients
                      Returning Often
                    </p>
                  </div>
                </div>
                <a href="/about" className="btn-style-one wow fadeInUp" data-wow-delay=".8s">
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
                  <img src="/images/icons/star.png" alt="img" />
                  Who We Are
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  Helping You Succeed Through <span>Creative &amp; Digital Services</span>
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
                  <img src="/images/icons/star.png" alt="img" />
                  Case Study
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  Our Recently Completed
                  <span>Latest Projects </span>
                </h2>
              </div>
              <div className="col-xl-3 col-lg-4 wow fadeInUp" data-wow-delay=".3s">
                <div className="project-btn text-center text-lg-end">
                  <a href="/portfolio" className="btn-style-one">
                    <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                    <span className="btn-title">View All Project</span>
                    <span className="btn-arrow-right"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".3s">
            <div className="project-block">
              <div className="inner-block">
                <div className="image-block">
                  <img className="hover-img" src="/images/resource/project1-1.jpg" alt="" />
                  <img className="hover-img" src="/images/resource/project1-1.jpg" alt="" />
                  <a href="/portfolio-details" className="arrow-icon">
                    <img src="/images/icons/arrow-icon.png" alt="" />
                  </a>
                </div>
                <div className="content-block">
                  <h4 className="title">
                    <a href="/portfolio-details">E-Commerce Growth Platform</a>
                  </h4>
                  <ul>
                    <li>
                      Graphic
                    </li>
                    <li className="dot">
                    </li>
                    <li>
                      Graphic
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".5s">
            <div className="project-block">
              <div className="inner-block">
                <div className="image-block">
                  <img className="hover-img" src="/images/resource/project1-2.jpg" alt="" />
                  <img className="hover-img" src="/images/resource/project1-2.jpg" alt="" />
                  <a href="/portfolio-details" className="arrow-icon">
                    <img src="/images/icons/arrow-icon.png" alt="" />
                  </a>
                </div>
                <div className="content-block">
                  <h4 className="title">
                    <a href="/portfolio-details">Brand &amp; Website Redesign</a>
                  </h4>
                  <ul>
                    <li>
                      Graphic
                    </li>
                    <li className="dot">
                    </li>
                    <li>
                      Graphic
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".7s">
            <div className="project-block">
              <div className="inner-block">
                <div className="image-block">
                  <img className="hover-img" src="/images/resource/project1-3.jpg" alt="" />
                  <img className="hover-img" src="/images/resource/project1-3.jpg" alt="" />
                  <a href="/portfolio-details" className="arrow-icon">
                    <img src="/images/icons/arrow-icon.png" alt="" />
                  </a>
                </div>
                <div className="content-block">
                  <h4 className="title">
                    <a href="/portfolio-details">Local Business SEO Campaign</a>
                  </h4>
                  <ul>
                    <li>
                      Graphic
                    </li>
                    <li className="dot">
                    </li>
                    <li>
                      Graphic
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Section Start */}
      <div className="marquee-area2 section-padding pb-0">
        <div className="marquee-section style-2">
          <div className="marquee-two">
            <div className="marquee-group">
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Digital Agency</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Smart &amp; Efficient</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Powerful Performance</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Digital Excellence</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Growth Platform</div>
            </div>
            <div className="marquee-group">
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Digital Agency</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Smart &amp; Efficient</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Powerful Performance</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Digital Excellence</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Growth Platform</div>
            </div>
            <div className="marquee-group">
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Digital Agency</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Smart &amp; Efficient</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Powerful Performance</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Digital Excellence</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Growth Platform</div>
            </div>
            <div className="marquee-group">
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Digital Agency</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Smart &amp; Efficient</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Powerful Performance</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Digital Excellence</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Growth Platform</div>
            </div>
            <div className="marquee-group">
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Digital Agency</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Smart &amp; Efficient</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Powerful Performance</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Digital Excellence</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Growth Platform</div>
            </div>
          </div>
        </div>

        <div className="marquee-section style-3">
          <div className="marquee-two">
            <div className="marquee-group">
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Digital Agency</div>
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Smart &amp; Efficient</div>
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Powerful Performance</div>
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Digital Excellence</div>
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Growth Platform</div>
            </div>
            <div className="marquee-group">
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Digital Agency</div>
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Smart &amp; Efficient</div>
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Powerful Performance</div>
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Digital Excellence</div>
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Growth Platform</div>
            </div>
            <div className="marquee-group">
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Digital Agency</div>
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Smart &amp; Efficient</div>
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Powerful Performance</div>
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Digital Excellence</div>
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Growth Platform</div>
            </div>
            <div className="marquee-group">
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Digital Agency</div>
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Smart &amp; Efficient</div>
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Powerful Performance</div>
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Digital Excellence</div>
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Growth Platform</div>
            </div>
          </div>
        </div>
      </div>

      {/* Work Process Section Start */}
      <section className="work-process-section section-padding">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-6">
              <div className="work-process-content-1">
                <div className="sec-title mb-0">
                  <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                    <img src="/images/icons/star.png" alt="img" />
                    Working Process
                  </span>
                  <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                    Shaping the Future Through <span>Step-by-Step Innovation</span>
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
                    <h4 className="title">Tailored Solutions</h4>
                    <div className="text">
                      It is a long established fact that a reader will be distracted by the readable content of a page when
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
                    <h4 className="title">Project Planning</h4>
                    <div className="text">
                      It is a long established fact that a reader will be distracted by the readable content of a page when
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
                    <h4 className="title">Content Creation</h4>
                    <div className="text">
                      It is a long established fact that a reader will be distracted by the readable content of a page when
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
                    <h4 className="title">Seamless Execution</h4>
                    <div className="text">
                      It is a long established fact that a reader will be distracted by the readable content of a page when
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
          <img src="/images/icons/video-shape-1-1.png" alt="img" />
        </div>
        <div className="video-image fix">
          <img data-speed=".8" src="/images/resource/video-1-1.jpg" alt="img" />
          <div className="content">
            <a href="https://www.youtube.com/watch?v=Fvae8nxzVz4" className="play-now" data-fancybox="gallery" data-caption="">
              <i className="icon fa-solid fa-play"></i>
              <span className="ripple"></span>
            </a>
            <h3 className="title char-animation">See How We Turn Ideas Into Impactful Digital Experiences</h3>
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
                    <img src="/images/icons/star.png" alt="img" />
                    Why Choose Us
                  </span>
                  <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                    Here’s Why Brands Trust <span>Our Expertise</span>
                  </h2>
                </div>
                <div className="choose-text wow fadeInUp" data-wow-delay=".2s">
                  It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal
                </div>
                <div className="feature-box-wrapper">
                  <div className="feature-box">
                    <div className="inner-box border-add">
                      <div className="icon">
                        <img src="/images/icons/choose-us-icon1-1.png" alt="" />
                      </div>
                      <div className="content-box">
                        <h4 className="title">Long-Term Support</h4>
                        <div className="text">
                          It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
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
                        <h4 className="title">Data-Driven Strategy</h4>
                        <div className="text">
                          It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="choose-client-info">
                  <div className="info-content">
                    <div className="client-image">
                      <span>+</span>
                      <img src="/images/icons/client-1-1.jpg" alt="img" className="icon-1" />
                      <img src="/images/icons/client-1-2.jpg" alt="img" className="icon-2" />
                      <img src="/images/icons/client-1-3.jpg" alt="img" className="icon-3" />
                      <img src="/images/icons/client-1-4.jpg" alt="img" className="icon-4" />
                    </div>
                    <p>300+ Happy Customer</p>
                  </div>
                  <div className="ball-icon">
                    <img src="/images/icons/ball.png" alt="" />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-6 col-lg-6 wow fadeInUp" data-wow-delay=".3s">
              <div className="choose-us-image-1">
                <img src="/images/resource/choose-us-1-1.jpg" alt="" />
                <div className="choose-counter">
                  <div className="">
                    <h3 className="count-box"><span className="count-text" data-speed="3000" data-stop="92">10</span>%</h3>
                    <p>
                      Satisfied Clients
                      Returning Often
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section Start */}
      <section className="testimonial-wrapper testimonial-one section-padding">
        <div className="testi-bg-shape">
          <img src="/images/icons/testi-bg-shape.png" alt="img" />
        </div>
        <div className="testi-light-shape-1">
          <img src="/images/icons/testi-light-shape-1-1.png" alt="img" />
        </div>
        <div className="testi-shape-1 tm-gsap-animate-circle">
          <img src="/images/icons/testi-shape-1-1.png" alt="img" />
        </div>
        <div className="container">
          <div className="sec-title">
            <div className="row g-4 justify-content-between align-items-end">
              <div className="col-xxl-7 col-xl-7 col-lg-8">
                <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                  <img src="/images/icons/star.png" alt="img" />
                  Testimonial
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  The Best Customers <br /> Says <span>About Our Action</span>
                </h2>
              </div>
              <div className="col-xxl-3 col-xl-4 col-lg-3 wow fadeInUp" data-wow-delay=".3s">
                <div className="testi-counter">
                  <h3 className="count-box"><span className="count-text" data-speed="3000" data-stop="4.8">1</span></h3>
                  <p>
                    (5k+) Customer
                    <span className="d-block">reviews</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-xl-4 col-lg-5 wow fadeInUp" data-wow-delay=".3
              s">
              <div className="left-content">
                <div className="circle-box">
                  <img className="ani-circle" src="/images/icons/text-circle1-1.png" alt="" />
                  <a href="/" className="icon">
                    <img src="/images/icons/quote-icon-1-1.png" alt="" />
                  </a>
                </div>
              </div>
            </div>
            <div className="col-xl-8 col-lg-7 wow fadeInUp" data-wow-delay=".5s">
              <div className="slider-box">
                <div className="swiper testimonial-slider">
                  <div className="swiper-wrapper">
                    <div className="swiper-slide">
                      <div className="testimonial-block-one">
                        <div className="inner-box">
                          <div className="star">
                            <i className="fa-solid fa-star"></i>
                            <i className="fa-solid fa-star"></i>
                            <i className="fa-solid fa-star"></i>
                            <i className="fa-solid fa-star"></i>
                            <i className="fa-solid fa-star"></i>
                          </div>
                          <div className="text">
                            Their data-driven SEO approach delivered real results. Our rankings improved across competitive keywords, organic traffic grew steadily, and conversions increased. What stood out most was their ability to turn complex SEO insights into clear,
                          </div>
                          <div className="infu">
                            <div className="image">
                              <img src="/images/resource/client1-1.jpg" alt="" />
                            </div>
                            <div className="name-info">
                              <h5 className="name">Emily Carter</h5>
                              <span>Senior Project Manager</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="swiper-slide">
                      <div className="testimonial-block-one">
                        <div className="inner-box">
                          <div className="star">
                            <i className="fa-solid fa-star"></i>
                            <i className="fa-solid fa-star"></i>
                            <i className="fa-solid fa-star"></i>
                            <i className="fa-solid fa-star"></i>
                            <i className="fa-solid fa-star"></i>
                          </div>
                          <div className="text">
                            Their data-driven SEO approach delivered real results. Our rankings improved across competitive keywords, organic traffic grew steadily, and conversions increased. What stood out most was their ability to turn complex SEO insights into clear,
                          </div>
                          <div className="infu">
                            <div className="image">
                              <img src="/images/resource/client1-1.jpg" alt="" />
                            </div>
                            <div className="name-info">
                              <h5 className="name">Emily Carter</h5>
                              <span>Senior Project Manager</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="swiper-slide">
                      <div className="testimonial-block-one">
                        <div className="inner-box">
                          <div className="star">
                            <i className="fa-solid fa-star"></i>
                            <i className="fa-solid fa-star"></i>
                            <i className="fa-solid fa-star"></i>
                            <i className="fa-solid fa-star"></i>
                            <i className="fa-solid fa-star"></i>
                          </div>
                          <div className="text">
                            Their data-driven SEO approach delivered real results. Our rankings improved across competitive keywords, organic traffic grew steadily, and conversions increased. What stood out most was their ability to turn complex SEO insights into clear,
                          </div>
                          <div className="infu">
                            <div className="image">
                              <img src="/images/resource/client1-1.jpg" alt="" />
                            </div>
                            <div className="name-info">
                              <h5 className="name">Emily Carter</h5>
                              <span>Senior Project Manager</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="array-button">
                  <button className="array-prev"><i className="fa-solid fa-chevron-left"></i></button>
                  <button className="array-next"><i className="fa-solid fa-chevron-right"></i></button>
                </div>
              </div>
            </div>
          </div>
          <div className="testimonial-customar-area wow fadeInUp" data-wow-delay=".3s">
            <div className="row justify-content-between align-items-center">
              <div className="col-xl-5">
                <div className="customar-content">
                  <h4 className="customar-title">
                    <span>Our Customers </span> <br />
                    Cistently Rated 4.8/8
                  </h4>
                </div>
              </div>
              <div className="col-xl-7">
                <div className="customar-right-content">
                  <div className="capterra-area">
                    <div className="icon">
                      <img src="/images/icons/capterra-1-1.png" alt="img" />
                    </div>
                    <div className="content">
                      <h5 className="title">Capterra</h5>
                      <div className="text">4.8/5 ( 102 Reviews)</div>
                    </div>
                  </div>
                  <div className="line"></div>
                  <div className="google-area">
                    <div className="icon">
                      <img src="/images/icons/google-1-1.png" alt="img" />
                    </div>
                    <div className="content">
                      <h5 className="title">Google</h5>
                      <div className="text">4.8/5 ( 102 Reviews)</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Faq Section Start */}
      <section className="faq-section section-padding">
        <div className="faq-light-shape">
          <img src="/images/icons/faq-light-1-1.png" alt="img" />
        </div>
        <div className="faq-shape tm-gsap-animate-circle">
          <img src="/images/icons/faq-shape-1-1.png" alt="img" />
        </div>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-9">
              <div className="sec-title text-center mb-60">
                <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                  <img src="/images/icons/star.png" alt="img" />
                  Faqs
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  Have Questions in Your Mind? <br />
                  <span> Get the Answers Now</span>
                </h2>
              </div>
            </div>
          </div>
          <div className="row g-4">
            <div className="col-lg-6 wow fadeInUp" data-wow-delay=".3s">
              <div className="faq-block-one active">
                <div className="title-box">
                  <div className="content">
                    <h5 className="title">What services does your digital agency offer?</h5>
                  </div>
                  <span className="icon"><i className="fa-sharp fa-solid fa-plus"></i></span>
                </div>
                <div className="content-box show">
                  <div className="inner">
                    <div className="text">
                      It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a moreIt is a
                    </div>
                  </div>
                </div>
              </div>
              <div className="faq-block-one">
                <div className="title-box">
                  <div className="content">
                    <h5 className="title">How do you approach a new project?</h5>
                  </div>
                  <span className="icon"><i className="fa-sharp fa-solid fa-plus"></i></span>
                </div>
                <div className="content-box">
                  <div className="inner">
                    <div className="text">
                      It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a moreIt is a
                    </div>
                  </div>
                </div>
              </div>
              <div className="faq-block-one">
                <div className="title-box">
                  <div className="content">
                    <h5 className="title">What industries do you specialize in?</h5>
                  </div>
                  <span className="icon"><i className="fa-sharp fa-solid fa-plus"></i></span>
                </div>
                <div className="content-box">
                  <div className="inner">
                    <div className="text">
                      It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a moreIt is a
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6 wow fadeInUp" data-wow-delay=".5s">
              <div className="faq-block-one">
                <div className="title-box">
                  <div className="content">
                    <h5 className="title">Do you offer custom website or app development?</h5>
                  </div>
                  <span className="icon"><i className="fa-sharp fa-solid fa-plus"></i></span>
                </div>
                <div className="content-box">
                  <div className="inner">
                    <div className="text">
                      It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a moreIt is a
                    </div>
                  </div>
                </div>
              </div>
              <div className="faq-block-one">
                <div className="title-box">
                  <div className="content">
                    <h5 className="title">What is your pricing model or cost structure?</h5>
                  </div>
                  <span className="icon"><i className="fa-sharp fa-solid fa-plus"></i></span>
                </div>
                <div className="content-box">
                  <div className="inner">
                    <div className="text">
                      It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a moreIt is a
                    </div>
                  </div>
                </div>
              </div>
              <div className="faq-block-one">
                <div className="title-box">
                  <div className="content">
                    <h5 className="title">Can you help with ongoing support</h5>
                  </div>
                  <span className="icon"><i className="fa-sharp fa-solid fa-plus"></i></span>
                </div>
                <div className="content-box">
                  <div className="inner">
                    <div className="text">
                      It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a moreIt is a
                    </div>
                  </div>
                </div>
              </div>
              <div className="faq-block-one">
                <div className="title-box">
                  <div className="content">
                    <h5 className="title">Do you work with startups or only established </h5>
                  </div>
                  <span className="icon"><i className="fa-sharp fa-solid fa-plus"></i></span>
                </div>
                <div className="content-box">
                  <div className="inner">
                    <div className="text">
                      It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a moreIt is a
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section Start */}
      <section className="feature-section section-padding">
        <div className="light-shape-1">
          <img src="/images/icons/feature-light-1-1.png" alt="img" />
        </div>
        <div className="shape-1 tm-gsap-animate-circle">
          <img src="/images/icons/feature-shape-1-1.png" alt="img" />
        </div>
        <div className="container">
          <div className="row g-4">
            <div className="col-xl-8 col-lg-7 wow fadeInUp" data-wow-delay=".2s">
              <div className="feature-box-style1">
                <div className="feature-frame">
                  <img src="/images/icons/feature-frame1-1.png" alt="" />
                </div>
                <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                  <img src="/images/icons/star.png" alt="img" />
                  Feature
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  Powerful Digital Capabilities Designed <span className="d-xl-block">for Long-Term Growth</span>
                </h2>
                <a href="/contact" className="btn-style-one wow fadeInUp" data-wow-delay=".8s">
                  <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                  <span className="btn-title">Get in Touch</span>
                  <span className="btn-arrow-right"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                </a>
              </div>
            </div>
            <div className="col-xl-4 col-lg-5 wow fadeInUp" data-wow-delay=".4s">
              <div className="feature-box-style2">
                <div className="image">
                  <img src="/images/resource/object.png" alt="img" />
                </div>
                <div className="content">
                  <h4 className="title font-weight-500">
                    Fast Project <span className="d-block">Turnaround</span>
                  </h4>
                  <div className="text">
                    It is a long established fact that a reader will be distracted by the readable content
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-5 wow fadeInUp" data-wow-delay=".6s">
              <div className="feature-box-style2 bg-theme-color">
                <div className="image">
                  <img src="/images/resource/object2.png" alt="img" />
                </div>
                <div className="content">
                  <h4 className="title font-weight-500">
                    User-Centered  <span className="d-block">Design</span>
                  </h4>
                  <div className="text">
                    It is a long established fact that a reader will be distracted by the readable content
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
                        It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using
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
          <img src="/images/icons/team-light-1-1.png" alt="img" />
        </div>
        <div className="team-shape tm-gsap-animate-circle">
          <img src="/images/icons/team-shape-1-1.png" alt="img" />
        </div>
        <div className="container">
          <div className="sec-title text-center">
            <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
              <img src="/images/icons/star.png" alt="img" />
              Our Team
            </span>
            <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
              Meet Our Experienced <br />
              <span>Team People</span>
            </h2>
          </div>
          <div className="row">
            <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".3s">
              <div className="team-block">
                <div className="inner-block">
                  <div className="image-block">
                    <img src="/images/resource/team-1-1.jpg" alt="img" />
                    <img src="/images/resource/team-1-1.jpg" alt="img" />
                  </div>
                  <div className="content-block">
                    <h4 className="title"><a href="/founder">Arwa Al Barwani</a></h4>
                    <div className="text">Developer</div>
                    <div className="social-icon">
                      <a href="#"><i className="fa-brands fa-x-twitter"></i></a>
                      <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
                      <a href="#"><i className="fa-brands fa-pinterest"></i></a>
                      <a href="#"><i className="fa-brands fa-instagram"></i></a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".5s">
              <div className="team-block">
                <div className="inner-block">
                  <div className="image-block">
                    <img src="/images/resource/team-1-2.jpg" alt="img" />
                    <img src="/images/resource/team-1-2.jpg" alt="img" />
                  </div>
                  <div className="content-block">
                    <h4 className="title"><a href="/team-details">Kristin Watson</a></h4>
                    <div className="text">Developer</div>
                    <div className="social-icon">
                      <a href="#"><i className="fa-brands fa-x-twitter"></i></a>
                      <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
                      <a href="#"><i className="fa-brands fa-pinterest"></i></a>
                      <a href="#"><i className="fa-brands fa-instagram"></i></a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".7s">
              <div className="team-block">
                <div className="inner-block">
                  <div className="image-block">
                    <img src="/images/resource/team-1-3.jpg" alt="img" />
                    <img src="/images/resource/team-1-3.jpg" alt="img" />
                  </div>
                  <div className="content-block">
                    <h4 className="title"><a href="/team-details">Bessie Cooper</a></h4>
                    <div className="text">Developer</div>
                    <div className="social-icon">
                      <a href="#"><i className="fa-brands fa-x-twitter"></i></a>
                      <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
                      <a href="#"><i className="fa-brands fa-pinterest"></i></a>
                      <a href="#"><i className="fa-brands fa-instagram"></i></a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Section Start */}
      <div className="brand-section wow fadeInUp" data-wow-delay=".3s">
        <div className="swiper brand-slider">
          <div className="swiper-wrapper">
            <div className="swiper-slide">
              <div className="brand-box-1">
                <span className="brand-img-1">
                  <img src="/images/icons/brand1-1.png" alt="img" />
                </span>
                <span className="brand-img-1">
                  <img src="/images/icons/brand1-1.png" alt="img" />
                </span>
              </div>
            </div>
            <div className="swiper-slide">
              <div className="brand-box-1">
                <span className="brand-img-1">
                  <img src="/images/icons/brand1-2.png" alt="img" />
                </span>
                <span className="brand-img-1">
                  <img src="/images/icons/brand1-2.png" alt="img" />
                </span>
              </div>
            </div>
            <div className="swiper-slide">
              <div className="brand-box-1">
                <span className="brand-img-1">
                  <img src="/images/icons/brand1-3.png" alt="img" />
                </span>
                <span className="brand-img-1">
                  <img src="/images/icons/brand1-3.png" alt="img" />
                </span>
              </div>
            </div>
            <div className="swiper-slide">
              <div className="brand-box-1">
                <span className="brand-img-1">
                  <img src="/images/icons/brand1-4.png" alt="img" />
                </span>
                <span className="brand-img-1">
                  <img src="/images/icons/brand1-4.png" alt="img" />
                </span>
              </div>
            </div>
            <div className="swiper-slide">
              <div className="brand-box-1">
                <span className="brand-img-1">
                  <img src="/images/icons/brand1-5.png" alt="img" />
                </span>
                <span className="brand-img-1">
                  <img src="/images/icons/brand1-5.png" alt="img" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Award Section */}
      <section className="award-section section-padding">
        <div className="award-shape-1">
          <img src="/images/icons/award-shape-1-2.png" alt="img" />
        </div>
        <div className="award-light-shape">
          <img src="/images/icons/award-light-1-1.png" alt="img" />
        </div>
        <div className="award-shape-2">
          <img src="/images/icons/award-shape-1-3.png" alt="img" />
        </div>
        <div className="container">
          <div className="row g-4">
            <div className="col-xl-6 col-lg-6">
              <div className="award-box-items-one">
                <div className="inner-block">
                  <div className="icon-box">
                    <span className="year">2026</span>
                    <div className="icon">
                      <img src="/images/icons/award-1-1.png" alt="img" />
                    </div>
                  </div>
                  <div className="content-box">
                    <h4 className="title">Awwwards Interior Excellence</h4>
                    <div className="text">It is a long established fact that a reader will be distracted by the readable</div>
                  </div>
                </div>
              </div>
              <div className="award-box-items-one">
                <div className="inner-block">
                  <div className="icon-box">
                    <span className="year">2023</span>
                    <div className="icon">
                      <img src="/images/icons/award-1-2.png" alt="img" />
                    </div>
                  </div>
                  <div className="content-box">
                    <h4 className="title">Awesome <br /> business models</h4>
                    <div className="text">It is a long established fact that a reader will be distracted by the readable</div>
                  </div>
                </div>
              </div>
              <div className="award-box-items-one">
                <div className="inner-block style-bottom-0">
                  <div className="icon-box">
                    <span className="year">2020</span>
                    <div className="icon">
                      <img src="/images/icons/award-1-3.png" alt="img" />
                    </div>
                  </div>
                  <div className="content-box">
                    <h4 className="title">Creative Agencies <br /> Worldwide</h4>
                    <div className="text">It is a long established fact that a reader will be distracted by the readable</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-6 col-lg-6">
              <div className="award-right-items-1">
                <div className="sec-title mb-0">
                  <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                    <img src="/images/icons/star.png" alt="img" />
                    Award Wining Company
                  </span>
                  <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                    Innovation for Business <span>Growth with Just Advertise</span>
                  </h2>
                </div>
                <div className="award-text wow fadeInUp" data-wow-delay=".2s">
                  We understand that every business is unique. That&apos;s why we offer <br /> customized solutions to meet your specific needs.
                </div>
                <div className="award-thumb tm-gsap-animate-circle">
                  <img src="/images/icons/award-shape-1-1.png" alt="img" />
                </div>
                <div className="content wow fadeInUp" data-wow-delay=".6s">
                  <h3 className="count-box"><span className="count-text" data-speed="3000" data-stop="15">3</span></h3>
                  <div className="text">
                    Years In Providing Digital Service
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
          <img src="/images/resource/contact-shape-1-2.png" alt="img" />
        </div>
        <div className="contact-image fix">
          <img data-speed=".8" src="/images/resource/contact-1-1.jpg" alt="" />
        </div>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="contact-content-1">
                <div className="sec-title mb-0">
                  <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                    <img src="/images/icons/star.png" alt="img" />
                    Contact us
                  </span>
                  <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                    Always Happy to <span className="d-xl-block">Hear from You</span>
                  </h2>
                </div>
                <div className="contact-text wow fadeInUp" data-wow-delay=".2s">
                  It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
                </div>
                <div className="contact-list-items">
                  <div className="contact-list wow fadeInUp" data-wow-delay=".4s">
                    <h4 className="title">Location</h4>
                    <div className="contact-icon">
                      <div className="icon">
                        <img src="/images/icons/location.svg" alt="" />
                      </div>
                      <p>
                        Holland Park Holland, London 7QU
                      </p>
                    </div>
                  </div>
                  <div className="line"></div>
                  <div className="contact-list wow fadeInUp" data-wow-delay=".6s">
                    <h4 className="title">Email:</h4>
                    <div className="contact-icon">
                      <div className="icon">
                        <img src="/images/icons/email.svg" alt="" />
                      </div>
                      <p>
                        <a href="/cdn-cgi/l/email-protection#a4c1dcc5c9d4c8c1e4c3c9c5cdc88ac7cbc9" className="d-block">
                          <span className="__cf_email__" data-cfemail="77120f161a071b1237101a161e1b5914181a">[email&#160;protected]</span>
                        </a>
                        <a href="/cdn-cgi/l/email-protection#365f5850590e010f0110515b575f5a1855595b">
                          info8797&amp;gmail.com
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
                  <img src="/images/resource/contact-shape-1-1.png" alt="img" />
                </div>
                <form action="#" id="contact-form" className="contact-form-box">
                  <div className="row g-4">
                    <div className="col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".2s">
                      <div className="form-clt">
                        <input type="text" placeholder="Your Name *" />
                      </div>
                    </div>
                    <div className="col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".4s">
                      <div className="form-clt">
                        <input type="text" placeholder="Email Address *" />
                      </div>
                    </div>
                    <div className="col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".6s">
                      <div className="form-clt">
                        <input type="text" placeholder="Phone *" />
                      </div>
                    </div>
                    <div className="col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".7s">
                      <div className="form-clt">
                        <input type="text" placeholder="Subject (Optional)" />
                      </div>
                    </div>
                    <div className="col-lg-12 wow fadeInUp" data-wow-delay=".8s">
                      <div className="form-clt">
                        <textarea name="message" placeholder="Type Your Message"></textarea>
                      </div>
                    </div>
                    <div className="col-lg-12 wow fadeInUp" data-wow-delay=".9s">
                      <div className="contact-button">
                        <button type="submit" className="btn-style-one">
                          <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                          <span className="btn-title">Send Message</span>
                          <span className="btn-arrow-right"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="news-section-3 fix section-padding">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-6 col-lg-8">
              <div className="sec-title text-center">
                <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                  <img src="/images/icons/star.png" alt="img" />
                  Our Blog
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  Check Out Latest News
                  <span>Update &amp; Articles</span>
                </h2>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".3s">
              <div className="blog-box">
                <div className="inner-box">
                  <div className="image-box">
                    <img src="/images/resource/news-1-1.jpg" alt="" />
                    <img src="/images/resource/news-1-1.jpg" alt="" />
                    <div className="num">20</div>
                  </div>
                  <div className="content-box">
                    <a href="/insights/details" className="post-text">Digital Agency</a>
                    <h4 className="title">
                      <a href="/insights/details">
                        Why Your Brand Needs a Strong Online Presence
                      </a>
                    </h4>
                    <a href="/insights/details" className="arrow-link">
                      Read More
                      <svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 5.60006L10.5 5.60006M12.8353 5.61358C10.6569 5.48049 6.3 6.41212 6.3 11.2034M12.8353 5.58981C10.6569 5.7229 6.3 4.79127 6.3 0" stroke="white" strokeWidth="1.5" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".5s">
              <div className="blog-box">
                <div className="inner-box">
                  <div className="image-box">
                    <img src="/images/resource/news-1-2.jpg" alt="" />
                    <img src="/images/resource/news-1-2.jpg" alt="" />
                    <div className="num">05</div>
                  </div>
                  <div className="content-box">
                    <a href="/insights/details" className="post-text">Digital Agency</a>
                    <h4 className="title">
                      <a href="/insights/details">
                        Designing User Experiences That Actually Convert
                      </a>
                    </h4>
                    <a href="/insights/details" className="arrow-link">
                      Read More
                      <svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 5.60006L10.5 5.60006M12.8353 5.61358C10.6569 5.48049 6.3 6.41212 6.3 11.2034M12.8353 5.58981C10.6569 5.7229 6.3 4.79127 6.3 0" stroke="white" strokeWidth="1.5" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".7s">
              <div className="blog-box">
                <div className="inner-box">
                  <div className="image-box">
                    <img src="/images/resource/news-1-3.jpg" alt="" />
                    <img src="/images/resource/news-1-3.jpg" alt="" />
                    <div className="num">08</div>
                  </div>
                  <div className="content-box">
                    <a href="/insights/details" className="post-text">Digital Agency</a>
                    <h4 className="title">
                      <a href="/insights/details">
                        Brand Identity Essentials
                        for Digital Businesses
                      </a>
                    </h4>
                    <a href="/insights/details" className="arrow-link">
                      Read More
                      <svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 5.60006L10.5 5.60006M12.8353 5.61358C10.6569 5.48049 6.3 6.41212 6.3 11.2034M12.8353 5.58981C10.6569 5.7229 6.3 4.79127 6.3 0" stroke="white" strokeWidth="1.5" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
