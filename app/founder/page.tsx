import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';

export const metadata: Metadata = { title: 'Just Advertise – About Founder' };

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
                  <span>Hello</span>
                  I’m Albert
                </h1>
                <div className="hero-items wow fadeInUp" data-wow-delay=".3s">
                  <div className="thumb">
                    <img src="/images/banner/hero-image.jpg" alt="img" />
                  </div>
                  <div className="content">
                    <div className="text">
                      Just Advertise is a full-service freelancing and software development company that helps small to medium businesses automate processes
                    </div>
                    <div className="social-icon">
                      <a href="#"><i className="fab fa-x-twitter"></i></a>
                      <a href="#"><i className="fab fa-facebook-f"></i></a>
                      <a href="#"><i className="fab fa-pinterest-p"></i></a>
                      <a href="#"><i className="fab fa-youtube"></i></a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-5 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".3s">
              <div className="hero-image">
                <img src="/images/banner/hero-image-4-1.jpg" alt="" />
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
            <div className="marquee-group">
              <div className="text">
                UI/UX Designer
              </div>
            </div>
            <div className="marquee-group">
              <div className="text">
                UI/UX Designer
              </div>
            </div>
            <div className="marquee-group">
              <div className="text">
                UI/UX Designer
              </div>
            </div>
            <div className="marquee-group">
              <div className="text">
                UI/UX Designer
              </div>
            </div>
            <div className="marquee-group">
              <div className="text">
                UI/UX Designer
              </div>
            </div>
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
                  <img src="/images/icons/star.png" alt="img" />
                  About Me
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  I am a dedicated and passionate freelancer with a commitment to delivering <span>high-quality work </span>
                </h2>
              </div>
            </div>
          </div>
          <div className="about-inner-block-4">
            <div className="inner-counter wow fadeInUp" data-wow-delay=".3s">
              <h3 className="count-box"><span className="count-text" data-speed="3000" data-stop="25">5</span></h3>
              <div className="text">
                Years Of Experience In UI/UX <br className="d-block" />
                Designing and Develop
              </div>
            </div>
            <div className="line"></div>
            <div className="about-content4 wow fadeInUp" data-wow-delay=".5s">
              <h5 className="title">
                I turn ideas into practical solutions that drive results. Every project
              </h5>
              <div className="about-text">
                We approached justadvertise with complex project Designing a website can involve various aspects such as layout, graphics, content, and experience For a more
              </div>
              <div className="about-bottom">
                <a href="/about" className="about-btn">
                  <span className="text">
                    <span className="text-default">Continue Reading  <i className="fa-regular fa-chevron-right"></i></span>
                    <span className="text-hover">Continue Reading  <i className="fa-regular fa-chevron-right"></i></span>
                  </span>
                </a>
                <div className="client-top-items">
                  <div className="client-image">
                    <img src="/images/resource/client3-1.jpg" alt="img" className="icon-1" />
                    <img src="/images/resource/client3-2.jpg" alt="img" className="icon-2" />
                    <img src="/images/resource/client3-3.jpg" alt="img" className="icon-3" />
                    <img src="/images/resource/client1-1.jpg" alt="img" className="icon-4" />
                  </div>
                  <div className="text">
                    10k+ Guests
                    <div className="guest-line">
                      <svg width="98" height="5" viewBox="0 0 98 5" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M90.2294 0.615385C88.1037 0.5 85.9415 0.384615 83.7792 0.269231C83.0829 0.230769 82.3499 0.230769 81.6535 0.192308C80.1143 0.153846 78.5751 0.115385 77.0358 0.0769231C76.1929 0.0384615 75.3133 0.0384615 74.4704 0C74.2138 0 73.9573 0 73.7374 0C73.1877 0 72.6379 0 72.0516 0C69.5228 0 66.994 0 64.4653 0C63.8789 0 63.2558 0 62.6695 0.0384615C61.1669 0.0769231 59.7009 0.0769231 58.1983 0.115385C56.5125 0.153846 54.8266 0.153846 53.1408 0.192308C50.4288 0.269231 47.6801 0.346154 44.9681 0.423077C43.3922 0.461538 41.8163 0.5 40.2404 0.538462C37.5284 0.653846 34.8164 0.769231 32.1044 0.884615C30.6018 0.961538 29.1358 1 27.6332 1.07692C24.8112 1.26923 21.9893 1.42308 19.1673 1.57692C17.6647 1.65385 16.1621 1.73077 14.6595 1.84615C11.8742 2.07692 9.05226 2.34615 6.26695 2.61538C5.68057 2.65385 5.05754 2.73077 4.43451 2.76923C3.26174 2.88462 2.05233 3.07692 0.842923 3.23077C0.769625 3.23077 0.696327 3.26923 0.62303 3.26923C0.476435 3.26923 0.366488 3.34615 0.256542 3.46154C0.0732976 3.65385 0 3.88462 0 4.11539C0 4.34615 0.0732976 4.57692 0.256542 4.73077C0.403137 4.88462 0.659679 5 0.842923 5C2.30888 4.84615 3.73818 4.65385 5.20413 4.5C6.56014 4.38462 7.91614 4.26923 9.27215 4.15385C10.7381 4.03846 12.2041 3.88462 13.7067 3.76923C14.293 3.73077 14.8794 3.65385 15.5024 3.61538C17.8113 3.5 20.0835 3.34615 22.3924 3.23077C23.8217 3.15385 25.251 3.07692 26.6803 3C27.2667 2.96154 27.8531 2.92308 28.4395 2.88462C30.7117 2.76923 32.9839 2.69231 35.2562 2.57692C36.6488 2.53846 38.0048 2.46154 39.3975 2.42308C39.8739 2.42308 40.3137 2.38462 40.7901 2.38462C43.2456 2.30769 45.7011 2.26923 48.1565 2.19231C49.5125 2.15385 50.9052 2.11538 52.2612 2.07692C52.7376 2.07692 53.2507 2.03846 53.7272 2.03846C56.2559 2 58.7847 2 61.3501 1.96154C62.926 1.96154 64.5019 1.92308 66.0778 1.92308C68.7532 1.92308 71.4652 1.92308 74.1405 1.96154C74.6536 1.96154 75.2034 2 75.7164 2C77.219 2.03846 78.685 2.07692 80.1876 2.15385C81.2871 2.19231 82.4232 2.23077 83.5226 2.26923C84.3289 2.30769 85.0985 2.34615 85.9048 2.38462C88.2137 2.5 90.5592 2.65385 92.8681 2.80769C93.4545 2.84615 94.0408 2.88462 94.6272 2.92308C95.2503 2.96154 95.9099 3 96.533 3.07692C96.6429 3.07692 96.7162 3.11539 96.8262 3.15385C97.0827 3.19231 97.3026 3.19231 97.5225 3.03846C97.7424 2.92308 97.889 2.69231 97.9623 2.46154C98.1089 1.96154 97.8157 1.42308 97.3026 1.26923C96.8628 1.15385 96.423 1.11538 96.0199 1.03846C95.7267 1 95.4335 0.961538 95.1403 0.961538C94.5539 0.884615 93.9675 0.884615 93.4178 0.807692C92.3916 0.769231 91.2922 0.692308 90.2294 0.615385Z" fill="#8B5CF6" />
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
                  <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle"><img src="/images/icons/star.png" alt="img" /> What I Do</span>
                  <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">Expert Freelance Solutions for <span>Your Needs</span></h2>
                </div>
                <div className="col-xxl-3 col-xl-4 col-lg-4 wow fadeInUp" data-wow-delay=".3s">
                  <a href="/services" className="btn-style-one">
                    <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                    <span className="btn-title">View All Services</span>
                    <span className="btn-arrow-right"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                  </a>
                </div>
              </div>
            </div>
            <div className="service-block-four-wrapper">
              {/* Accordion Item 1 */}
              <div className="service-block-four">
                <div className="inner-box active">
                  <div className="title-box">
                    <h4 className="title">01. E-commerce Solutionsgy</h4>
                    <a href="#" className="arrow-icon">
                      <i className="fa-regular fa-arrow-right"></i>
                    </a>
                  </div>
                  <div className="content-box">
                    <div className="inner-content">
                      <div className="text">Here are many variations of passages of Lorem Ipsum available but the majority have suffered alteration in some form by injected  humour or randomised words which don&apos;t look even slightly</div>
                      <div className="tag-items">
                        <a href="/services" className="tag-box">Email Marketing</a>
                        <a href="/services" className="tag-box bg-2">Affiliate Marketing</a>
                      </div>
                      <a href="/services" className="tag-box bg-3">Analytics and Reporting</a>
                    </div>
                    <div className="image-box">
                      <img src="/images/resource/service-4-1.jpg" alt="" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="service-block-four">
                <div className="inner-box">
                  <div className="title-box">
                    <h4 className="title">02. UI/UX &amp; Web Design</h4>
                    <a href="/service-details" className="arrow-icon">
                      <i className="fa-regular fa-arrow-right"></i>
                    </a>
                  </div>
                  <div className="content-box">
                    <div className="inner-content">
                      <div className="text">Here are many variations of passages of Lorem Ipsum available but the majority have suffered alteration in some form by injected  humour or randomised words which don&apos;t look even slightly</div>
                      <div className="tag-items">
                        <a href="/services" className="tag-box">Email Marketing</a>
                        <a href="/services" className="tag-box bg-2">Affiliate Marketing</a>
                      </div>
                      <a href="/services" className="tag-box bg-3">Analytics and Reporting</a>
                    </div>
                    <div className="image-box">
                      <img src="/images/resource/service-4-1.jpg" alt="" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="service-block-four">
                <div className="inner-box">
                  <div className="title-box">
                    <h4 className="title">03. Webflow Development</h4>
                    <a href="/service-details" className="arrow-icon">
                      <i className="fa-regular fa-arrow-right"></i>
                    </a>
                  </div>
                  <div className="content-box">
                    <div className="inner-content">
                      <div className="text">Here are many variations of passages of Lorem Ipsum available but the majority have suffered alteration in some form by injected  humour or randomised words which don&apos;t look even slightly</div>
                      <div className="tag-items">
                        <a href="/services" className="tag-box">Email Marketing</a>
                        <a href="/services" className="tag-box bg-2">Affiliate Marketing</a>
                      </div>
                      <a href="/services" className="tag-box bg-3">Analytics and Reporting</a>
                    </div>
                    <div className="image-box">
                      <img src="/images/resource/service-4-1.jpg" alt="" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="service-block-four">
                <div className="inner-box">
                  <div className="title-box">
                    <h4 className="title">04. Web &amp; App Development</h4>
                    <a href="/service-details" className="arrow-icon">
                      <i className="fa-regular fa-arrow-right"></i>
                    </a>
                  </div>
                  <div className="content-box">
                    <div className="inner-content">
                      <div className="text">Here are many variations of passages of Lorem Ipsum available but the majority have suffered alteration in some form by injected  humour or randomised words which don&apos;t look even slightly</div>
                      <div className="tag-items">
                        <a href="/services" className="tag-box">Email Marketing</a>
                        <a href="/services" className="tag-box bg-2">Affiliate Marketing</a>
                      </div>
                      <a href="/services" className="tag-box bg-3">Analytics and Reporting</a>
                    </div>
                    <div className="image-box">
                      <img src="/images/resource/service-4-1.jpg" alt="" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="service-block-four">
                <div className="inner-box">
                  <div className="title-box">
                    <h4 className="title">05. Data Entry &amp; Research</h4>
                    <a href="/service-details" className="arrow-icon">
                      <i className="fa-regular fa-arrow-right"></i>
                    </a>
                  </div>
                  <div className="content-box">
                    <div className="inner-content">
                      <div className="text">Here are many variations of passages of Lorem Ipsum available but the majority have suffered alteration in some form by injected  humour or randomised words which don&apos;t look even slightly</div>
                      <div className="tag-items">
                        <a href="/services" className="tag-box">Email Marketing</a>
                        <a href="/services" className="tag-box bg-2">Affiliate Marketing</a>
                      </div>
                      <a href="/services" className="tag-box bg-3">Analytics and Reporting</a>
                    </div>
                    <div className="image-box">
                      <img src="/images/resource/service-4-1.jpg" alt="" />
                    </div>
                  </div>
                </div>
              </div>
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
                    Ready To Transform Your Brand With Creative Design Solutions?
                  </h2>
                  <a href="/contact" className="btn-style-one wow fadeInUp">
                    <span className="btn-arrow-left"> <img src="/images/icons/arrow-right.png" alt="" /> </span>
                    <span className="btn-title">Get In Touch</span>
                    <span className="btn-arrow-right"> <img src="/images/icons/arrow-right.png" alt="" /> </span>
                  </a>
                </div>
              </div>
              <div className="col-lg-5">
                <div className="funfact-counter-items">
                  <div className="count-box wow fadeInUp" data-wow-delay=".3s">
                    <h3 className="title"><span className="count-text" data-speed="3000" data-stop="22" data-lag="0">6</span>k</h3>
                    <p>Projects Completed</p>
                  </div>
                  <div className="line-border"></div>
                  <div className="count-box wow fadeInUp" data-wow-delay=".5s">
                    <h3 className="title"><span className="count-text" data-speed="4000" data-stop="612" data-lag="0">20</span></h3>
                    <p>Satisfied Clients</p>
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
                  <img src="/images/icons/star.png" alt="img" />
                  Case Study
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  My Recently Completed Award <span className="d-xl-block">Wining Projects </span>
                </h2>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-xl-6 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".3s">
              <div className="project-block-four">
                <div className="inner-block">
                  <a href="/portfolio-details">
                    <div className="image-block">
                      <img src="/images/resource/project-4-1.jpg" alt="" />
                      <img src="/images/resource/project-4-1.jpg" alt="" />
                    </div>
                    <div className="content-block">
                      <h4 className="title">
                        Behind Creta UX
                      </h4>
                      <div className="text">
                        Design - 2016
                      </div>
                    </div>
                  </a>

                </div>
              </div>
            </div>
            <div className="col-xl-6 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".5s">
              <div className="project-block-four">
                <div className="inner-block">
                  <a href="/portfolio-details">
                    <div className="image-block">
                      <img src="/images/resource/project-4-2.jpg" alt="" />
                      <img src="/images/resource/project-4-2.jpg" alt="" />
                    </div>
                    <div className="content-block">
                      <h4 className="title">
                        Behind Creta UX
                      </h4>
                      <div className="text">
                        Design - 2016
                      </div>
                    </div>
                  </a>

                </div>
              </div>
            </div>
            <div className="col-xl-6 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".3s">
              <div className="project-block-four">
                <div className="inner-block">
                  <a href="/portfolio-details">
                    <div className="image-block">
                      <img src="/images/resource/project-4-3.jpg" alt="" />
                      <img src="/images/resource/project-4-3.jpg" alt="" />
                    </div>
                    <div className="content-block">
                      <h4 className="title">
                        Behind Creta UX
                      </h4>
                      <div className="text">
                        Design - 2016
                      </div>
                    </div>
                  </a>

                </div>
              </div>
            </div>
            <div className="col-xl-6 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".5s">
              <div className="project-block-four">
                <div className="inner-block">
                  <a href="/portfolio-details">
                    <div className="image-block">
                      <img src="/images/resource/project-4-4.jpg" alt="" />
                      <img src="/images/resource/project-4-4.jpg" alt="" />
                    </div>
                    <div className="content-block">
                      <h4 className="title">
                        Behind Creta UX
                      </h4>
                      <div className="text">
                        Design - 2016
                      </div>
                    </div>
                  </a>

                </div>
              </div>
            </div>
          </div>
          <div className="project-button wt-hover-btn-wrapper text-center wow fadeInUp" data-wow-delay=".4s">
            <a href="/portfolio" className="project-btn wt-hover-btn wt-hover-btn-item">
              View All Work
              <span className="d-block"><img src="/images/resource/arrow.png" alt="img" /></span>
            </a>
          </div>
        </div>
      </section>

      <div className="marquee-section style-2 style-four ">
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

      {/* Skill Section Start */}
      <section className="skill-section-4 mb-2 section-padding pb-0">
        <div className="skill-light">
          <img src="/images/icons/skill-light-4-1.png" alt="" />
        </div>
        <div className="line-shape"></div>
        <div className="container">
          <div className="row g-4 align-items-end">
            <div className="col-lg-6">
              <div className="skiil-content-4 mb-md-30">
                <div className="sec-title mb-0">
                  <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle"><img src="/images/icons/star.png" alt="img" /> My Skills</span>
                  <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim"> Professional Skills for High-Quality <span>Outcomes</span></h2>
                </div>
                <div className="text wow fadeInUp" data-wow-delay=".3s">There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don&apos;t look even slightlyrators</div>
                <div className="skill-feature">
                  <h5 className="title">Virtual assistance</h5>
                  <div className="progress">
                    <div className="progress-bar" style={{ width: '75%', animation: '6.6s ease 0s 1 normal none running animate-positive', opacity: 1 }}>
                      <div className="progress-value"><span className="counter-number2">75</span>% <span className="line"></span></div>
                    </div>
                  </div>
                </div>
                <div className="skill-feature">
                  <h5 className="title">Project management</h5>
                  <div className="progress">
                    <div className="progress-bar" style={{ width: '95%', animation: '6.6s ease 0s 1 normal none running animate-positive', opacity: 1 }}>
                      <div className="progress-value"><span className="counter-number2">95</span>% <span className="line"></span></div>
                    </div>
                  </div>
                </div>
                <div className="skill-feature">
                  <h5 className="title">Email marketing</h5>
                  <div className="progress">
                    <div className="progress-bar" style={{ width: '60%', animation: '6.6s ease 0s 1 normal none running animate-positive', opacity: 1 }}>
                      <div className="progress-value"><span className="counter-number2">60</span>% <span className="line"></span></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="skills-block-4">
                <div className="inner-box style-1 wow fadeInUp">
                  <div className="icon">
                    <img src="/images/icons/in.png" alt="" />
                  </div>
                  <div className="content">
                    <h5 className="title">UI / UX design</h5>
                    <div className="text">Invision</div>
                  </div>
                </div>
                <div className="inner-box style-2 wow fadeInUp" data-wow-delay=".3s">
                  <div className="icon">
                    <img src="/images/icons/figma.png" alt="" />
                  </div>
                  <div className="content">
                    <h5 className="title">Apps Development</h5>
                    <div className="text">Figma</div>
                  </div>
                </div>
                <div className="inner-box style-3 wow fadeInUp" data-wow-delay=".5s">
                  <div className="icon">
                    <img src="/images/icons/ai.png" alt="" />
                  </div>
                  <div className="content">
                    <h5 className="title">Web Development</h5>
                    <div className="text">Illustrator</div>
                  </div>
                </div>
                <div className="inner-box style-4 wow fadeInUp" data-wow-delay=".7s">
                  <div className="icon">
                    <img src="/images/icons/ps.png" alt="" />
                  </div>
                  <div className="content">
                    <h5 className="title">Apps Development</h5>
                    <div className="text">Photoshop</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cta Banner Section Start */}
      <section className="cta-banner-section-4 scale-up-img fix section-padding">
        <div className="cta-banner-inner-4 fix">
          <img data-speed="0.4s" className="scale-up" src="/images/resource/cta-banner4-1.jpg" alt="img" />
          <div className="content">
            <div className="sec-title mb-0">
              <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                Designing the <br />
                Future of Digital
                Experiences
              </h2>
              <a href="/contact" className="btn-style-one wow fadeInUp" data-wow-delay=".3s">
                <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                <span className="btn-title">Contact Me</span>
                <span className="btn-arrow-right"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Work Education Section Start */}
      <section className="work-eduction-section section-padding pt-0">
        <div className="container">
          <div className="row g-4 justify-content-between sec-title">
            <div className="col-xl-7">
              <div className="work-eduction-sec-title">
                <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                  <img src="/images/icons/star.png" alt="img" />
                  Education And Work
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  Education &amp; <span>Job History</span>
                </h2>
              </div>
            </div>
            <div className="col-xl-4 wow fadeInUp" data-wow-delay=".3s">
              <div className="text">
                Through strategy, design, and technology, we bring
                ideas to life with impact and clarity. Our approach
                blends creativity with innovation
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-6">
              <div className="working-block-four wow fadeInUp" data-wow-delay=".3s">
                <div className="inner-block style-margin-0">
                  <div className="content-box">
                    <span>Dhaka University</span>
                    <h4 className="title">
                      Bachelor Degree Of Design
                    </h4>
                  </div>
                  <div className="year-text">
                    2018 - 2021
                  </div>
                </div>
              </div>
              <div className="working-block-four wow fadeInUp" data-wow-delay=".5s">
                <div className="inner-block style-margin-0">
                  <div className="content-box">
                    <span>Dhaka University</span>
                    <h4 className="title">
                      Junior Ui Ux Designer
                    </h4>
                  </div>
                  <div className="year-text">
                    2018 - 2021
                  </div>
                </div>
              </div>
              <div className="working-block-four wow fadeInUp" data-wow-delay=".7s">
                <div className="inner-block style-margin-0">
                  <div className="content-box">
                    <span>Dhaka University</span>
                    <h4 className="title">
                      Senior Ui Ux Designer
                    </h4>
                  </div>
                  <div className="year-text">
                    2018 - 2021
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="working-block-four wow fadeInUp" data-wow-delay=".3s">
                <div className="inner-block">
                  <div className="content-box">
                    <span>Dhaka University</span>
                    <h4 className="title">
                      Bachelor Degree Of Design
                    </h4>
                  </div>
                  <div className="year-text">
                    2018 - 2021
                  </div>
                </div>
              </div>
              <div className="working-block-four wow fadeInUp" data-wow-delay=".5s">
                <div className="inner-block">
                  <div className="content-box">
                    <span>Dhaka University</span>
                    <h4 className="title">
                      Junior Ui Ux Designer
                    </h4>
                  </div>
                  <div className="year-text">
                    2018 - 2021
                  </div>
                </div>
              </div>
              <div className="working-block-four wow fadeInUp" data-wow-delay=".7s">
                <div className="inner-block">
                  <div className="content-box">
                    <span>Dhaka University</span>
                    <h4 className="title">
                      Senior Ui Ux Designer
                    </h4>
                  </div>
                  <div className="year-text">
                    2018 - 2021
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section Start */}
      <section className="tetsimonial-section-4">
        <div className="testimonial-light d-none d-xxl-block">
          <img src="/images/icons/testimonial-light-4-1.png" alt="" />
        </div>
        <div className="testimonial-inner-4 section-padding bg-cover" style={{ backgroundImage: "url('/images/background/testimonial-bg-4-1.jpg')" }}>
          <div className="testi-vec tm-gsap-animate-circle d-none d-xxl-block">
            <img src="/images/icons/testi-vec.png" alt="" />
          </div>
          <div className="container">
            <div className="row g-4 align-items-center">
              <div className="col-lg-5">
                <div className="testimonial-image-block4 fix">
                  <img className="wow fadeInUp img-custom-anim-left" src="/images/resource/testimonial-4-1.jpg" alt="" />
                </div>
              </div>
              <div className="col-lg-7">
                <div className="testimonial-block-four">
                  <div className="sec-title mb-0">
                    <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                      <img src="/images/icons/star.png" alt="img" />
                      Testimonial
                    </span>
                    <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                      What Clients
                      Say <span>About Me</span>
                    </h2>
                  </div>
                  <div className="swiper testimonial-slider-5">
                    <div className="swiper-wrapper">
                      <div className="swiper-slide">
                        <div className="inner-box">
                          <div className="text">
                            Working with Just Advertise was a game-changer for our app redesign. They conducted thorough user research, created seamless wireframes, and delivered pixel-perfect designs that aligned perfectly with our brand. The project was completed ahead of schedule
                          </div>
                          <div className="clinet-info">
                            <h4 className="name">Amanda Lee</h4>
                            <div className="sub-text">
                              CEO, Edigital
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="swiper-slide">
                        <div className="inner-box">
                          <div className="text">
                            Working with Just Advertise was a game-changer for our app redesign. They conducted thorough user research, created seamless wireframes, and delivered pixel-perfect designs that aligned perfectly with our brand. The project was completed ahead of schedule
                          </div>
                          <div className="clinet-info">
                            <h4 className="name">Amanda Lee</h4>
                            <div className="sub-text">
                              CEO, Edigital
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="array-button">
                    <button className="array-prev"><i className="fas fa-long-arrow-left"></i></button>
                    <button className="array-next"><i className="fas fa-long-arrow-right"></i></button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Award Section Start */}
      <section className="award-section-4 section-padding">
        <div className="award-light d-none d-xxl-block">
          <img src="/images/icons/award-light.png" alt="" />
        </div>
        <h2 className="awar-title-text get-in-texts">
          Our <span>Awards</span>
        </h2>
        <div className="container">

          <div className="award-block-four wow fadeInUp">
            <div className="inner-box">
              <div className="row g-4 g-md-0">
                <div className="col-md-2">
                  <div className="award-text">2013</div>
                </div>
                <div className="col-lg-5 col-md-6">
                  <h5 className="award-text">Toptal Elite Awards</h5>
                </div>
                <div className="col-lg-4 col-md-3">
                  <div className="award-text">UI Behance</div>
                </div>
                <div className="col-md-1 text-end">
                  <a href="/about" className="award-icon">
                    <i className="fa-sharp fa-regular fa-arrow-right"></i>
                  </a>
                </div>
              </div>
              <div className="hover-image d-none d-lg-block bg-cover">
                <img src="/images/icons/award-4-1.png" alt="" />
              </div>
            </div>

          </div>
          <div className="award-block-four wow fadeInUp" data-wow-delay=".2s">
            <div className="inner-box">
              <div className="row g-4 g-md-0">
                <div className="col-md-2">
                  <div className="award-text">2014</div>
                </div>
                <div className="col-lg-5 col-md-6">
                  <h5 className="award-text">Upwork Rising Talent Awards</h5>
                </div>
                <div className="col-lg-4 col-md-3">
                  <div className="award-text">Envato</div>
                </div>
                <div className="col-md-1 text-end">
                  <a href="/about" className="award-icon">
                    <i className="fa-sharp fa-regular fa-arrow-right"></i>
                  </a>
                </div>
              </div>
              <div className="hover-image d-none d-lg-block bg-cover">
                <img src="/images/icons/award-4-1.png" alt="" />
              </div>
            </div>

          </div>
          <div className="award-block-four wow fadeInUp" data-wow-delay=".4s">
            <div className="inner-box">
              <div className="row g-4 g-md-0">
                <div className="col-md-2">
                  <div className="award-text">2018</div>
                </div>
                <div className="col-lg-5 col-md-6">
                  <h5 className="award-text">CSS Design Awards</h5>
                </div>
                <div className="col-lg-4 col-md-3">
                  <div className="award-text">CSS Awards</div>
                </div>
                <div className="col-md-1 text-end">
                  <a href="/about" className="award-icon">
                    <i className="fa-sharp fa-regular fa-arrow-right"></i>
                  </a>
                </div>
              </div>
              <div className="hover-image d-none d-lg-block bg-cover">
                <img src="/images/icons/award-4-1.png" alt="" />
              </div>
            </div>

          </div>
          <div className="award-block-four wow fadeInUp" data-wow-delay=".6s">
            <div className="inner-box">
              <div className="row g-4 g-md-0">
                <div className="col-md-2">
                  <div className="award-text">2020</div>
                </div>
                <div className="col-lg-5 col-md-6">
                  <h5 className="award-text">Writer&apos;s Digest Awards</h5>
                </div>
                <div className="col-lg-4 col-md-3">
                  <div className="award-text">Behance</div>
                </div>
                <div className="col-md-1 text-end">
                  <a href="/about" className="award-icon">
                    <i className="fa-sharp fa-regular fa-arrow-right"></i>
                  </a>
                </div>
              </div>
              <div className="hover-image d-none d-lg-block bg-cover">
                <img src="/images/icons/award-4-1.png" alt="" />
              </div>
            </div>

          </div>
          <div className="award-block-four wow fadeInUp" data-wow-delay=".8s">
            <div className="inner-box">
              <div className="row g-4 g-md-0">
                <div className="col-md-2">
                  <div className="award-text">2022</div>
                </div>
                <div className="col-lg-5 col-md-6">
                  <h5 className="award-text">Excellence Award</h5>
                </div>
                <div className="col-lg-4 col-md-3">
                  <div className="award-text">Dribble</div>
                </div>
                <div className="col-md-1 text-end">
                  <a href="/about" className="award-icon">
                    <i className="fa-sharp fa-regular fa-arrow-right"></i>
                  </a>
                </div>
              </div>
              <div className="hover-image d-none d-lg-block bg-cover">
                <img src="/images/icons/award-4-1.png" alt="" />
              </div>
            </div>

          </div>
          <div className="award-block-four wow fadeInUp" data-wow-delay=".9s">
            <div className="inner-box bb-bottom-add">
              <div className="row g-4 g-md-0">
                <div className="col-md-2">
                  <div className="award-text">2025</div>
                </div>
                <div className="col-lg-5 col-md-6">
                  <h5 className="award-text">Brilliance Award</h5>
                </div>
                <div className="col-lg-4 col-md-3">
                  <div className="award-text">LinkedIn</div>
                </div>
                <div className="col-md-1 text-end">
                  <a href="/about" className="award-icon">
                    <i className="fa-sharp fa-regular fa-arrow-right"></i>
                  </a>
                </div>
              </div>
              <div className="hover-image d-none d-lg-block bg-cover">
                <img src="/images/icons/award-4-1.png" alt="" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* News Section Start */}
      <section className="news-section-4">
        <div className="news-light">
          <img src="/images/resource/news-light-4-1.png" alt="" />
        </div>
        <div className="news-inner-4 section-padding">
          <div className="news-vec tm-gsap-animate-circle d-none d-xxl-block">
            <img src="/images/resource/news-vec-4-1.png" alt="" />
          </div>
          <div className="container">
            <div className="sec-title text-center text-lg-start">
              <div className="row g-4 justify-content-between align-items-center">
                <div className="col-xl-6 col-lg-8">
                  <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                    <img src="/images/icons/star.png" alt="img" />
                    Our Blog
                  </span>
                  <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                    Check Out Latest News <span>Update &amp; Articles</span>
                  </h2>
                </div>
                <div className="col-xl-3 col-lg-4 text-center text-lg-end wow fadeInUp">
                  <a href="/insights" className="btn-style-one">
                    <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                    <span className="btn-title">View All News</span>
                    <span className="btn-arrow-right"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                  </a>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".3s">
                <div className="blog-box-two">
                  <div className="inner-box">
                    <div className="content-box">
                      <a href="/insights/details" className="post-text">Digital Agency</a>
                      <h4 className="title">
                        <a href="/insights/details">
                          Why Your Brand Needs a Strong Online Presence
                        </a>
                      </h4>
                    </div>
                    <div className="image-box">
                      <img src="/images/resource/news-3-1.jpg" alt="" />
                      <img src="/images/resource/news-3-1.jpg" alt="" />
                      <a href="/insights/details" className="circle-box">
                        View
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".5s">
                <div className="blog-box-two">
                  <div className="inner-box">
                    <div className="content-box">
                      <a href="/insights/details" className="post-text">Digital Agency</a>
                      <h4 className="title">
                        <a href="/insights/details">
                          Designing User Experiences That Actually Convert
                        </a>
                      </h4>
                    </div>
                    <div className="image-box">
                      <img src="/images/resource/news-3-2.jpg" alt="" />
                      <img src="/images/resource/news-3-2.jpg" alt="" />
                      <a href="/insights/details" className="circle-box">
                        View
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".7s">
                <div className="blog-box-two">
                  <div className="inner-box">
                    <div className="content-box">
                      <a href="/insights/details" className="post-text">Digital Agency</a>
                      <h4 className="title">
                        <a href="/insights/details">
                          Brand Identity Essentials
                          for Digital Businesses
                        </a>
                      </h4>
                    </div>
                    <div className="image-box">
                      <img src="/images/resource/news-3-3.jpg" alt="" />
                      <img src="/images/resource/news-3-3.jpg" alt="" />
                      <a href="/insights/details" className="circle-box">
                        View
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Faq Section Section */}
      <section className="faq-section-4 section-padding">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-10 ">
              <div className="sec-title text-center">
                <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                  <img src="/images/icons/star.png" alt="img" />
                  Frequently Asked question
                </span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                  Have Questions in Your Mind? Get <span className="d-xl-block"> the Answers Now</span>
                </h2>
              </div>
            </div>
          </div>
          <div className="row g-4">
            <div className="col-xl-8 col-lg-7 wow fadeInUp" data-wow-delay=".3s">
              <div className="faq-block-one style-new-2">
                <div className="title-box">
                  <div className="content">
                    <h5 className="title">How do I know what to freelance in?</h5>
                  </div>
                  <span className="icon"><i className="fa-sharp fa-solid fa-plus"></i></span>
                </div>
                <div className="content-box">
                  <div className="inner">
                    <div className="text">
                      Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled
                    </div>
                  </div>
                </div>
              </div>
              <div className="faq-block-one style-new-2 active">
                <div className="title-box">
                  <div className="content">
                    <h5 className="title">What should I include in a freelance proposal?</h5>
                  </div>
                  <span className="icon"><i className="fa-sharp fa-solid fa-plus"></i></span>
                </div>
                <div className="content-box show">
                  <div className="inner">
                    <div className="text">
                      Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled
                    </div>
                  </div>
                </div>
              </div>
              <div className="faq-block-one style-new-2">
                <div className="title-box">
                  <div className="content">
                    <h5 className="title">Do you offer custom website or app development?</h5>
                  </div>
                  <span className="icon"><i className="fa-sharp fa-solid fa-plus"></i></span>
                </div>
                <div className="content-box">
                  <div className="inner">
                    <div className="text">
                      Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled
                    </div>
                  </div>
                </div>
              </div>
              <div className="faq-block-one style-new-2">
                <div className="title-box">
                  <div className="content">
                    <h5 className="title">What is your pricing model or cost structure?</h5>
                  </div>
                  <span className="icon"><i className="fa-sharp fa-solid fa-plus"></i></span>
                </div>
                <div className="content-box">
                  <div className="inner">
                    <div className="text">
                      Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled
                    </div>
                  </div>
                </div>
              </div>
              <div className="faq-block-one style-new-2">
                <div className="title-box">
                  <div className="content">
                    <h5 className="title">Can you help with ongoing support</h5>
                  </div>
                  <span className="icon"><i className="fa-sharp fa-solid fa-plus"></i></span>
                </div>
                <div className="content-box">
                  <div className="inner">
                    <div className="text">
                      Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-5">
              <div className="faqs-block-crm wow fadeInUp" data-wow-delay=".5s">
                <figure className="image mb-40"><img src="/images/icons/faq-icon-4-1.png" alt="Icon" /></figure>
                <h4 className="mb-20">Still Have Question?</h4>
                <div className="text">It is a long established fact that a reader will be distracted by the readable content of a page when looking</div>
                <a href="/contact" className="btn-style-one">
                  <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                  <span className="btn-title">Send Mail</span>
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
