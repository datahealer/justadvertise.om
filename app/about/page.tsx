import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import PageBanner from '@/components/PageBanner';
import ServiceCards from '@/components/sections/ServiceCards';
import TeamCards from '@/components/sections/TeamCards';
import { CLIENTS, Client } from '@/lib/data/clients';
import { STATS } from '@/lib/data/site';
import { workImage } from '@/lib/data/work';
import { ROUTES } from '@/lib/routes';

export const metadata: Metadata = {
  title: 'About Us | Just Advertise',
  description:
    'Just Advertise is a creative agency in Muscat, Oman. Personalised branding, content and digital marketing, built around each client’s needs and budget.',
};

/** The client sectors, in the order the list shows them. */
const SECTORS: Client['sector'][] = [
  'Food & Hospitality',
  'Beauty & Wellness',
  'Finance & Corporate',
  'Retail & Lifestyle',
];

/** Trailing descriptors dropped so three names fit on a line ("Akiko Japanese" → "Akiko"). */
const DESCRIPTOR = / (Restaurant & Lounge|Japanese|Bakery & Cafe|Mediterranean|Advocates & Legal Consultants|Services|and More)$/;

/** The first three clients of a sector, from the clientele sheet. */
function examples(sector: Client['sector']): string {
  return CLIENTS.filter((client) => client.sector === sector)
    .slice(0, 3)
    .map((client) => client.name.replace(DESCRIPTOR, ''))
    .join(', ');
}

export default function Page() {
  return (
    <SiteShell headerVariant="two" footerVariant="newsletter">
      <PageBanner title="About Us" current="About Us" />

      {/* About Section */}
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
                <img
                  data-speed=".8"
                  src={workImage('social-media', '587x719')}
                  alt="Instagram pages managed by Just Advertise"
                />
              </div>
            </div>
            <div className="col-xxl-7 col-xl-6 col-lg-6">
              <div className="about-content">
                <div className="sec-title mb-0">
                  <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle"><img src="/images/icons/star.png" alt="" /> Who We Are</span>
                  <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">We Put the “You” in <span>Your Success Story</span></h2>
                </div>
                <div className="about-text wow fadeInUp" data-wow-delay=".2s">
                  Just Advertise is a creative agency in Muscat working across branding, content and digital marketing. We
                  believe every client deserves marketing that fits their own needs and budget, so that is how we plan
                  everything we make.
                </div>
                <div className="about-list-items">
                  <ul className="wow fadeInUp" data-wow-delay=".3s">
                    <li>
                      <i className="fa-solid fa-circle-check"></i>
                      Plans Built Around You
                    </li>
                    <li>
                      <i className="fa-solid fa-circle-check"></i>
                      Arabic and English
                    </li>
                  </ul>
                  <ul className="wow fadeInUp" data-wow-delay=".4s">
                    <li>
                      <i className="fa-solid fa-circle-check"></i>
                      Shot on Location
                    </li>
                    <li>
                      <i className="fa-solid fa-circle-check"></i>
                      One Team, Six Services
                    </li>
                  </ul>
                </div>
                <div className="about-thumb-items">
                  <div className="thumb1 wow fadeInUp" data-wow-delay=".5s">
                    <img src={workImage('brand-mama-maria', '264x167')} alt="Mama Maria packaging designed by Just Advertise" />
                  </div>
                  <div className="content wow fadeInUp" data-wow-delay=".6s">
                    <h3 className="count-box"><span className="count-text" data-speed="3000" data-stop={STATS.brands}>0</span></h3>
                    <p>Brands We Have Worked With</p>
                  </div>
                </div>
                <a href={ROUTES.portfolio} className="btn-style-one wow fadeInUp" data-wow-delay=".8s">
                  <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                  <span className="btn-title">See Our Work</span>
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
                <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle"><img src="/images/icons/star.png" alt="" /> What We Do</span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">From Content to Campaigns, <span>We&apos;ve Got You Covered</span></h2>
              </div>
            </div>
          </div>
          <ServiceCards />
        </div>
      </section>
      {/* End Services Section */}

      {/* Industries Section (the template's award layout) */}
      <section className="award-section-2 section-padding">
        <div className="award-light"><img src="/images/icons/award-light-2-1.png" alt="" /></div>
        <div className="award-vec tm-gsap-animate-circle"><img src="/images/icons/award-vec-2-1.png" alt="" /></div>
        <div className="container">
          <div className="sec-title mb-60 text-center text-lg-start">
            <div className="row g-4 justify-content-between align-items-end">
              <div className="col-xl-6 col-lg-8">
                <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle"><img src="/images/icons/star.png" alt="" /> Industries We Work With</span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">Different Brands. Different Visions. <span>One Creative Mindset.</span></h2>
              </div>
              <div className="col-xl-4">
                <div className="text">
                  Our philosophy is simple: we do not just meet your needs, we aim to exceed them. We are more than a
                  social media agency. We are your partner in success.
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-xl-3 col-lg-4 wow fadeInUp" data-wow-delay=".3s">
              <div className="award-image1 ja-industry-image">
                <img src={workImage('photography', '281x508')} alt="Event and food photography by Just Advertise" />
              </div>
            </div>
            <div className="col-xl-9 col-lg-8 mt-4 mt-lg-0 wow fadeInUp" data-wow-delay=".5s">
              <div className="award-block-two ja-industries">
                {SECTORS.map((sector, i) => (
                  <div className="list-item" key={sector}>
                    <div className="content-box">
                      <div className="title-box">
                        <div className="year">{String(i + 1).padStart(2, '0')}</div>
                        <h5 className="title">{sector}</h5>
                      </div>
                      <div className="right-text">
                        <div className="text">{examples(sector)}</div>
                        <a href={ROUTES.testimonials} className="arrow-icon" aria-label={`See our ${sector} clients`}>
                          <img src="/images/icons/arrow.png" alt="" />
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End Industries */}

      {/* Teams Section */}
      <section className="team-section section-padding bg-cover" style={{ backgroundImage: "url('/images/background/team-bg-1-1.jpg')" }}>
        <div className="light-shape"><img src="/images/icons/team-light-1-1.png" alt="" /></div>
        <div className="team-shape tm-gsap-animate-circle"><img src="/images/icons/team-shape-1-1.png" alt="" /></div>
        <div className="container">
          <div className="sec-title text-center">
            <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle"><img src="/images/icons/star.png" alt="" /> Our Team</span>
            <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">The People Behind <br /> <span>the Posts</span></h2>
          </div>
          <TeamCards />
        </div>
      </section>
      {/* End Teams */}
    </SiteShell>
  );
}
