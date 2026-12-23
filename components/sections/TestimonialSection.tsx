import { TESTIMONIALS } from '@/lib/data/people';

/**
 * Client quotes in the home page's slider markup. Renders nothing until
 * `TESTIMONIALS` holds real quotes, so no placeholder praise ever ships.
 */
export default function TestimonialSection() {
  if (TESTIMONIALS.length === 0) return null;

  return (
    <section className="testimonial-wrapper testimonial-one section-padding">
      <div className="testi-bg-shape">
        <img src="/images/icons/testi-bg-shape.png" alt="" />
      </div>
      <div className="testi-light-shape-1">
        <img src="/images/icons/testi-light-shape-1-1.png" alt="" />
      </div>
      <div className="testi-shape-1 tm-gsap-animate-circle">
        <img src="/images/icons/testi-shape-1-1.png" alt="" />
      </div>
      <div className="container">
        <div className="sec-title">
          <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
            <img src="/images/icons/star.png" alt="" />
            Testimonials
          </span>
          <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
            What Our Clients <br /> Say <span>About Working With Us</span>
          </h2>
        </div>
        <div className="row">
          <div className="col-xl-4 col-lg-5 wow fadeInUp" data-wow-delay=".3s">
            <div className="left-content">
              <div className="circle-box">
                <img className="ani-circle" src="/images/banner/circle-creative-agency.png" width={241} height={241} alt="" />
                <span className="icon">
                  <img src="/images/icons/quote-icon-1-1.png" alt="" />
                </span>
              </div>
            </div>
          </div>
          <div className="col-xl-8 col-lg-7 wow fadeInUp" data-wow-delay=".5s">
            <div className="slider-box">
              <div className="swiper testimonial-slider">
                <div className="swiper-wrapper">
                  {TESTIMONIALS.map((testimonial) => (
                    <div className="swiper-slide" key={testimonial.name}>
                      <div className="testimonial-block-one">
                        <div className="inner-box">
                          <div className="text">{testimonial.quote}</div>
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
              <div className="array-button">
                <button className="array-prev" aria-label="Previous"><i className="fa-solid fa-chevron-left"></i></button>
                <button className="array-next" aria-label="Next"><i className="fa-solid fa-chevron-right"></i></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
