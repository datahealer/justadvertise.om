import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';

export const metadata: Metadata = { title: 'Just Advertise – SEO Services' };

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
              Grow Your Business with Data
              <span> Driven SEO</span>
            </h1>
            <div className="hero-items wow fadeInUp" data-wow-delay=".5s">
              <div className="hero-info">
                <div className="ratting-top">
                  <span>4.8 </span>
                  <div className="star">
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <div className="text">Based on 204 Reviews</div>
                  </div>
                </div>
                <div className="client-image">
                  <img src="/images/banner/client1.jpg" alt="img" className="icon-1" />
                  <img src="/images/banner/client2.jpg" alt="img" className="icon-2" />
                  <img src="/images/banner/client3.jpg" alt="img" className="icon-3" />
                  <img src="/images/banner/client4.jpg" alt="img" className="icon-4" />
                  <span>+</span>
                </div>
              </div>
              <div className="content">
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
              We are a results-driven digital agency helping modern businesses build strong online presences. Our team blends creativity and technology to deliver user-friendlydigital solutions.
            </h2>
            <div className="about-btn wow fadeInUp">
              <a href="/about" className="btn-style-one">
                <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                <span className="btn-title">Discover More</span>
                <span className="btn-arrow-right"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
              </a>
            </div>
            <div className="about-thumb wow fadeInUp" data-wow-delay=".3s">
              <img src="/images/resource/about-2-1.jpg" alt="" />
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
                  Our Service
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  Helping You Succeed
                  <span>Through Digital Services</span>
                </h2>
              </div>
              <div className="col-xl-5 col-lg-5 wow fadeInUp" data-wow-delay=".3s">
                <div className="sercice-top-text text-end">
                  <div className="top-text">
                    It is a long established fact that read will be distracted by the readable content of a page when
                  </div>
                  <a href="/services" className="btn-style-one">
                    <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                    <span className="btn-title">View All Service</span>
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
                <div className="service-block-two">
                  <div className="inner-box active" data-index="1">
                    <h4 className="title">
                      <a href="/service-details">
                        <span className="number">01</span> SEO Audit & Strategy
                      </a>
                    </h4>
                    <a href="/service-details" className="arrow-icon">
                      <i className="fa-solid fa-arrow-right"></i>
                    </a>
                  </div>
                </div>
                <div className="service-block-two">
                  <div className="inner-box" data-index="2">
                    <h4 className="title">
                      <a href="/service-details">
                        <span className="number">02</span> On-Page SEO
                      </a>
                    </h4>
                    <a href="/service-details" className="arrow-icon">
                      <i className="fa-solid fa-arrow-right"></i>
                    </a>
                  </div>
                </div>
                <div className="service-block-two">
                  <div className="inner-box" data-index="3">
                    <h4 className="title">
                      <a href="/service-details">
                        <span className="number">03</span> Technical SEO
                      </a>
                    </h4>
                    <a href="/service-details" className="arrow-icon">
                      <i className="fa-solid fa-arrow-right"></i>
                    </a>
                  </div>
                </div>
                <div className="service-block-two">
                  <div className="inner-box" data-index="4">
                    <h4 className="title">
                      <a href="/service-details">
                        <span className="number">04</span> Content Marketing
                      </a>
                    </h4>
                    <a href="/service-details" className="arrow-icon">
                      <i className="fa-solid fa-arrow-right"></i>
                    </a>
                  </div>
                </div>
                <div className="service-block-two">
                  <div className="inner-box" data-index="5">
                    <h4 className="title">
                      <a href="/service-details">
                        <span className="number">05</span> Link Building
                      </a>
                    </h4>
                    <a href="/service-details" className="arrow-icon">
                      <i className="fa-solid fa-arrow-right"></i>
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-xl-6 col-lg-6 wow fadeInUp" data-wow-delay=".5s">
                <div className="service-hover-image">
                  <div className="image-box active" data-index="1">
                    <div className="image">
                      <img src="/images/resource/service-2-1.jpg" alt="" className="hover-img" />
                      <img src="/images/resource/service-2-1.jpg" alt="" className="hover-img" />
                    </div>
                    <div className="content-box">
                      <div className="text">
                        It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using
                      </div>
                      <a href="/service-details" className="link-btn">
                        View Details
                        <svg width="19" height="16" viewBox="0 0 19 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M0 8.00008L15 8.00008M18.3361 8.01939C15.2241 7.82927 9 9.16017 9 16.0048M18.3361 7.98545C15.2241 8.17558 9 6.84467 9 0" stroke="#8B5CF6" strokeWidth="1.5" />
                        </svg>
                      </a>
                    </div>
                  </div>
                  <div className="image-box" data-index="2">
                    <div className="image">
                      <img src="/images/resource/service-2-1.jpg" alt="" className="hover-img" />
                      <img src="/images/resource/service-2-1.jpg" alt="" className="hover-img" />
                    </div>
                    <div className="content-box">
                      <div className="text">
                        It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using
                      </div>
                      <a href="/service-details" className="link-btn">
                        View Details
                        <svg width="19" height="16" viewBox="0 0 19 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M0 8.00008L15 8.00008M18.3361 8.01939C15.2241 7.82927 9 9.16017 9 16.0048M18.3361 7.98545C15.2241 8.17558 9 6.84467 9 0" stroke="#8B5CF6" strokeWidth="1.5" />
                        </svg>
                      </a>
                    </div>
                  </div>
                  <div className="image-box" data-index="3">
                    <div className="image">
                      <img src="/images/resource/service-2-1.jpg" alt="" className="hover-img" />
                      <img src="/images/resource/service-2-1.jpg" alt="" className="hover-img" />
                    </div>
                    <div className="content-box">
                      <div className="text">
                        It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using
                      </div>
                      <a href="/service-details" className="link-btn">
                        View Details
                        <svg width="19" height="16" viewBox="0 0 19 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M0 8.00008L15 8.00008M18.3361 8.01939C15.2241 7.82927 9 9.16017 9 16.0048M18.3361 7.98545C15.2241 8.17558 9 6.84467 9 0" stroke="#8B5CF6" strokeWidth="1.5" />
                        </svg>
                      </a>
                    </div>
                  </div>
                  <div className="image-box" data-index="4">
                    <div className="image">
                      <img src="/images/resource/service-2-1.jpg" alt="" className="hover-img" />
                      <img src="/images/resource/service-2-1.jpg" alt="" className="hover-img" />
                    </div>
                    <div className="content-box">
                      <div className="text">
                        It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using
                      </div>
                      <a href="/service-details" className="link-btn">
                        View Details
                        <svg width="19" height="16" viewBox="0 0 19 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M0 8.00008L15 8.00008M18.3361 8.01939C15.2241 7.82927 9 9.16017 9 16.0048M18.3361 7.98545C15.2241 8.17558 9 6.84467 9 0" stroke="#8B5CF6" strokeWidth="1.5" />
                        </svg>
                      </a>
                    </div>
                  </div>
                  <div className="image-box" data-index="5">
                    <div className="image">
                      <img src="/images/resource/service-2-1.jpg" alt="" className="hover-img" />
                      <img src="/images/resource/service-2-1.jpg" alt="" className="hover-img" />
                    </div>
                    <div className="content-box">
                      <div className="text">
                        It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using
                      </div>
                      <a href="/service-details" className="link-btn">
                        View Details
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
        </div>
      </div>

      {/* Project Section Start */}
      <section className="project-section-2 fix tm-project-area section-padding">
        <div className="container">
          <div className="sec-title text-center">
            <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
              <img src="/images/icons/star.png" alt="img" />
              Case Study
            </span>
            <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
              We Have Completed 1030+ <br /> <span>Awards Winning Projects</span>
            </h2>
          </div>
          <div className="des-portfolio-wrap">
            <div className="project-block-two des-portfolio-panel">
              <div className="inner-block">
                <div className="image-block">
                  <img src="/images/resource/project2-1.jpg" alt="" />
                </div>
                <div className="content-block">
                  <h4 className="title">
                    <a href="/portfolio-details">E-Commerce SEO Growth Campaign</a>
                  </h4>
                  <div className="tag-items">
                    <a href="/portfolio" className="tag-text">Graphic</a>
                    <span className="dot"></span>
                    <a href="/portfolio" className="tag-text">Web Design</a>
                  </div>
                </div>
              </div>
            </div>
            <div className="project-block-two des-portfolio-panel">
              <div className="inner-block">
                <div className="image-block">
                  <img src="/images/resource/project2-2.jpg" alt="" />
                </div>
                <div className="content-block">
                  <h4 className="title">
                    <a href="/portfolio-details">Local Business SEO Domination</a>
                  </h4>
                  <div className="tag-items">
                    <a href="/portfolio" className="tag-text">Graphic</a>
                    <span className="dot"></span>
                    <a href="/portfolio" className="tag-text">Web Design</a>
                  </div>
                </div>
              </div>
            </div>
            <div className="project-block-two des-portfolio-panel">
              <div className="inner-block">
                <div className="image-block">
                  <img src="/images/resource/project2-3.jpg" alt="" />
                </div>
                <div className="content-block">
                  <h4 className="title">
                    <a href="/portfolio-details">SaaS SEO Authority Build</a>
                  </h4>
                  <div className="tag-items">
                    <a href="/portfolio" className="tag-text">Graphic</a>
                    <span className="dot"></span>
                    <a href="/portfolio" className="tag-text">Web Design</a>
                  </div>
                </div>
              </div>
            </div>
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
                    Shaping The Future Through
                    <span className="d-md-block">Step-by-Step Innovation</span>
                  </h2>
                </div>
              </div>
            </div>
            <div className="line"></div>
            <div className="row">
              <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".3s">
                <div className="working-block-two">
                  <div className="step-btn">
                    Step 01
                  </div>
                  <div className="inner-block">
                    <div className="icon-box">
                      <img src="/images/icons/process-icon-2-1.png" alt="" />
                    </div>
                    <div className="dot"></div>
                    <h4 className="title">
                      Research & Audit
                    </h4>
                    <div className="text">
                      It is a long established fact that a reader will be distracted by the readable content of a page when
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".5s">
                <div className="working-block-two">
                  <div className="step-btn">
                    Step 02
                  </div>
                  <div className="inner-block">
                    <div className="icon-box">
                      <img src="/images/icons/process-icon-2-1.png" alt="" />
                    </div>
                    <div className="dot"></div>
                    <h4 className="title">
                      Strategy Planning
                    </h4>
                    <div className="text">
                      It is a long established fact that a reader will be distracted by the readable content of a page when
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".7s">
                <div className="working-block-two">
                  <div className="step-btn">
                    Step 03
                  </div>
                  <div className="inner-block">
                    <div className="icon-box">
                      <img src="/images/icons/process-icon-2-1.png" alt="" />
                    </div>
                    <div className="dot"></div>
                    <h4 className="title">
                      Implementation
                    </h4>
                    <div className="text">
                      It is a long established fact that a reader will be distracted by the readable content of a page when
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="how-it-client-wrapper wow fadeInUp" data-wow-delay=".3s">
              <div className="client-info">
                <div className="client-image">
                  <img src="/images/resource/client2-2.jpg" alt="img" className="icon-1" />
                  <img src="/images/resource/client2-3.jpg" alt="img" className="icon-2" />
                  <img src="/images/resource/client2-4.jpg" alt="img" className="icon-3" />
                  <img src="/images/resource/client2-5.jpg" alt="img" className="icon-4" />
                </div>
                <h5 className="info-title">
                  Turn Search Traffic Into Measurable Business Growth
                </h5>
              </div>
              <div className="clieng-btn">
                <div className="floower-shape">
                  <img src="/images/resource/shape-2-1.png" alt="" />
                </div>
                <a href="/contact" className="btn-style-one">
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
                  Feature
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  Advanced SEO Capabilities Built to Ignite <span>Sustainable Growth</span>
                </h2>
                <div className="feature-button">
                  <a href="/contact" className="btn-style-one mt-0 wow fadeInUp" data-wow-delay=".8s">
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
                  <img src="/images/resource/object4.png" alt="img" />
                </div>
                <div className="content">
                  <h4 className="title font-weight-500">
                    Market & Competitor
                    <span className="d-block">Research</span>
                  </h4>
                  <div className="text">
                    It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-8 col-lg-7 wow fadeInUp" data-wow-delay=".8s">
              <div className="feature-box-style3 style-2 fix">
                <div className="row align-items-center">
                  <div className="col-md-6 d-none d-xl-block">
                    <div className="image2">
                      <img src="/images/resource/robot2-1.png" alt="" />
                    </div>
                  </div>
                  <div className="col-xl-6">
                    <div className="content content-style-2">
                      <h4 className="title font-weight-500 split-text split-in-right">
                        Fast SEO Implementation Ai
                      </h4>
                      <div className="text wow fadeInUp" data-wow-delay=".3s">
                        It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-5 wow fadeInUp" data-wow-delay=".6s">
              <div className="feature-box-style4">
                <div className="image">
                  <img src="/images/resource/object5.png" alt="img" />
                </div>
                <div className="content">
                  <h4 className="title">
                    Fast Project Turnaround
                  </h4>
                  <div className="text">
                    It is a long established fact that a reader will be distracted by the readable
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
                    Have Questions in Your Mind? <br />
                    <span> Get the Answers Now</span>
                  </h2>
                </div>
              </div>
            </div>
            <div className="row justify-content-center">
              <div className="col-lg-10 wow fadeInUp" data-wow-delay=".3s">
                <div className="faq-block-two">
                  <div className="title-box">
                    <div className="content">
                      <span className="number">01</span>
                      <div className="line"></div>
                      <h5 className="title">What services does your digital agency offer?</h5>
                    </div>
                    <span className="icon"><i className="fa-sharp fa-solid fa-plus"></i></span>
                  </div>
                  <div className="content-box">
                    <div className="inner">
                      <div className="text">
                        It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a moreIt is
                      </div>
                    </div>
                  </div>
                </div>
                <div className="faq-block-two">
                  <div className="title-box">
                    <div className="content">
                      <span className="number">02</span>
                      <div className="line"></div>
                      <h5 className="title">How do you approach a new project?</h5>
                    </div>
                    <span className="icon"><i className="fa-sharp fa-solid fa-plus"></i></span>
                  </div>
                  <div className="content-box">
                    <div className="inner">
                      <div className="text">
                        It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a moreIt is
                      </div>
                    </div>
                  </div>
                </div>
                <div className="faq-block-two active">
                  <div className="title-box">
                    <div className="content">
                      <span className="number">03</span>
                      <div className="line"></div>
                      <h5 className="title">Do you provide updates on how donations are being used?</h5>
                    </div>
                    <span className="icon"><i className="fa-sharp fa-solid fa-plus"></i></span>
                  </div>
                  <div className="content-box show">
                    <div className="inner">
                      <div className="text">
                        It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a moreIt is
                      </div>
                    </div>
                  </div>
                </div>
                <div className="faq-block-two">
                  <div className="title-box">
                    <div className="content">
                      <span className="number">04</span>
                      <div className="line"></div>
                      <h5 className="title">What industries do you specialize in?</h5>
                    </div>
                    <span className="icon"><i className="fa-sharp fa-solid fa-plus"></i></span>
                  </div>
                  <div className="content-box">
                    <div className="inner">
                      <div className="text">
                        It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a moreIt is
                      </div>
                    </div>
                  </div>
                </div>
                <div className="faq-block-two">
                  <div className="title-box">
                    <div className="content">
                      <span className="number">05</span>
                      <div className="line"></div>
                      <h5 className="title">What is your pricing model or cost structure?</h5>
                    </div>
                    <span className="icon"><i className="fa-sharp fa-solid fa-plus"></i></span>
                  </div>
                  <div className="content-box">
                    <div className="inner">
                      <div className="text">
                        It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a moreIt is
                      </div>
                    </div>
                  </div>
                </div>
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
                  Our Pricing Plan
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  Select a Plan According <br />
                  <span> To Your Requirements</span>
                </h2>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".3s">
              <div className="pricing-block">
                <div className="inner-box">
                  <div className="pricing-header">
                    <h6 className="sub-title">
                      Starter Plan
                    </h6>
                    <h2 className="price">
                      <sup>$</sup>
                      399
                      <sub>/ Monthly</sub>
                    </h2>
                    <div className="pricing-flower">
                      <img src="/images/icons/pricing-flower-2-1.png" alt="" />
                    </div>
                  </div>
                  <ul className="pricing-list">
                    <li><img src="/images/icons/check-2-1.png" alt="" />Full Website SEO Audit</li>
                    <li><img src="/images/icons/check-2-1.png" alt="" />Keyword Research & Targeting</li>
                    <li><img src="/images/icons/check-2-1.png" alt="" />Market & Industry Research</li>
                    <li><img src="/images/icons/check-2-1.png" alt="" />SEO Strategy Development</li>
                    <li><img src="/images/icons/check-2-1.png" alt="" />Monthly Health Reports</li>
                  </ul>
                  <div className="pricing-button">
                    <a href="/contact" className="pricing-btn">
                      Get Started
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".5s">
              <div className="pricing-block style-2">
                <div className="inner-box">
                  <div className="recommend">Recommended</div>
                  <div className="pricing-header">
                    <h6 className="sub-title">
                      Professional Plan
                    </h6>
                    <h2 className="price">
                      <sup>$</sup>
                      660
                      <sub>/ Monthly</sub>
                    </h2>
                    <div className="pricing-flower">
                      <img src="/images/icons/pricing-flower-2-1.png" alt="" />
                    </div>
                  </div>
                  <ul className="pricing-list">
                    <li><img src="/images/icons/check-2-1.png" alt="" />Full Website SEO Audit</li>
                    <li><img src="/images/icons/check-2-1.png" alt="" />Keyword Research & Targeting</li>
                    <li><img src="/images/icons/check-2-1.png" alt="" />Market & Industry Research</li>
                    <li><img src="/images/icons/check-2-1.png" alt="" />SEO Strategy Development</li>
                    <li><img src="/images/icons/check-2-1.png" alt="" />Monthly Health Reports</li>
                  </ul>
                  <div className="pricing-button">
                    <a href="/contact" className="pricing-btn">
                      Get Started
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".7s">
              <div className="pricing-block">
                <div className="inner-box">
                  <div className="pricing-header">
                    <h6 className="sub-title">
                      Enterprise Plan
                    </h6>
                    <h2 className="price">
                      <sup>$</sup>
                      990
                      <sub>/ Monthly</sub>
                    </h2>
                    <div className="pricing-flower">
                      <img src="/images/icons/pricing-flower-2-1.png" alt="" />
                    </div>
                  </div>
                  <ul className="pricing-list">
                    <li><img src="/images/icons/check-2-1.png" alt="" />Full Website SEO Audit</li>
                    <li><img src="/images/icons/check-2-1.png" alt="" />Keyword Research & Targeting</li>
                    <li><img src="/images/icons/check-2-1.png" alt="" />Market & Industry Research</li>
                    <li><img src="/images/icons/check-2-1.png" alt="" />SEO Strategy Development</li>
                    <li><img src="/images/icons/check-2-1.png" alt="" />Monthly Health Reports</li>
                  </ul>
                  <div className="pricing-button">
                    <a href="/contact" className="pricing-btn">
                      Get Started
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section Start */}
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
                    The Best Customers Says <span>About Our Action</span>
                  </h2>
                </div>
              </div>
            </div>
            <div className="row justify-content-center align-items-center">
              <div className="col-xl-2 d-none d-xl-block">
                <button className="array-prev"><i className="fas fa-long-arrow-left"></i></button>
              </div>
              <div className="col-xl-8">
                <div className="swiper testimonial-slider-2">
                  <div className="swiper-wrapper">
                    <div className="swiper-slide">
                      <div className="testimonial-block-two">
                        <div className="inner-box">
                          <div className="quote-icon">
                            <img src="/images/icons/quote-icon-2-1.png" alt="" />
                          </div>
                          <div className="text">
                            From our very first visit, we knew this property was something special. The layout is spacious, the natural light fills every room, and the neighborhood feels both peaceful and well-connected. The entire buying process was smooth and transparent, and every detail was handled with care. We couldn’t be happier with our decision—this truly feels like home for our family.
                          </div>
                          <div className="author-info">
                            <div className="thumb"><img src="/images/resource/client2-1.jpg" alt="" /></div>
                            <div className="info">
                              <h6 className="name">Amanda Lee</h6>
                              <div className="designation">CEO, Edigital</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="swiper-slide">
                      <div className="testimonial-block-two">
                        <div className="inner-box">
                          <div className="quote-icon">
                            <img src="/images/icons/quote-icon-2-1.png" alt="" />
                          </div>
                          <div className="text">
                            From our very first visit, we knew this property was something special. The layout is spacious, the natural light fills every room, and the neighborhood feels both peaceful and well-connected. The entire buying process was smooth and transparent, and every detail was handled with care. We couldn’t be happier with our decision—this truly feels like home for our family.
                          </div>
                          <div className="author-info">
                            <div className="thumb"><img src="/images/resource/client2-1.jpg" alt="" /></div>
                            <div className="info">
                              <h6 className="name">Amanda Lee</h6>
                              <div className="designation">CEO, Edigital</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="swiper-slide">
                      <div className="testimonial-block-two">
                        <div className="inner-box">
                          <div className="quote-icon">
                            <img src="/images/icons/quote-icon-2-1.png" alt="" />
                          </div>
                          <div className="text">
                            From our very first visit, we knew this property was something special. The layout is spacious, the natural light fills every room, and the neighborhood feels both peaceful and well-connected. The entire buying process was smooth and transparent, and every detail was handled with care. We couldn’t be happier with our decision—this truly feels like home for our family.
                          </div>
                          <div className="author-info">
                            <div className="thumb"><img src="/images/resource/client2-1.jpg" alt="" /></div>
                            <div className="info">
                              <h6 className="name">Amanda Lee</h6>
                              <div className="designation">CEO, Edigital</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="swiper-slide">
                      <div className="testimonial-block-two">
                        <div className="inner-box">
                          <div className="quote-icon">
                            <img src="/images/icons/quote-icon-2-1.png" alt="" />
                          </div>
                          <div className="text">
                            From our very first visit, we knew this property was something special. The layout is spacious, the natural light fills every room, and the neighborhood feels both peaceful and well-connected. The entire buying process was smooth and transparent, and every detail was handled with care. We couldn’t be happier with our decision—this truly feels like home for our family.
                          </div>
                          <div className="author-info">
                            <div className="thumb"><img src="/images/resource/client2-1.jpg" alt="" /></div>
                            <div className="info">
                              <h6 className="name">Amanda Lee</h6>
                              <div className="designation">CEO, Edigital</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="swiper-dot text-center mt-5">
                    <div className="dot"></div>
                  </div>
                </div>
              </div>
              <div className="col-xl-2 text-end d-none d-xl-block">
                <button className="array-next"><i className="fas fa-long-arrow-right"></i></button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Award Section Start */}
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
                  Awards
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  Innovation for Business
                  <span>Growth with Just Advertise</span>
                </h2>
              </div>
              <div className="col-xl-4">
                <div className="text">
                  It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-xl-3 col-lg-4 wow fadeInUp" data-wow-delay=".3s">
              <div className="award-image1">
                <img src="/images/icons/awards.png" alt="" />
              </div>
            </div>
            <div className="col-xl-9 col-lg-8 mt-4 mt-lg-0 wow fadeInUp" data-wow-delay=".5s">
              <div className="award-block-two">
                <div className="list-item">
                  <div className="content-box">
                    <div className="title-box">
                      <div className="year">
                        2026
                      </div>
                      <h5 className="title">
                        Best SEO Agency
                      </h5>
                    </div>
                    <div className="right-text">
                      <div className="text">
                        Excellence
                      </div>
                      <a href="/about" className="arrow-icon">
                        <img src="/images/icons/arrow.png" alt="" />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="list-item">
                  <div className="content-box">
                    <div className="title-box">
                      <div className="year">
                        2024
                      </div>
                      <h5 className="title">
                        Excellence in Technical SEO
                      </h5>
                    </div>
                    <div className="right-text">
                      <div className="text">
                        Innovation
                      </div>
                      <a href="/about" className="arrow-icon">
                        <img src="/images/icons/arrow.png" alt="" />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="list-item">
                  <div className="content-box">
                    <div className="title-box">
                      <div className="year">
                        2023
                      </div>
                      <h5 className="title">
                        Innovation in Search Optimization
                      </h5>
                    </div>
                    <div className="right-text">
                      <div className="text">
                        Technical
                      </div>
                      <a href="/about" className="arrow-icon">
                        <img src="/images/icons/arrow.png" alt="" />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="list-item">
                  <div className="content-box">
                    <div className="title-box">
                      <div className="year">
                        2022
                      </div>
                      <h5 className="title">
                        Client Satisfaction Award
                      </h5>
                    </div>
                    <div className="right-text">
                      <div className="text">
                        Trusted
                      </div>
                      <a href="/about" className="arrow-icon">
                        <img src="/images/icons/arrow.png" alt="" />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="list-item">
                  <div className="content-box">
                    <div className="title-box">
                      <div className="year">
                        2021
                      </div>
                      <h5 className="title">
                        Best SEO Agency
                      </h5>
                    </div>
                    <div className="right-text">
                      <div className="text">
                        Industry
                      </div>
                      <a href="/about" className="arrow-icon">
                        <img src="/images/icons/arrow.png" alt="" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section Start */}
      <section className="team-section-2 scale-up-img">
        <div className="team-light d-none d-xxl-block">
          <img src="/images/icons/team-light-2-1.png" alt="" />
        </div>
        <div className="team-vec tm-gsap-animate-circle d-none d-xxl-block">
          <img src="/images/icons/team-vec-2-1.png" alt="" />
        </div>
        <div className="team-inner-2 section-padding pb-0 bg-cover" style={{ backgroundImage: "url('/images/background/team-bg-2-1.jpg')" }}>
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-xl-6 col-lg-8">
                <div className="sec-title text-center">
                  <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                    <img src="/images/icons/star.png" alt="img" />
                    Our Team
                  </span>
                  <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                    Meet Our Experienced
                    <span>Team People</span>
                  </h2>
                </div>
              </div>
            </div>
          </div>
          <div className="team-outer-box">
            <div className="team-bg-image fix">
              <img data-speed="0.4" src="/images/resource/team-bg-image.jpg" alt="" className="scale-up" />
            </div>
            <div className="team-block-two">
              <div className="inner-block style-one">
                <div className="dot"></div>
                <div className="author-info">
                  <div className="inner-info">
                    <h4 className="name"><a href="/team-details">Michael Turner</a></h4>
                    <div className="designation">Furniture Craftsman</div>
                    <ul className="social-info">
                      <li><a href="#"><i className="fa-brands fa-facebook-f"></i></a></li>
                      <li><a href="#"><i className="fa-brands fa-twitter"></i></a></li>
                      <li><a href="#"><i className="fa-brands fa-instagram"></i></a></li>
                      <li><a href="#"><i className="fa-brands fa-youtube"></i></a></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="team-block-two">
              <div className="inner-block style-two">
                <div className="dot"></div>
                <div className="author-info">
                  <div className="inner-info">
                    <h4 className="name"><a href="/team-details">Michael Turner</a></h4>
                    <div className="designation">Furniture Craftsman</div>
                    <ul className="social-info">
                      <li><a href="#"><i className="fa-brands fa-facebook-f"></i></a></li>
                      <li><a href="#"><i className="fa-brands fa-twitter"></i></a></li>
                      <li><a href="#"><i className="fa-brands fa-instagram"></i></a></li>
                      <li><a href="#"><i className="fa-brands fa-youtube"></i></a></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="team-block-two">
              <div className="inner-block style-three">
                <div className="dot"></div>
                <div className="author-info">
                  <div className="inner-info">
                    <h4 className="name"><a href="/team-details">Michael Turner</a></h4>
                    <div className="designation">Furniture Craftsman</div>
                    <ul className="social-info">
                      <li><a href="#"><i className="fa-brands fa-facebook-f"></i></a></li>
                      <li><a href="#"><i className="fa-brands fa-twitter"></i></a></li>
                      <li><a href="#"><i className="fa-brands fa-instagram"></i></a></li>
                      <li><a href="#"><i className="fa-brands fa-youtube"></i></a></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="team-block-two">
              <div className="inner-block style-four">
                <div className="dot"></div>
                <div className="author-info">
                  <div className="inner-info">
                    <h4 className="name"><a href="/team-details">Michael Turner</a></h4>
                    <div className="designation">Furniture Craftsman</div>
                    <ul className="social-info">
                      <li><a href="#"><i className="fa-brands fa-facebook-f"></i></a></li>
                      <li><a href="#"><i className="fa-brands fa-twitter"></i></a></li>
                      <li><a href="#"><i className="fa-brands fa-instagram"></i></a></li>
                      <li><a href="#"><i className="fa-brands fa-youtube"></i></a></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="team-block-two">
              <div className="inner-block style-five">
                <div className="dot"></div>
                <div className="author-info">
                  <div className="inner-info">
                    <h4 className="name"><a href="/team-details">Michael Turner</a></h4>
                    <div className="designation">Furniture Craftsman</div>
                    <ul className="social-info">
                      <li><a href="#"><i className="fa-brands fa-facebook-f"></i></a></li>
                      <li><a href="#"><i className="fa-brands fa-twitter"></i></a></li>
                      <li><a href="#"><i className="fa-brands fa-instagram"></i></a></li>
                      <li><a href="#"><i className="fa-brands fa-youtube"></i></a></li>
                    </ul>
                  </div>
                </div>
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
                  Our Blog
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  Check Out Latest News
                  <span>Update & Articles</span>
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
