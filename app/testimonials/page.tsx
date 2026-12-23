import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import PageBanner from '@/components/PageBanner';
import { CLIENTS, Client } from '@/lib/data/clients';
import { TESTIMONIALS } from '@/lib/data/people';
import { STATS } from '@/lib/data/site';
import { workImage } from '@/lib/data/work';
import { ROUTES } from '@/lib/routes';

export const metadata: Metadata = {
  title: 'Clients | Just Advertise',
  description:
    'The brands Just Advertise works with in Oman: restaurants, cafés and hospitality, beauty and wellness, finance and corporate, retail and lifestyle.',
};

/** The client sectors, in the order the wall shows them. */
const SECTORS: Client['sector'][] = [
  'Food & Hospitality',
  'Beauty & Wellness',
  'Finance & Corporate',
  'Retail & Lifestyle',
];

export default function Page() {
  return (
    <SiteShell headerVariant="two" footerVariant="newsletter">
      {/* Start main-content */}
      <PageBanner title="Our Clients" current="Clients" />
      {/* end main-content */}

      {/* Clientele Section Start */}
      <section className="section-padding">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-8 col-lg-9">
              <div className="sec-title text-center mb-60">
                <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle"><img src="/images/icons/star.png" alt="" /> Clientele</span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">{STATS.brands} Brands That Trust Us <span>with Their Story</span></h2>
                <div className="text ja-lead wow fadeInUp" data-wow-delay=".2s">
                  From neighbourhood cafés to names in fintech and law. Different brands, different visions, and a
                  plan built around each one.
                </div>
              </div>
            </div>
          </div>
          {SECTORS.map((sector) => (
            <div className="ja-client-group" key={sector}>
              <h3 className="ja-client-group-title wow fadeInUp">{sector}</h3>
              <ul className="ja-client-grid">
                {CLIENTS.filter((client) => client.sector === sector).map((client) => (
                  <li key={client.name} className="wow fadeInUp">
                    <img src={client.logo} alt={client.name} loading="lazy" />
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="text-center mt-5 pt-3 wow fadeInUp" data-wow-delay=".3s">
            <div className="text ja-lead mb-4">There is room on this wall for your logo. Let&apos;s create something worth noticing.</div>
            <a href={ROUTES.contact} className="btn-style-one">
              <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
              <span className="btn-title">Start a Project</span>
              <span className="btn-arrow-right"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
            </a>
          </div>
        </div>
      </section>
      {/* Clientele Section End */}

      {/* Testimonial Section Start: rendered only once real client quotes exist */}
      {TESTIMONIALS.length > 0 && (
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
                    <img className="wow fadeInUp img-custom-anim-left" src={workImage('social-media', '483x545')} alt="Instagram pages managed by Just Advertise" />
                  </div>
                </div>
                <div className="col-lg-7">
                  <div className="testimonial-block-four">
                    <div className="sec-title mb-0">
                      <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle"><img src="/images/icons/star.png" alt="" /> In Their Words</span>
                      <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">What Clients Say <span>About Us</span></h2>
                    </div>
                    <div className="swiper testimonial-slider-5">
                      <div className="swiper-wrapper">
                        {TESTIMONIALS.map((testimonial) => (
                          <div className="swiper-slide" key={`${testimonial.name}-${testimonial.title}`}>
                            <div className="inner-box">
                              <div className="text">{testimonial.quote}</div>
                              <div className="clinet-info">
                                <h4 className="name">{testimonial.name}</h4>
                                <div className="sub-text">{testimonial.title}</div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    {TESTIMONIALS.length > 1 && (
                      <div className="array-button">
                        <button className="array-prev" aria-label="Previous"><i className="fas fa-long-arrow-left"></i></button>
                        <button className="array-next" aria-label="Next"><i className="fas fa-long-arrow-right"></i></button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
      {/* End Testimonial Section */}
    </SiteShell>
  );
}
