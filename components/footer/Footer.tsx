import { ROUTES } from '@/lib/routes';
import { SITE } from '@/lib/data/site';
import {
  ContactList,
  FooterBottom,
  QuickLinksList,
  SolutionsList,
  SubscribeWidget,
} from './parts';

/**
 * Site footer. Three templates appear in the original markup:
 *  - `'newsletter'` (most pages): logo + "Let's Create" WhatsApp call to action + 2 columns
 *  - `'cta'`        (SEO, Website Dev): "Let's Talk" CTA banner + 4 columns
 *  - `'founder'`    (Founder page): 4 columns + oversized "Just Advertise" text
 */
export type FooterVariant = 'newsletter' | 'cta' | 'founder';

function FooterNewsletter() {
  return (
    <footer className="footer-section">
      <div className="shape-1 tm-gsap-animate-circle">
        <img src="/images/icons/footer-shape-1-1.png" alt="img" />
      </div>
      <div className="foorer-area section-padding pb-0">
        <div className="footer-line">
          <img src="/images/icons/footer-line1-1.png" alt="" />
        </div>
        <div className="container">
          <div className="footer-top-wrapper wow fadeInUp" data-wow-delay=".2s">
            <a href={ROUTES.home} className="footer-logo">
              <img src="/images/logo/white-logo.png" alt={SITE.name} />
            </a>
            <div className="footer-info">
              <a className="mail" href={SITE.emailHref}>
                {SITE.email}
              </a>
              <a className="phone" href={SITE.phoneHref}>
                {SITE.phone}
              </a>
            </div>
          </div>
          <div className="footer-widget-wrapper">
            <div className="row justify-content-between">
              <div className="col-xl-5 col-lg-6 wow fadeInUp" data-wow-delay=".3s">
                <div className="footer-content">
                  <h2 className="title">
                    Let&rsquo;s Create
                    <span className="d-xl-block">Something Worth Noticing</span>
                  </h2>
                  <h3 className="title-2 ja-ar" lang="ar">{SITE.taglineAr}</h3>
                  <a
                    href={SITE.whatsappHref}
                    className="btn-style-one mt-30"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                    <span className="btn-title">Chat on WhatsApp</span>
                    <span className="btn-arrow-right"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                  </a>
                </div>
              </div>
              <div className="col-xl-2 d-none d-xl-block"></div>
              <div
                className="col-xl-2 col-sm-6 col-md-6 col-lg-3 wow fadeInUp"
                data-wow-delay=".5s"
              >
                <div className="footer-widget-items mt-40">
                  <div className="widget-head mb-20">
                    <h4 className="widget-title">Quick Links</h4>
                  </div>
                  <QuickLinksList />
                </div>
              </div>
              <div
                className="col-xl-2 col-sm-6 col-md-6 col-lg-3 wow fadeInUp"
                data-wow-delay=".7s"
              >
                <div className="footer-widget-items  mt-40">
                  <div className="widget-head mb-20">
                    <h4 className="widget-title">Services</h4>
                  </div>
                  <SolutionsList />
                </div>
              </div>
            </div>
          </div>
          <FooterBottom />
        </div>
      </div>
    </footer>
  );
}

/** Shared 4-column widget row for the CTA and founder footers. */
function CtaWidgetRow() {
  return (
    <div className="row justify-content-between">
      <div className="col-xl-5 col-lg-6 col-md-7 wow fadeInUp" data-wow-delay=".3s">
        <SubscribeWidget />
      </div>
      <div
        className="col-xl-2 col-sm-6 col-md-4 col-lg-3 wow fadeInUp"
        data-wow-delay=".5s"
      >
        <div className="footer-widget-items mt-40">
          <div className="widget-head mb-20">
            <h4 className="widget-title text-theme-color">Quick Links</h4>
          </div>
          <QuickLinksList />
        </div>
      </div>
      <div
        className="col-xl-2 col-sm-6 col-md-6 col-lg-3 wow fadeInUp"
        data-wow-delay=".7s"
      >
        <div className="footer-widget-items  mt-40">
          <div className="widget-head mb-20">
            <h4 className="widget-title text-theme-color">Services</h4>
          </div>
          <SolutionsList />
        </div>
      </div>
      <div
        className="col-xl-2 col-sm-6 col-md-6 col-lg-3 wow fadeInUp"
        data-wow-delay=".7s"
      >
        <div className="footer-widget-items  mt-40">
          <div className="widget-head mb-20">
            <h4 className="widget-title text-theme-color">Contact</h4>
          </div>
          <ContactList />
        </div>
      </div>
    </div>
  );
}

function FooterCta() {
  return (
    <footer className="footer-section">
      <div className="footer-vec tm-gsap-animate-circle">
        <img src="/images/icons/footer-vec-2-1.png" alt="" />
      </div>
      <div className="foorer-area">
        <div className="footer-line-2">
          <img src="/images/icons/footer-line2-1.png" alt="" />
        </div>
        <div className="container">
          <div
            className="footer-lets-talk bg-cover"
            style={{ backgroundImage: "url('/images/background/footer-lets-talk-bg.jpg')" }}
          >
            <h2 className="title char-animation">
              Let&rsquo;s Create Something <br />
              Worth Noticing
            </h2>
            <a href={ROUTES.contact} className="circle-btn wow fadeInUp" data-wow-delay=".3s">
              <img src="/images/icons/arrow2.png" alt="" />
            </a>
          </div>
          <div className="footer-widget-wrapper">
            <CtaWidgetRow />
          </div>
          <FooterBottom />
        </div>
      </div>
    </footer>
  );
}

function FooterFounder() {
  return (
    <footer className="footer-section">
      <div className="footer-vec-4 tm-gsap-animate-circle d-none d-xxl-block">
        <img src="/images/icons/footer-vec-4-1.png" alt="" />
      </div>
      <div className="foorer-area">
        <div className="footer-line-2 d-none d-xxl-block">
          <img src="/images/icons/footer-line2-1.png" alt="" />
        </div>
        <div className="container">
          <div className="footer-widget-wrapper style-four">
            <CtaWidgetRow />
          </div>
          <div className="justadvertise-text text-scale-anim">Just Advertise</div>
          <FooterBottom />
        </div>
      </div>
    </footer>
  );
}

export default function Footer({ variant = 'newsletter' }: { variant?: FooterVariant }) {
  if (variant === 'cta') return <FooterCta />;
  if (variant === 'founder') return <FooterFounder />;
  return <FooterNewsletter />;
}
