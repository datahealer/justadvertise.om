import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import PageBanner from '@/components/PageBanner';

export const metadata: Metadata = { title: 'Just Advertise – Testimonials' };

export default function Page() {
  return (
    <SiteShell headerVariant="two" footerVariant="newsletter">
      {/* Start main-content */}
      <PageBanner title="Testimonial" current="Testimonial" />
      {/* end main-content */}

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
                    <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle"><img src="/images/icons/star.png" alt="img" /> Testimonial</span>
                    <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">What Clients Say <span>About Me</span></h2>
                  </div>
                  <div className="swiper testimonial-slider-5">
                    <div className="swiper-wrapper">
                      <div className="swiper-slide">
                        <div className="inner-box">
                          <div className="text">Working with Just Advertise was a game-changer for our app redesign. They conducted thorough user research, created seamless wireframes, and delivered pixel-perfect designs that aligned perfectly with our brand. The project was completed ahead of schedule</div>
                          <div className="clinet-info">
                            <h4 className="name">Amanda Lee</h4>
                            <div className="sub-text">CEO, Edigital</div>
                          </div>
                        </div>
                      </div>
                      <div className="swiper-slide">
                        <div className="inner-box">
                          <div className="text">Working with Just Advertise was a game-changer for our app redesign. They conducted thorough user research, created seamless wireframes, and delivered pixel-perfect designs that aligned perfectly with our brand. The project was completed ahead of schedule</div>
                          <div className="clinet-info">
                            <h4 className="name">Amanda Lee</h4>
                            <div className="sub-text">CEO, Edigital</div>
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
      {/* End Testimonial Section */}
    </SiteShell>
  );
}
