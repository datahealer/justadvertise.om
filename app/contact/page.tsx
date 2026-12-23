import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import PageBanner from '@/components/PageBanner';
import ContactForm from '@/components/ContactForm';
import { SITE } from '@/lib/data/site';

export const metadata: Metadata = {
  title: 'Contact | Just Advertise',
  description: `Talk to Just Advertise in Muscat, Oman. Call or WhatsApp ${SITE.phone}, email us or send a message. Every project starts with a discovery call.`,
};

function SparkIcon() {
  return (
    <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6.81319 14.6759C6.83947 14.8971 7.16053 14.8971 7.18681 14.6759L7.40705 12.8197C7.69143 10.4229 9.58112 8.53323 11.9779 8.24884L13.834 8.0286C14.0553 8.00233 14.0553 7.68127 13.834 7.65499L11.9779 7.43475C9.58112 7.15036 7.69143 5.26068 7.40705 2.86391L7.18681 1.00776C7.16053 0.786476 6.83947 0.786476 6.81319 1.00776L6.59296 2.86391C6.30857 5.26068 4.41888 7.15036 2.02209 7.43475L0.165943 7.65499C-0.0553144 7.68127 -0.0553144 8.00233 0.165943 8.0286L2.02209 8.24884C4.41888 8.53323 6.30857 10.4229 6.59296 12.8197L6.81319 14.6759Z" fill="currentColor" />
    </svg>
  );
}

export default function Page() {
  return (
    <SiteShell headerVariant="two" footerVariant="newsletter">
      {/* Start main-content */}
      <PageBanner title="Contact Us" current="Contact" />
      {/* end main-content */}

      {/* Contact Details Start */}
      <section className="contact-details pt-120 pb-80">
        <div className="container">
          <div className="row">
            <div className="col-xl-7 col-lg-6">
              <div className="section-title mb-30">
                <div className="sub-title">
                  <SparkIcon />
                  <span>Send us a message</span>
                </div>
                <h2 className="title split-text split-in-right">Tell us about your brand</h2>
              </div>
              {/* Contact Form: hands the message to WhatsApp (see components/ContactForm) */}
              <ContactForm id="enquiry_form">
                <div className="row">
                  <div className="col-sm-6">
                    <div className="mb-3">
                      <input name="name" className="form-control" type="text" placeholder="Your Name" aria-label="Your name" autoComplete="name" required />
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="mb-3">
                      <input name="email" className="form-control" type="email" placeholder="Your Email" aria-label="Your email" autoComplete="email" />
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-sm-6">
                    <div className="mb-3">
                      <input name="subject" className="form-control" type="text" placeholder="What Do You Need?" aria-label="What do you need?" />
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="mb-3">
                      <input name="phone" className="form-control" type="tel" placeholder="Your Phone" aria-label="Your phone" autoComplete="tel" />
                    </div>
                  </div>
                </div>
                <div className="mb-3">
                  <textarea name="message" className="form-control" rows={7} placeholder="Tell us about your brand and what you want to achieve" aria-label="Your message" required></textarea>
                </div>
                <div className="mb-5 theme-btn-main">
                  <button type="submit" className="btn-style-one mb-2 mb-sm-0 me-2">
                    <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                    <span className="btn-title">Send via WhatsApp</span>
                    <span className="btn-arrow-right"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                  </button>
                  <button type="reset" className="btn-style-one">
                    <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                    <span className="btn-title">Reset</span>
                    <span className="btn-arrow-right"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                  </button>
                </div>
              </ContactForm>
            </div>
            <div className="col-xl-5 col-lg-6">
              <div className="contact-details__right">
                <div className="section-title mb-30">
                  <div className="sub-title">
                    <SparkIcon />
                    <span>Prefer to talk?</span>
                  </div>
                  <h2 className="title split-text split-in-right">It starts with a discovery call</h2>
                  <div className="text mt-3">
                    We get to know your brand, your goals and what success looks like to you. Then we come back with a
                    plan and a quote built around your needs and budget.
                  </div>
                </div>
                <ul className="list-unstyled contact-details__info">
                  <li className="d-block d-sm-flex align-items-sm-center ">
                    <div className="icon"><span className="lnr-icon-phone-plus"></span></div>
                    <div className="text ml-xs--0 mt-xs-10">
                      <h5 className="mb-1">Call us</h5>
                      <a href={SITE.phoneHref}>{SITE.phone}</a>
                    </div>
                  </li>
                  <li className="d-block d-sm-flex align-items-sm-center ">
                    <div className="icon"><span className="fa-brands fa-whatsapp"></span></div>
                    <div className="text ml-xs--0 mt-xs-10">
                      <h5 className="mb-1">Chat on WhatsApp</h5>
                      <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer">{SITE.phone}</a>
                    </div>
                  </li>
                  <li className="d-block d-sm-flex align-items-sm-center ">
                    <div className="icon"><span className="lnr-icon-envelope1"></span></div>
                    <div className="text ml-xs--0 mt-xs-10">
                      <h5 className="mb-1">Write to us</h5>
                      <a href={SITE.emailHref}>{SITE.email}</a>
                    </div>
                  </li>
                  <li className="d-block d-sm-flex align-items-sm-center ">
                    <div className="icon"><span className="fa-brands fa-instagram"></span></div>
                    <div className="text ml-xs--0 mt-xs-10">
                      <h5 className="mb-1">See the work</h5>
                      <a href={SITE.instagramHref} target="_blank" rel="noopener noreferrer">{SITE.instagramHandle}</a>
                    </div>
                  </li>
                  <li className="d-block d-sm-flex align-items-sm-center ">
                    <div className="icon"><span className="lnr-icon-location"></span></div>
                    <div className="text ml-xs--0 mt-xs-10">
                      <h5 className="mb-1">Based in</h5>
                      <span>{SITE.location}</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Contact Details End */}

      {/* Map Section: Muscat as a city, no street address */}
      <section className="map-section">
        <iframe
          className="map w-100"
          title="Map of Muscat, Sultanate of Oman"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=Muscat,%20Oman&amp;t=&amp;z=10&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
        ></iframe>
      </section>
      {/* End Map Section */}
    </SiteShell>
  );
}
