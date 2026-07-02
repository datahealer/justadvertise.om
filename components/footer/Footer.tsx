import { ROUTES } from '@/lib/routes';
import {
  ContactList,
  FooterBottom,
  QuickLinksList,
  SolutionsList,
  SubscribeWidget,
} from './parts';

/**
 * Site footer. Three templates appear in the original markup:
 *  - `'newsletter'` (14 pages): logo + "Let's Talk" newsletter form + 2 columns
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
              <img src="/images/logo/white-logo.png" alt="" />
            </a>
            <div className="footer-info">
              <a
                className="mail"
                href="/cdn-cgi/l/email-protection#17797272737f727b675774787a6776796e3974787a"
              >
                <span
                  className="__cf_email__"
                  data-cfemail="caa4afafaea2afa6ba8aa9a5a7baaba4b3e4a9a5a7"
                >
                  [email&#160;protected]
                </span>
              </a>
              <a className="phone" href="tel:+12345678900">
                (+123) 456789 00
              </a>
            </div>
          </div>
          <div className="footer-widget-wrapper">
            <div className="row justify-content-between">
              <div className="col-xl-5 col-lg-6 wow fadeInUp" data-wow-delay=".3s">
                <div className="footer-content">
                  <h2 className="title">
                    Let&rsquo;s Talk
                    <span className="d-xl-block">Work Together</span>
                  </h2>
                  <h3 className="title-2">Get the latest inspiration &amp; insights</h3>
                  <form method="post" action="#">
                    <div className="form-group">
                      <input
                        type="email"
                        name="email"
                        className="email"
                        placeholder="Enter your email"
                        required
                      />
                      <button type="button" className="circle-btn">
                        <i className="fa-light fa-paper-plane"></i>
                      </button>
                    </div>
                  </form>
                </div>
              </div>
              <div className="col-xl-2 d-none d-xl-block"></div>
              <div
                className="col-xl-2 col-sm-6 col-md-6 col-lg-3 wow fadeInUp"
                data-wow-delay=".5s"
              >
                <div className="footer-widget-items mt-40">
                  <div className="widget-head mb-20">
                    <h4 className="widget-title">Quick Link</h4>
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
                    <h4 className="widget-title">Our Solutions</h4>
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
            <h4 className="widget-title text-theme-color">Quick Link</h4>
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
            <h4 className="widget-title text-theme-color">Our Solutions</h4>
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
              Let&rsquo;s Talk Schedule <br />
              Consultation Today!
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
