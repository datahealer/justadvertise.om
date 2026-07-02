import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';

export const metadata: Metadata = { title: 'Just Advertise – Website Development' };

export default function Page() {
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
            <a href="/cdn-cgi/l/email-protection#caa3a4aca58aafb2aba7baa6afe4a9a5a7"><span className="__cf_email__" data-cfemail="95f0edf4f8e5f9f0d5f2f8f4fcf9bbf6faf8">[email&#160;protected]</span></a>
          </div>
          <div className="social-icon-items">
            <div className="line"></div>
            <span>FOLLOW US -</span>
            <div className="social-icon">
              <a href="#"><i className="fa-brands fa-x-twitter"></i></a>
              <a href="#"><i className="fab fa-facebook-f"></i></a>
              <a href="#"><i className="fab fa-pinterest-p"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
            </div>
          </div>
          <div className="container">
            <div className="row g-4 align-items-end">
              <div className="col-xl-8 col-lg-7">
                <h1 className="hero-title char-animation">
                  Smart Solutions For A Digital  <br />
                  <span className="icon"><img src="/images/icons/hero-icon.png" alt="img" /></span>
                  World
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
                    <a href="/about">
                      Risk assessment
                    </a>
                    <a href="/about">
                      Virtualization
                    </a>
                  </div>
                  <div className="text wow fadeInUp" data-wow-delay=".5s">
                    Just Advertise is a full-service IT consulting and software development company that helps small to medium businesses automate processes
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="hero-image wow fadeInUp" data-wow-delay=".5s">
            <a href="/contact" className="circle-box">
              <span className="">
                get <i className="fa-sharp fa-regular fa-arrow-up-right"></i>  <span className="d-block">started</span>
              </span>
            </a>
            <img src="/images/banner/hero-image-3-1.jpg" alt="" />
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
            Partnering with leading global brands
            <span className="line2"></span>
          </div>
          <div className="swiper brand-slider-3">
            <div className="swiper-wrapper">
              <div className="swiper-slide">
                <div className="brand-box-2">
                  <span className="brand-img-1">
                    <img src="/images/resource/brand-3-1.png" alt="img" />
                  </span>
                  <span className="brand-img-1">
                    <img src="/images/resource/brand-3-1.png" alt="img" />
                  </span>
                </div>
              </div>
              <div className="swiper-slide">
                <div className="brand-box-2">
                  <span className="brand-img-1">
                    <img src="/images/resource/brand-3-2.png" alt="img" />
                  </span>
                  <span className="brand-img-1">
                    <img src="/images/resource/brand-3-2.png" alt="img" />
                  </span>
                </div>
              </div>
              <div className="swiper-slide">
                <div className="brand-box-2">
                  <span className="brand-img-1">
                    <img src="/images/resource/brand-3-3.png" alt="img" />
                  </span>
                  <span className="brand-img-1">
                    <img src="/images/resource/brand-3-3.png" alt="img" />
                  </span>
                </div>
              </div>
              <div className="swiper-slide">
                <div className="brand-box-2">
                  <span className="brand-img-1">
                    <img src="/images/resource/brand-3-4.png" alt="img" />
                  </span>
                  <span className="brand-img-1">
                    <img src="/images/resource/brand-3-4.png" alt="img" />
                  </span>
                </div>
              </div>
              <div className="swiper-slide">
                <div className="brand-box-2">
                  <span className="brand-img-1">
                    <img src="/images/resource/brand-3-5.png" alt="img" />
                  </span>
                  <span className="brand-img-1">
                    <img src="/images/resource/brand-3-5.png" alt="img" />
                  </span>
                </div>
              </div>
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
                <img src="/images/icons/star.png" alt="img" />
                Who We Are
              </span>
            </div>
            <div className="col-lg-8">
              <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                We build smart digital systems and user-first experiences for brands <span> ready to grow</span>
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
                  <img src="/images/resource/about-3-1.jpg" alt="" />
                </div>
                <div className="about-content-3 wow fadeInUp" data-wow-delay=".5s">
                  <h3 className="count-box"><span className="count-text" data-speed="3000" data-stop="25">5</span><span className="plus">+</span></h3>
                  <div className="text">
                    Over $25 million in funding has been secured with our guidance.
                  </div>
                  <ul className="about-list">
                    <li>
                      Lorem ipsum dolor sit amet, conse
                    </li>
                    <li>
                      Powering Change Through
                    </li>
                    <li>
                      Just Advertise is a full-service IT consulting
                    </li>
                    <li>
                      It is a long established fact that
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
                      Regular Updates
                    </h4>
                    <div className="text">
                      Lorem ipsum dolor sit amet, conse ctetur sadipiscing elit, sed
                    </div>
                  </div>
                </div>
                <div className="icon-box-1 bb-none">
                  <div className="icon">
                    <img src="/images/icons/about-icon3-2.png" alt="" />
                  </div>
                  <div className="content">
                    <h4 className="title">
                      Security Updates
                    </h4>
                    <div className="text">
                      Lorem ipsum dolor sit amet, conse ctetur sadipiscing elit, sed
                    </div>
                  </div>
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

      {/* Service Section Start */}
      <section className="service-section-3 section-padding pt-0">
        <div className="service-light">
          <img src="/images/resource/service-light-3-1.png" alt="" />
        </div>
        <div className="service-inner-3 section-padding bg-cover" style={{ backgroundImage: "url('/images/background/service-bg-3-1.jpg')" }}>
          <div className="service-vec tm-gsap-animate-circle d-none d-xxl-block">
            <img src="/images/resource/service-vec-3-1.png" alt="img" />
          </div>
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-xl-8 col-lg-9">
                <div className="sec-title text-center mb-60">
                  <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                    <img src="/images/icons/star.png" alt="img" />
                    Our Service
                  </span>
                  <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                    Professional IT Services for Modern <span>Businesses</span>
                  </h2>
                </div>
              </div>
            </div>
            <div className="service-block-three wow fadeInUp" data-wow-delay=".2s">
              <div className="inner-box">
                <div className="image-box"><a href="/service-details"><img src="/images/resource/service-3-1.jpg" alt="" /></a></div>
                <div className="content-box">
                  <div className="content">
                    <h4 className="title"><a href="/service-details">Website Development</a></h4>
                    <div className="text">
                      Branding / Development
                    </div>
                  </div>
                  <ul className="service-list-item">
                    <li>
                      UX/UI Design
                    </li>
                    <li>
                      Prototyping
                    </li>
                    <li>
                      Development
                    </li>
                  </ul>
                  <div className="icon-box"><a href="/service-details"><i className="icon fa-regular fa-arrow-right"></i></a></div>
                </div>
              </div>
            </div>
            <div className="service-block-three wow fadeInUp" data-wow-delay=".4s">
              <div className="inner-box active">
                <div className="image-box"><a href="/service-details"><img src="/images/resource/service-3-1.jpg" alt="" /></a></div>
                <div className="content-box">
                  <div className="content">
                    <h4 className="title"><a href="/service-details">UI/UX Design</a></h4>
                    <div className="text">
                      Branding / Development
                    </div>
                  </div>
                  <ul className="service-list-item">
                    <li>
                      UX/UI Design
                    </li>
                    <li>
                      Prototyping
                    </li>
                    <li>
                      Development
                    </li>
                  </ul>
                  <div className="icon-box"><a href="/service-details"><i className="icon fa-regular fa-arrow-right"></i></a></div>
                </div>
              </div>
            </div>
            <div className="service-block-three wow fadeInUp" data-wow-delay=".6s">
              <div className="inner-box">
                <div className="image-box"><a href="/service-details"><img src="/images/resource/service-3-1.jpg" alt="" /></a></div>
                <div className="content-box">
                  <div className="content">
                    <h4 className="title"><a href="/service-details">Cloud Solutions</a></h4>
                    <div className="text">
                      Branding / Development
                    </div>
                  </div>
                  <ul className="service-list-item">
                    <li>
                      UX/UI Design
                    </li>
                    <li>
                      Prototyping
                    </li>
                    <li>
                      Development
                    </li>
                  </ul>
                  <div className="icon-box"><a href="/service-details"><i className="icon fa-regular fa-arrow-right"></i></a></div>
                </div>
              </div>
            </div>
            <div className="service-block-three wow fadeInUp" data-wow-delay=".8s">
              <div className="inner-box bb-bottom-add">
                <div className="image-box"><a href="/service-details"><img src="/images/resource/service-3-1.jpg" alt="" /></a></div>
                <div className="content-box">
                  <div className="content">
                    <h4 className="title"><a href="/service-details">Digital Marketing</a></h4>
                    <div className="text">
                      Branding / Development
                    </div>
                  </div>
                  <ul className="service-list-item">
                    <li>
                      UX/UI Design
                    </li>
                    <li>
                      Prototyping
                    </li>
                    <li>
                      Development
                    </li>
                  </ul>
                  <div className="icon-box"><a href="/service-details"><i className="icon fa-regular fa-arrow-right"></i></a></div>
                </div>
              </div>
            </div>
            <div className="service-button wow fadeInUp" data-wow-delay=".3s">
              <a href="/services" className="btn-style-one">
                <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                <span className="btn-title">Discover More</span>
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
            <div className="marquee-group">
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Digital Agency</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Smart & Efficient</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Powerful Performance</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Digital Excellence</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Growth Platform</div>
            </div>
            <div className="marquee-group">
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Digital Agency</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Smart & Efficient</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Powerful Performance</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Digital Excellence</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Growth Platform</div>
            </div>
            <div className="marquee-group">
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Digital Agency</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Smart & Efficient</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Powerful Performance</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Digital Excellence</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Growth Platform</div>
            </div>
            <div className="marquee-group">
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Digital Agency</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Smart & Efficient</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Powerful Performance</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Digital Excellence</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Growth Platform</div>
            </div>
            <div className="marquee-group">
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Digital Agency</div>
              <div className="text"><img src="/images/icons/star1-2.svg" alt="img" />Smart & Efficient</div>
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
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Smart & Efficient</div>
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Powerful Performance</div>
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Digital Excellence</div>
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Growth Platform</div>
            </div>
            <div className="marquee-group">
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Digital Agency</div>
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Smart & Efficient</div>
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Powerful Performance</div>
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Digital Excellence</div>
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Growth Platform</div>
            </div>
            <div className="marquee-group">
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Digital Agency</div>
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Smart & Efficient</div>
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Powerful Performance</div>
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Digital Excellence</div>
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Growth Platform</div>
            </div>
            <div className="marquee-group">
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Digital Agency</div>
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Smart & Efficient</div>
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Powerful Performance</div>
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Digital Excellence</div>
              <div className="text"><img src="/images/icons/star1-1.svg" alt="img" />Growth Platform</div>
            </div>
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
                  <img src="/images/icons/star.png" alt="img" />
                  Case Study
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  Selected Case Studies That Reflect <span>Our Expertise</span>
                </h2>
              </div>
              <div className="project-block-three wow fadeInUp" data-wow-delay=".5s">
                <div className="inner-block">
                  <div className="image-block">
                    <img className="hover-img " src="/images/resource/project3-1.jpg" alt="" />
                    <img className="hover-img " src="/images/resource/project3-1.jpg" alt="" />
                    <div className="tag-items">
                      <a href="/portfolio">Design</a>
                      <a href="/portfolio">UI/UX Design</a>
                      <a href="/portfolio">Branding</a>
                    </div>
                  </div>
                  <div className="content-block">
                    <div className="text">
                      09 October, 2025
                    </div>
                    <h4 className="title">
                      <a href="/portfolio-details">Legacy System Migration to cloud</a>
                    </h4>
                  </div>
                </div>
              </div>
              <div className="project-block-three wow fadeInUp" data-wow-delay=".5s">
                <div className="inner-block style-height-2">
                  <div className="image-block">
                    <img className="hover-img " src="/images/resource/project3-2.jpg" alt="" />
                    <img className="hover-img " src="/images/resource/project3-2.jpg" alt="" />
                    <div className="tag-items">
                      <a href="/portfolio">Design</a>
                      <a href="/portfolio">UI/UX Design</a>
                      <a href="/portfolio">Branding</a>
                    </div>
                  </div>
                  <div className="content-block">
                    <div className="text">
                      09 October, 2025
                    </div>
                    <h4 className="title">
                      <a href="/portfolio-details">Hybrid & Progressive Web Apps</a>
                    </h4>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-6">
              <div className="project-block-three wow fadeInUp" data-wow-delay=".3s">
                <div className="inner-block top-margin-none">
                  <div className="image-block">
                    <img className="hover-img " src="/images/resource/project3-3.jpg" alt="" />
                    <img className="hover-img " src="/images/resource/project3-3.jpg" alt="" />
                    <div className="tag-items">
                      <a href="/portfolio">Design</a>
                      <a href="/portfolio">UI/UX Design</a>
                      <a href="/portfolio">Branding</a>
                    </div>
                  </div>
                  <div className="content-block">
                    <div className="text">
                      09 October, 2025
                    </div>
                    <h4 className="title">
                      <a href="/portfolio-details">Enterprise Mobile Solutions</a>
                    </h4>
                  </div>
                </div>
              </div>
              <div className="project-block-three wow fadeInUp" data-wow-delay=".5s">
                <div className="inner-block style-height-2">
                  <div className="image-block">
                    <img className="hover-img " src="/images/resource/project3-4.jpg" alt="" />
                    <img className="hover-img " src="/images/resource/project3-4.jpg" alt="" />
                    <div className="tag-items">
                      <a href="/portfolio">Design</a>
                      <a href="/portfolio">UI/UX Design</a>
                      <a href="/portfolio">Branding</a>
                    </div>
                  </div>
                  <div className="content-block">
                    <div className="text">
                      09 October, 2025
                    </div>
                    <h4 className="title">
                      <a href="/portfolio-details">Load Balancing & Scaling Solutions</a>
                    </h4>
                  </div>
                </div>
                <div className="project-button wt-hover-btn-wrapper text-center wow fadeInUp" data-wow-delay=".4s">
                  <a href="/portfolio" className="project-btn wt-hover-btn wt-hover-btn-item">
                    View All Work
                    <span className="d-block"><img src="/images/resource/arrow.png" alt="img" /></span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Award Section Start */}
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
                <img src="/images/icons/star.png" alt="img" />
                Working Process
              </span>
              <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                Shaping the Future Through <br /> Step-by- <span>Step Innovation</span>
              </h2>
            </div>
            <div className="row">
              <div className="client-gallery-wraper">
                <div className="options">
                  <div className="option active wow fadeInUp" data-wow-delay=".2s">
                    <div className="client-content">
                      <div className="search-icon">
                        <div className="count"><span>.</span> 01</div>
                      </div>
                      <div className="default-content">
                        <div>
                          <h4 className="title">Discover & Analyses</h4>
                          <div className="text">We understand business goals analyze requirements, and identify  </div>
                        </div>
                      </div>
                      <div className="label">
                        <div className="info">
                          <div className="cont">
                            <div className="count"><span>.</span> 01</div>
                            <div className="lg-count">01</div>
                            <h4 className="sub-title">Discover & Analyses</h4>
                            <div className="text">
                              After launch, we provide continuous monitoring, maintenance and support to ensure long-term success
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="option wow fadeInUp" data-wow-delay=".4s">
                    <div className="client-content">
                      <div className="search-icon">
                        <div className="count"><span>.</span> 02</div>
                      </div>
                      <div className="default-content">
                        <div>
                          <h4 className="title">Plan & Design</h4>
                          <div className="text">Our team creates a strategic plan and designs user-focused</div>
                        </div>
                      </div>
                      <div className="label">
                        <div className="info">
                          <div className="cont">
                            <div className="count"><span>.</span> 02</div>
                            <div className="lg-count">02</div>
                            <h4 className="sub-title">Plan & Design</h4>
                            <div className="text">
                              After launch, we provide continuous monitoring, maintenance and support to ensure long-term success
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="option wow fadeInUp" data-wow-delay=".6s">
                    <div className="client-content">
                      <div className="search-icon">
                        <div className="count"><span>.</span> 03</div>
                      </div>
                      <div className="default-content">
                        <div>
                          <h4 className="title">Develop & Implement</h4>
                          <div className="text">We develop, test, and implement the solution using modern  </div>
                        </div>
                      </div>
                      <div className="label">
                        <div className="info">
                          <div className="cont">
                            <div className="count"><span>.</span> 03</div>
                            <div className="lg-count">03</div>
                            <h4 className="sub-title">Develop & Implement</h4>
                            <div className="text">
                              After launch, we provide continuous monitoring, maintenance and support to ensure long-term success
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="option wow fadeInUp" data-wow-delay=".8s">
                    <div className="client-content">
                      <div className="search-icon">
                        <div className="count"><span>.</span> 04</div>
                      </div>
                      <div className="default-content">
                        <div>
                          <h4 className="title">Launch & Support</h4>
                          <div className="text">We develop, test, and implement the solution using modern  </div>
                        </div>
                      </div>
                      <div className="label">
                        <div className="info">
                          <div className="cont">
                            <div className="count"><span>.</span> 04</div>
                            <div className="lg-count">04</div>
                            <h4 className="sub-title">Launch & Support</h4>
                            <div className="text">
                              After launch, we provide continuous monitoring, maintenance and support to ensure long-term success
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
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
                  <img src="/images/icons/star.png" alt="img" />
                  Our Experts
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  Meet Our Experienced
                  <span>Team People</span>
                </h2>
              </div>
              <div className="col-xl-3 col-lg-4 wow fadeInUp" data-wow-delay=".3s">
                <div className="project-btn text-center text-lg-end">
                  <a href="/team" className="btn-style-one">
                    <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                    <span className="btn-title">View All Experts</span>
                    <span className="btn-arrow-right"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-xl-3 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".2s">
              <div className="team-block-three">
                <div className="inner-block">
                  <div className="image-block">
                    <img src="/images/resource/team-3-1.jpg" alt="" />
                    <img src="/images/resource/team-3-1.jpg" alt="" />
                  </div>
                  <div className="content-block">
                    <h4 className="title">
                      <a href="/team-details">Ethan Roberts</a>
                    </h4>
                    <div className="text">
                      Project Managers
                    </div>
                    <div className="social-icon">
                      <a href="#"><i className="fa-brands fa-x-twitter"></i></a>
                      <a href="#"><i className="fab fa-facebook-f"></i></a>
                      <a href="#"><i className="fab fa-pinterest-p"></i></a>
                      <a href="#"><i className="fab fa-instagram"></i></a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".4s">
              <div className="team-block-three">
                <div className="inner-block">
                  <div className="image-block">
                    <img src="/images/resource/team-3-2.jpg" alt="" />
                    <img src="/images/resource/team-3-2.jpg" alt="" />
                  </div>
                  <div className="content-block">
                    <h4 className="title">
                      <a href="/team-details">Ethan Roberts</a>
                    </h4>
                    <div className="text">
                      Project Managers
                    </div>
                    <div className="social-icon">
                      <a href="#"><i className="fa-brands fa-x-twitter"></i></a>
                      <a href="#"><i className="fab fa-facebook-f"></i></a>
                      <a href="#"><i className="fab fa-pinterest-p"></i></a>
                      <a href="#"><i className="fab fa-instagram"></i></a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".6s">
              <div className="team-block-three">
                <div className="inner-block">
                  <div className="image-block">
                    <img src="/images/resource/team-3-3.jpg" alt="" />
                    <img src="/images/resource/team-3-3.jpg" alt="" />
                  </div>
                  <div className="content-block">
                    <h4 className="title">
                      <a href="/team-details">Ethan Roberts</a>
                    </h4>
                    <div className="text">
                      Project Managers
                    </div>
                    <div className="social-icon">
                      <a href="#"><i className="fa-brands fa-x-twitter"></i></a>
                      <a href="#"><i className="fab fa-facebook-f"></i></a>
                      <a href="#"><i className="fab fa-pinterest-p"></i></a>
                      <a href="#"><i className="fab fa-instagram"></i></a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".8s">
              <div className="team-block-three">
                <div className="inner-block">
                  <div className="image-block">
                    <img src="/images/resource/team-3-4.jpg" alt="" />
                    <img src="/images/resource/team-3-4.jpg" alt="" />
                  </div>
                  <div className="content-block">
                    <h4 className="title">
                      <a href="/team-details">Ethan Roberts</a>
                    </h4>
                    <div className="text">
                      Project Managers
                    </div>
                    <div className="social-icon">
                      <a href="#"><i className="fa-brands fa-x-twitter"></i></a>
                      <a href="#"><i className="fab fa-facebook-f"></i></a>
                      <a href="#"><i className="fab fa-pinterest-p"></i></a>
                      <a href="#"><i className="fab fa-instagram"></i></a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Award Section Start */}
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
                <img src="/images/icons/star.png" alt="img" />
                Award Wining Company
              </span>
              <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                Innovation for Business  <br /> <span>Growth with Just Advertise</span>
              </h2>
              <div className="text mt-3 wow fadeInUp">
                We understand that every business is unique. That's why we offer <br className="d-nond d-md-block" /> customized solutions to meet your specific needs.
              </div>
            </div>
            <div className="award-block-three wow fadeInUp">
              <div className="list-item border-add">
                <div className="text-left-items">
                  <div className="text">2018-2019</div>
                  <h5 className="title">UI Behance</h5>
                </div>
                <div className="text-2">x14</div>
                <div className="hover-image d-none d-md-block bg-cover" style={{ backgroundImage: "url('/images/resource/award-3-1.png')" }}></div>
              </div>
              <div className="list-item wow fadeInUp" data-wow-delay=".2s">
                <div className="text-left-items">
                  <div className="text">2018-2019</div>
                  <h5 className="title">UI Behance</h5>
                </div>
                <div className="text-2">x14</div>
                <div className="hover-image d-none d-md-block bg-cover" style={{ backgroundImage: "url('/images/resource/award-3-1.png')" }}></div>
              </div>
              <div className="list-item wow fadeInUp" data-wow-delay=".4s">
                <div className="text-left-items">
                  <div className="text">2021-2022</div>
                  <h5 className="title">Awwwards</h5>
                </div>
                <div className="text-2">x36</div>
                <div className="hover-image d-none d-md-block bg-cover" style={{ backgroundImage: "url('/images/resource/award-3-1.png')" }}></div>
              </div>
              <div className="list-item wow fadeInUp" data-wow-delay=".6s">
                <div className="text-left-items">
                  <div className="text">2022-2023</div>
                  <h5 className="title">CSS winner</h5>
                </div>
                <div className="text-2">x08</div>
                <div className="hover-image d-none d-md-block bg-cover" style={{ backgroundImage: "url('/images/resource/award-3-1.png')" }}></div>
              </div>
              <div className="list-item wow fadeInUp" data-wow-delay=".7s">
                <div className="text-left-items">
                  <div className="text">2023-2024</div>
                  <h5 className="title">Envato</h5>
                </div>
                <div className="text-2">x28</div>
                <div className="hover-image d-none d-md-block bg-cover" style={{ backgroundImage: "url('/images/resource/award-3-1.png')" }}></div>
              </div>
              <div className="list-item wow fadeInUp" data-wow-delay=".9s">
                <div className="text-left-items">
                  <div className="text">2024-2025</div>
                  <h5 className="title">Dribbble</h5>
                </div>
                <div className="text-2">x40</div>
                <div className="hover-image d-none d-md-block bg-cover" style={{ backgroundImage: "url('/images/resource/award-3-1.png')" }}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section Start */}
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
                  <img src="/images/icons/star.png" alt="img" />
                  Our Testimonial
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  What Our Happy Clients <br />
                  Say <span>About Us</span>
                </h2>
              </div>
              <div className="col-xl-4 col-lg-5 wow fadeInUp" data-wow-delay=".3s">
                <div className="client-top-items justify-content-start justify-content-xl-end">
                  <div className="client-image">
                    <img src="/images/resource/client3-1.jpg" alt="img" className="icon-1" />
                    <img src="/images/resource/client3-2.jpg" alt="img" className="icon-2" />
                    <img src="/images/resource/client3-3.jpg" alt="img" className="icon-3" />
                  </div>
                  <div className="text">
                    Worldwide Brand & <br className="d-block" /> Customers
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="swiper testimonial-slider-3">
          <div className="swiper-wrapper gt-slide-transtion">
            <div className="swiper-slide gt-brand-slide-element">
              <div className="testimonial-block-three">
                <div className="inner-box">
                  <div className="quote-icon">
                    <img src="/images/icons/quote-icon-3-1.png" alt="" />
                  </div>
                  <div className="text">
                    As we scaled from startup to enterprise, Just Advertise guided our complete digital transformation. Their strategic roadmap, cloud migration expertise, and change management support
                  </div>
                  <div className="infu">
                    <div className="image">
                      <img src="/images/resource/client3-1.jpg" alt="" />
                    </div>
                    <div className="name-info">
                      <h5 className="name">Michael Thompson</h5>
                      <span>CEO, Bright Solutions</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="swiper-slide gt-brand-slide-element">
              <div className="testimonial-block-three">
                <div className="inner-box">
                  <div className="quote-icon">
                    <img src="/images/icons/quote-icon-3-1.png" alt="" />
                  </div>
                  <div className="text">
                    As we scaled from startup to enterprise, Just Advertise guided our complete digital transformation. Their strategic roadmap, cloud migration expertise, and change management support
                  </div>
                  <div className="infu">
                    <div className="image">
                      <img src="/images/resource/client3-2.jpg" alt="" />
                    </div>
                    <div className="name-info">
                      <h5 className="name">Wade Warren</h5>
                      <span>Marketing Director</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="swiper-slide gt-brand-slide-element">
              <div className="testimonial-block-three">
                <div className="inner-box">
                  <div className="quote-icon">
                    <img src="/images/icons/quote-icon-3-1.png" alt="" />
                  </div>
                  <div className="text">
                    As we scaled from startup to enterprise, Just Advertise guided our complete digital transformation. Their strategic roadmap, cloud migration expertise, and change management support
                  </div>
                  <div className="infu">
                    <div className="image">
                      <img src="/images/resource/client3-3.jpg" alt="" />
                    </div>
                    <div className="name-info">
                      <h5 className="name">Arlene McCoy</h5>
                      <span>Data Analyst</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="swiper-slide gt-brand-slide-element">
              <div className="testimonial-block-three">
                <div className="inner-box">
                  <div className="quote-icon">
                    <img src="/images/icons/quote-icon-3-1.png" alt="" />
                  </div>
                  <div className="text">
                    As we scaled from startup to enterprise, Just Advertise guided our complete digital transformation. Their strategic roadmap, cloud migration expertise, and change management support
                  </div>
                  <div className="infu">
                    <div className="image">
                      <img src="/images/resource/client3-1.jpg" alt="" />
                    </div>
                    <div className="name-info">
                      <h5 className="name">Michael Thompson</h5>
                      <span>CEO, Bright Solutions</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="swiper testimonial-slider-4">
          <div className="swiper-wrapper gt-slide-transtion">
            <div className="swiper-slide gt-brand-slide-element">
              <div className="testimonial-block-three">
                <div className="inner-box">
                  <div className="quote-icon">
                    <img src="/images/icons/quote-icon-3-1.png" alt="" />
                  </div>
                  <div className="text">
                    As we scaled from startup to enterprise, Just Advertise guided our complete digital transformation. Their strategic roadmap, cloud migration expertise, and change management support
                  </div>
                  <div className="infu">
                    <div className="image">
                      <img src="/images/resource/client3-1.jpg" alt="" />
                    </div>
                    <div className="name-info">
                      <h5 className="name">Michael Thompson</h5>
                      <span>CEO, Bright Solutions</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="swiper-slide gt-brand-slide-element">
              <div className="testimonial-block-three">
                <div className="inner-box">
                  <div className="quote-icon">
                    <img src="/images/icons/quote-icon-3-1.png" alt="" />
                  </div>
                  <div className="text">
                    As we scaled from startup to enterprise, Just Advertise guided our complete digital transformation. Their strategic roadmap, cloud migration expertise, and change management support
                  </div>
                  <div className="infu">
                    <div className="image">
                      <img src="/images/resource/client3-2.jpg" alt="" />
                    </div>
                    <div className="name-info">
                      <h5 className="name">Wade Warren</h5>
                      <span>Marketing Director</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="swiper-slide gt-brand-slide-element">
              <div className="testimonial-block-three">
                <div className="inner-box">
                  <div className="quote-icon">
                    <img src="/images/icons/quote-icon-3-1.png" alt="" />
                  </div>
                  <div className="text">
                    As we scaled from startup to enterprise, Just Advertise guided our complete digital transformation. Their strategic roadmap, cloud migration expertise, and change management support
                  </div>
                  <div className="infu">
                    <div className="image">
                      <img src="/images/resource/client3-3.jpg" alt="" />
                    </div>
                    <div className="name-info">
                      <h5 className="name">Arlene McCoy</h5>
                      <span>Data Analyst</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="swiper-slide gt-brand-slide-element">
              <div className="testimonial-block-three">
                <div className="inner-box">
                  <div className="quote-icon">
                    <img src="/images/icons/quote-icon-3-1.png" alt="" />
                  </div>
                  <div className="text">
                    As we scaled from startup to enterprise, Just Advertise guided our complete digital transformation. Their strategic roadmap, cloud migration expertise, and change management support
                  </div>
                  <div className="infu">
                    <div className="image">
                      <img src="/images/resource/client3-1.jpg" alt="" />
                    </div>
                    <div className="name-info">
                      <h5 className="name">Michael Thompson</h5>
                      <span>CEO, Bright Solutions</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Faq Section Start */}
      <section className="faq-section-3 section-padding pt-0">
        <div className="faq-light">
          <img src="/images/icons/faq-light-3-1.png" alt="" />
        </div>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-7 col-lg-8">
              <div className="sec-title text-center">
                <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                  <img src="/images/icons/star.png" alt="img" />
                  Faqs
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  Have Questions in Your Mind? Get the <span>Answers Now</span>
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
                    It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has
                  </div>
                  <div className="icon-box">
                    <div className="icon">
                      <i className="fa-regular fa-check"></i>
                    </div>
                    <div className="icon-content">
                      <h6 className="icon-title">Flexible Scheduling</h6>
                      <div className="text-2">
                        it is a long established fact that a reader will be distracted
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-7 col-lg-6 wow fadeInUp" data-wow-delay=".5s">
              <div className="faq-block-one new-style-add active">
                <div className="title-box">
                  <div className="content">
                    <h5 className="title">How long have you been in business?</h5>
                  </div>
                  <span className="icon"><i className="fa-sharp fa-solid fa-plus"></i></span>
                </div>
                <div className="content-box show">
                  <div className="inner">
                    <div className="text">
                      There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly
                    </div>
                  </div>
                </div>
              </div>
              <div className="faq-block-one new-style-add">
                <div className="title-box">
                  <div className="content">
                    <h5 className="title">What are your team members' qualifications?</h5>
                  </div>
                  <span className="icon"><i className="fa-sharp fa-solid fa-plus"></i></span>
                </div>
                <div className="content-box">
                  <div className="inner">
                    <div className="text">
                      There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly
                    </div>
                  </div>
                </div>
              </div>
              <div className="faq-block-one new-style-add">
                <div className="title-box">
                  <div className="content">
                    <h5 className="title">How do you handle confidential information?</h5>
                  </div>
                  <span className="icon"><i className="fa-sharp fa-solid fa-plus"></i></span>
                </div>
                <div className="content-box">
                  <div className="inner">
                    <div className="text">
                      There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly
                    </div>
                  </div>
                </div>
              </div>
              <div className="faq-block-one new-style-add">
                <div className="title-box">
                  <div className="content">
                    <h5 className="title">Can I add or change features mid-project?</h5>
                  </div>
                  <span className="icon"><i className="fa-sharp fa-solid fa-plus"></i></span>
                </div>
                <div className="content-box">
                  <div className="inner">
                    <div className="text">
                      There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly
                    </div>
                  </div>
                </div>
              </div>
              <div className="faq-block-one new-style-add">
                <div className="title-box">
                  <div className="content">
                    <h5 className="title">What is your support availability?</h5>
                  </div>
                  <span className="icon"><i className="fa-sharp fa-solid fa-plus"></i></span>
                </div>
                <div className="content-box">
                  <div className="inner">
                    <div className="text">
                      There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly
                    </div>
                  </div>
                </div>
              </div>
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
                    <img src="/images/icons/star.png" alt="img" />
                    Contact us
                  </span>
                  <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                    Your Free Growth Chat <span>Starts Here</span>
                  </h2>
                  <div className="text wow fadeInUp" data-wow-delay=".3s">
                    It is a long established fact that a reader will be distracted by the readable content of a page looking
                  </div>
                </div>
                <div className="contact-wrapper">
                  <div className="contact-widget wow fadeInUp" data-wow-delay="100ms" data-wow-duration="1500ms">
                    <div className="contact-badge">
                      <div className="conpany-logo"><img src="/images/contact-logo.png" alt="" /></div>
                      <h5 className="title">Schedule a Free Consultation</h5>
                    </div>
                    <div className="contact-social">
                      <h5 className="title">Follow Us</h5>
                      <div className="social-icons">
                        <a href="#"><i className="fab fa-x-twitter"></i></a>
                        <a href="#"><i className="fab fa-facebook-f"></i></a>
                        <a href="#"><i className="fab fa-pinterest-p"></i></a>
                        <a href="#"><i className="fab fa-instagram"></i></a>
                      </div>
                    </div>
                  </div>
                  <div className="contact-info wow fadeInUp" data-wow-delay="200ms" data-wow-duration="1500ms">
                    <div className="info-list">
                      <div className="subtitle">Email</div>
                      <div className="title"><a href="/cdn-cgi/l/email-protection#5c383931331c39243d312c3039723f3331"><span className="__cf_email__" data-cfemail="2642434b4966435e474b564a430845494b">[email&#160;protected]</span></a></div>
                    </div>
                    <div className="info-list">
                      <div className="subtitle">Phone</div>
                      <div className="title"><a href="tel:+629-555-0129">+629 555-0129</a></div>
                    </div>
                    <div className="info-list">
                      <div className="subtitle">Office</div>
                      <div className="title"><a href="/cdn-cgi/l/email-protection#b1d5d4dcdef1d4c9d0dcc1ddd49fd2dedc">1901 Thornridge Cir. Shiloh <br /> Hawaii 81063</a></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-column col-lg-6">
                {/* Contact Form */}
                <div className="contact-form3 wow fadeInUp" data-wow-delay="300ms" data-wow-duration="1500ms">
                  <form method="post" action="/get" id="contact-form">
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
                        <input type="text" id="subject" name="subject" placeholder="Subject" required />
                      </div>

                      <div className="form-group col-lg-12">
                        <label htmlFor="message">Message <span className="color3">*</span></label>
                        <textarea id="message" name="message" placeholder="Write a Message" rows={15} required></textarea>
                      </div>

                      <div className="form-group col-lg-12">
                        <div className="btn-box">
                          <button type="submit" className="btn-style-one">
                            <span className="btn-arrow-left">
                              <img src="/images/icons/right-arrow-1-2.png" alt="" />
                            </span>
                            <span className="btn-title">Submit Now</span>
                            <span className="btn-arrow-right">
                              <img src="/images/icons/right-arrow-1-2.png" alt="" />
                            </span>
                          </button>
                        </div>
                      </div>

                    </div>
                  </form>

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
