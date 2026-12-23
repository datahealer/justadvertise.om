import { ROUTES } from '@/lib/routes';
import { SITE } from '@/lib/data/site';
import { SERVICES, serviceHref } from '@/lib/data/services';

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
        <a href={ROUTES.portfolio}>Our Work</a>
      </li>
      <li>
        <a href={ROUTES.pricing}>How We Work</a>
      </li>
      <li>
        <a href={ROUTES.insights}>Insights</a>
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
      {SERVICES.map((service) => (
        <li key={service.slug}>
          <a href={serviceHref(service)}>{service.title}</a>
        </li>
      ))}
    </ul>
  );
}

export function ContactList() {
  return (
    <ul className="footer-contact">
      <li>
        <a href={SITE.phoneHref}>{SITE.phone}</a>
      </li>
      <li>
        <a href={SITE.emailHref}>{SITE.email}</a>
      </li>
      <li>{SITE.location}</li>
    </ul>
  );
}

/** Logo + a direct line to the agency, the first widget in CTA footers. */
export function SubscribeWidget() {
  return (
    <div className="footer-widget-items mt-40">
      <div className="widget-head mb-20">
        <a href={ROUTES.home} className="foote-logo">
          <img src="/images/logo/white-logo.png" alt={SITE.name} />
        </a>
      </div>
      <div className="footer-content-2">
        <div className="footer-form">
          <h5 className="title">
            A creative agency in Muscat. Branding, content and digital marketing
            for brands that want to be noticed.
          </h5>
          <a
            href={SITE.whatsappHref}
            className="ja-footer-cta"
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat on WhatsApp <img src="/images/icons/right-arrow-2-1.png" alt="" />
          </a>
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
        <p>
          © Copyright 2026 {SITE.legalName}
        </p>
        <div className="social-icon">
          <a href={SITE.instagramHref} target="_blank" rel="noopener noreferrer">
            <i className="fa-brands fa-instagram"></i> Instagram
          </a>
          <a href={SITE.threadsHref} target="_blank" rel="noopener noreferrer">
            <i className="fa-brands fa-threads"></i> Threads
          </a>
          <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer">
            <i className="fa-brands fa-whatsapp"></i> WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
