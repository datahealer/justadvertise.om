import { ROUTES } from '@/lib/routes';
import { SITE } from '@/lib/data/site';
import { SERVICES, serviceHref } from '@/lib/data/services';
import CopyButton from './CopyButton';

const GENERAL_LINKS = [
  { label: 'Home', href: ROUTES.home },
  { label: 'About Us', href: ROUTES.about },
  { label: 'Our Work', href: ROUTES.portfolio },
  { label: 'How We Work', href: ROUTES.pricing },
  { label: 'Insights', href: ROUTES.insights },
  { label: 'Contact Us', href: ROUTES.contact },
];

const SOCIALS = [
  { label: 'Instagram', href: SITE.instagramHref, icon: 'fa-brands fa-instagram', external: true },
  { label: 'Threads', href: SITE.threadsHref, icon: 'fa-brands fa-threads', external: true },
  { label: 'WhatsApp', href: SITE.whatsappHref, icon: 'fa-brands fa-whatsapp', external: true },
  { label: 'Email', href: SITE.emailHref, icon: 'fa-regular fa-envelope', external: false },
];

const SECONDARY_LINKS = [
  { label: 'Our Clients', href: ROUTES.testimonials },
  { label: 'Our Team', href: ROUTES.team },
  { label: 'FAQ', href: ROUTES.faq },
  { label: 'SEO', href: ROUTES.seo },
];

/**
 * Site footer, the same on every page: logo, link columns, social tiles,
 * where the agency is based, the small print, then the brand mark at full size.
 */
export default function Footer() {
  return (
    <footer className="ja-footer">
      <div className="container">
        <a href={ROUTES.home} className="ja-footer__logo">
          <img src="/images/logo/white-logo.png" alt={SITE.name} />
        </a>

        <div className="ja-footer__cols">
          <nav className="ja-footer__col" aria-label="General">
            <h4 className="ja-footer__heading">General</h4>
            <ul>
              {GENERAL_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="ja-footer__col" aria-label="Services">
            <h4 className="ja-footer__heading">Services</h4>
            <ul>
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <a href={serviceHref(service)}>{service.title}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ja-footer__col">
            <h4 className="ja-footer__heading">Contact</h4>
            <ul>
              <li>
                <a href={SITE.phoneHref}>{SITE.phone}</a>
                <CopyButton value={SITE.phone} label="phone number" />
              </li>
              <li>
                <a href={SITE.emailHref}>{SITE.email}</a>
                <CopyButton value={SITE.email} label="email address" />
              </li>
              <li>
                <a href={SITE.instagramHref} target="_blank" rel="noopener noreferrer">
                  {SITE.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="ja-footer__actions">
          <ul className="ja-footer__socials">
            {SOCIALS.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  aria-label={social.label}
                  {...(social.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <i className={social.icon} aria-hidden="true"></i>
                </a>
              </li>
            ))}
          </ul>
          <a href="#top" className="ja-footer__top ja-back-top">
            Back to the top <i className="fa-solid fa-arrow-up" aria-hidden="true"></i>
          </a>
        </div>

        <div className="ja-footer__based">
          <span>Based in</span>
          <p>{SITE.location}</p>
        </div>

        <p className="ja-footer__note">
          Let&rsquo;s create something worth noticing. <a href={ROUTES.contact}>Start a project</a>
        </p>

        <div className="ja-footer__legal">
          <p>
            <span>© {new Date().getFullYear()} {SITE.legalName}.</span>
            <span>All rights reserved</span>
          </p>
          <a
            href={SITE.whatsappHref}
            className="ja-footer__cta"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa-solid fa-arrow-up" aria-hidden="true"></i>
            <span>Chat on WhatsApp</span>
          </a>
          <ul className="ja-footer__secondary">
            {SECONDARY_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="ja-footer__mark">
          <div className="ja-footer__mark-tile">
            <p className="ja-ar" lang="ar">{SITE.taglineAr}</p>
            <span>{SITE.descriptor}</span>
          </div>
          <img src="/images/logo/logo-giant.png" alt="" width={1972} height={1018} loading="lazy" />
        </div>
      </div>
    </footer>
  );
}
