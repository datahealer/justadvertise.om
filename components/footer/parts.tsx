import { ROUTES } from '@/lib/routes';

/**
 * Footer building blocks shared across all three footer templates
 * (newsletter, CTA, founder). Keeping the link lists, contact details and
 * bottom bar here avoids repeating them in every footer variant.
 */

export function QuickLinksList() {
  return (
    <ul className="user-links">
      <li>
        <a href={ROUTES.about}>About Us</a>
      </li>
      <li>
        <a href={ROUTES.team}>Our Team</a>
      </li>
      <li>
        <a href={ROUTES.portfolio}>
          Our <br /> Portfolio
        </a>
      </li>
      <li>
        <a href={ROUTES.contact}>Careers</a>
      </li>
      <li>
        <a href={ROUTES.contact}>Contact Us</a>
      </li>
    </ul>
  );
}

export function SolutionsList() {
  return (
    <ul className="user-links">
      <li>
        <a href={ROUTES.serviceDetails}>Web Development</a>
      </li>
      <li>
        <a href={ROUTES.serviceDetails}>UI/UX Design </a>
      </li>
      <li>
        <a href={ROUTES.serviceDetails}>Mobile Application</a>
      </li>
      <li>
        <a href={ROUTES.serviceDetails}>Cloud Service</a>
      </li>
      <li>
        <a href={ROUTES.serviceDetails}>Web Development</a>
      </li>
      <li>
        <a href={ROUTES.serviceDetails}>Cyber Security </a>
      </li>
    </ul>
  );
}

export function ContactList() {
  return (
    <ul className="footer-contact">
      <li>
        <a href="tel:+01750050088">+175 005-0088</a>
      </li>
      <li>
        <a href="/cdn-cgi/l/email-protection#2347464e4c63465b424e534f460d404c4e">
          <span
            className="__cf_email__"
            data-cfemail="b2d6d7dfddf2d7cad3dfc2ded79cd1dddf"
          >
            [email&#160;protected]
          </span>
        </a>
      </li>
      <li>1901 Thornridge Cir. Shiloh, Hawaii 81063</li>
    </ul>
  );
}

/** Logo + newsletter subscribe form used as the first widget in CTA footers. */
export function SubscribeWidget() {
  return (
    <div className="footer-widget-items mt-40">
      <div className="widget-head mb-20">
        <a href={ROUTES.home} className="foote-logo">
          <img src="/images/logo/white-logo.png" alt="" />
        </a>
      </div>
      <div className="footer-content-2">
        <div className="footer-form">
          <h5 className="title">
            Subscribe to receive high-potential investment properties, market
            analysis, and expert recommendations.
          </h5>
          <form action="#">
            <input
              type="email"
              name="email"
              className="email"
              placeholder="Your email address"
              required
            />
            <button className="subscribe-btn">
              Subscribe <img src="/images/icons/right-arrow-2-1.png" alt="" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

/** Copyright + social row that ends every footer. */
export function FooterBottom() {
  return (
    <div className="footer-bottom">
      <div className="footer-bottom-wrapper wow fadeInUp" data-wow-delay=".3s">
        <p>© Copyright 2026 Positive Minds SPC</p>
        <div className="social-icon">
          <a href="#">
            <i className="fa-brands fa-x-twitter"></i> Twitter
          </a>
          <a href="#">
            <i className="fa-brands fa-facebook-f"></i> Facebook
          </a>
          <a href="#">
            <i className="fa-brands fa-pinterest"></i> Pinterest
          </a>
          <a href="#">
            <i className="fa-brands fa-instagram"></i> Instagram
          </a>
        </div>
      </div>
    </div>
  );
}
