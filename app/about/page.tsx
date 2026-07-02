import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import PageBanner from '@/components/PageBanner';
import ServiceCards from '@/components/sections/ServiceCards';

export const metadata: Metadata = { title: 'Just Advertise – About Us' };

export default function Page() {
  return (
    <SiteShell headerVariant="two" footerVariant="newsletter">
      <PageBanner title="About Us" current="About Us" />

      {/* About Section */}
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
              <div className="about-image-1 fix"><img data-speed=".8" src="/images/resource/about-1-1.jpg" alt="" /></div>
            </div>
            <div className="col-xxl-7 col-xl-6 col-lg-6">
              <div className="about-content">
                <div className="sec-title mb-0">
                  <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle"><img src="/images/icons/star.png" alt="img" /> Who We Are</span>
                  <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">A Creative Digital Agency Focused <span>on Real Results</span></h2>
                </div>
                <div className="about-text wow fadeInUp" data-wow-delay=".2s">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The  point of using Lorem Ipsum is that it has a moreIt is</div>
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
                    <p>Satisfied Clients Returning Often</p>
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
      {/* End About Section */}

      {/* Services Section */}
      <section className="service-section section-padding bg-cover" style={{ backgroundImage: "url('/images/background/service-bg-1-1.jpg')" }}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-8 col-lg-9">
              <div className="sec-title text-center mb-60">
                <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle"><img src="/images/icons/star.png" alt="img" /> Who We Are</span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">Helping You Succeed Through <span>Creative & Digital Services</span></h2>
              </div>
            </div>
          </div>
          <ServiceCards />
        </div>
      </section>
      {/* End Services Section */}

      {/* Award Section */}
      <section className="award-section-2 section-padding">
        <div className="award-light"><img src="/images/icons/award-light-2-1.png" alt="" /></div>
        <div className="award-vec tm-gsap-animate-circle"><img src="/images/icons/award-vec-2-1.png" alt="" /></div>
        <div className="container">
          <div className="sec-title mb-60 text-center text-lg-start">
            <div className="row g-4 justify-content-between align-items-end">
              <div className="col-xl-6 col-lg-8">
                <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle"><img src="/images/icons/star.png" alt="img" /> Awards</span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">Innovation for Business <span>Growth with Just Advertise</span></h2>
              </div>
              <div className="col-xl-4">
                <div className="text">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum</div>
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
                      <div className="year">2026</div>
                      <h5 className="title">Best SEO Agency</h5>
                    </div>
                    <div className="right-text">
                      <div className="text">Excellence</div>
                      <a href="/about" className="arrow-icon"><img src="/images/icons/arrow.png" alt="" /></a>
                    </div>
                  </div>
                </div>
                <div className="list-item">
                  <div className="content-box">
                    <div className="title-box">
                      <div className="year">2024</div>
                      <h5 className="title">Excellence in Technical SEO</h5>
                    </div>
                    <div className="right-text">
                      <div className="text">Innovation</div>
                      <a href="/about" className="arrow-icon"><img src="/images/icons/arrow.png" alt="" /></a>
                    </div>
                  </div>
                </div>
                <div className="list-item">
                  <div className="content-box">
                    <div className="title-box">
                      <div className="year">2023</div>
                      <h5 className="title">Innovation in Search Optimization</h5>
                    </div>
                    <div className="right-text">
                      <div className="text">Technical</div>
                      <a href="/about" className="arrow-icon"><img src="/images/icons/arrow.png" alt="" /></a>
                    </div>
                  </div>
                </div>
                <div className="list-item">
                  <div className="content-box">
                    <div className="title-box">
                      <div className="year">2022</div>
                      <h5 className="title">Client Satisfaction Award</h5>
                    </div>
                    <div className="right-text">
                      <div className="text">Trusted</div>
                      <a href="/about" className="arrow-icon"><img src="/images/icons/arrow.png" alt="" /></a>
                    </div>
                  </div>
                </div>
                <div className="list-item">
                  <div className="content-box">
                    <div className="title-box">
                      <div className="year">2021</div>
                      <h5 className="title">Best SEO Agency</h5>
                    </div>
                    <div className="right-text">
                      <div className="text">Industry</div>
                      <a href="/about" className="arrow-icon"><img src="/images/icons/arrow.png" alt="" /></a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End Award */}

      {/* Teams Section */}
      <section className="team-section section-padding bg-cover" style={{ backgroundImage: "url('/images/background/team-bg-1-1.jpg')" }}>
        <div className="light-shape"><img src="/images/icons/team-light-1-1.png" alt="img" /></div>
        <div className="team-shape tm-gsap-animate-circle"><img src="/images/icons/team-shape-1-1.png" alt="img" /></div>
        <div className="container">
          <div className="sec-title text-center">
            <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle"><img src="/images/icons/star.png" alt="img" /> Our Team</span>
            <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">Meet Our Experienced <br /> <span>Team People</span></h2>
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
      {/* End Teams */}
    </SiteShell>
  );
}
