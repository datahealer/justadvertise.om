import { NAVIGATION } from '@/lib/navigation';
import { ROUTES } from '@/lib/routes';
import { SITE } from '@/lib/data/site';

/**
 * Site header. Two layout variants exist in the original markup:
 *  - `'one'`  (home, SEO):    class `header-1`,           logo sits before `.nav-outer`
 *  - `'two'`  (all others):   class `header-1 header-2`,  logo sits inside `.nav-outer`
 *
 * The desktop `.navigation` list is the single source of the menu; `script.js`
 * clones it into the mobile menu and the sticky header at runtime, and appends
 * the dropdown toggle buttons — so those lists stay intentionally empty here.
 */
export type HeaderVariant = 'one' | 'two';

const LOGO = '/images/logo/white-logo2.png';

function DesktopNav() {
  return (
    <nav className="nav main-menu">
      <ul className="navigation">
        {NAVIGATION.map((item) =>
          item.children ? (
            <li className="dropdown" key={item.label}>
              <a href="#">{item.label}</a>
              <ul>
                {item.children.map((child) => (
                  <li key={child.label}>
                    <a href={child.href}>{child.label}</a>
                  </li>
                ))}
              </ul>
            </li>
          ) : (
            <li key={item.label}>
              <a href={item.href}>{item.label}</a>
            </li>
          )
        )}
      </ul>
    </nav>
  );
}

function OuterBox() {
  return (
    <div className="outer-box">
      {/* Main Menu End*/}
      <div className="ui-btn-outer">
        <div className="ui-btn-search">
          <a href={ROUTES.contact} className="contact-btn">
            Let&rsquo;s Talk
          </a>
        </div>
      </div>
      <div className="mobile-nav-toggler">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  );
}

function Logo() {
  return (
    <div className="logo">
      <a href={ROUTES.home}>
        <img src={LOGO} alt={SITE.name} />
      </a>
    </div>
  );
}

export default function Header({ variant = 'two' }: { variant?: HeaderVariant }) {
  const headerClass =
    variant === 'one'
      ? 'main-header header-style-one header-1'
      : 'main-header header-style-one header-1 header-2';

  return (
    <header className={headerClass}>
      <div className="container">
        {/* Header Lower */}
        <div className="header-lower">
          {/* Main box */}
          <div className="main-box">
            {variant === 'one' ? (
              <>
                <Logo />
                <div className="nav-outer">
                  <DesktopNav />
                  <OuterBox />
                </div>
              </>
            ) : (
              <div className="nav-outer">
                <Logo />
                <DesktopNav />
                <OuterBox />
              </div>
            )}
          </div>
        </div>
        {/* End Header Lower */}
      </div>

      {/* Mobile Menu */}
      <div className="mobile-menu">
        <div className="menu-backdrop"></div>

        {/* Menu is cloned here from the desktop nav via script.js */}
        <nav className="menu-box">
          <div className="upper-box">
            <div className="nav-logo">
              <a href={ROUTES.home}>
                <img src={LOGO} alt={SITE.name} />
              </a>
            </div>
            <div className="close-btn">
              <i className="icon fa fa-times"></i>
            </div>
          </div>

          <ul className="navigation clearfix">
            {/* Populated at runtime by script.js */}
          </ul>
          <ul className="contact-list-one">
            <li>
              <div className="contact-info-box">
                <i className="icon lnr-icon-phone-handset"></i>
                <span className="title">Call or WhatsApp</span>
                <a href={SITE.phoneHref}>{SITE.phone}</a>
              </div>
            </li>
            <li>
              <div className="contact-info-box">
                <span className="icon lnr-icon-envelope1"></span>
                <span className="title">Send Email</span>
                <a href={SITE.emailHref}>{SITE.email}</a>
              </div>
            </li>
            <li>
              <div className="contact-info-box">
                <span className="icon lnr-icon-map-marker"></span>
                <span className="title">Find Us</span>
                {SITE.location}
              </div>
            </li>
          </ul>

          <ul className="social-links">
            <li>
              <a href={SITE.instagramHref} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
            </li>
            <li>
              <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <i className="fab fa-whatsapp"></i>
              </a>
            </li>
          </ul>
        </nav>
      </div>
      {/* End Mobile Menu */}

      {/* Sticky Header */}
      <div className="sticky-header">
        <div className="auto-container">
          <div className="inner-container">
            <div className="logo">
              <a href={ROUTES.home}>
                <img src={LOGO} alt={SITE.name} />
              </a>
            </div>

            <div className="nav-outer">
              <nav className="main-menu">
                <div className="navbar-collapse show collapse clearfix">
                  <ul className="navigation clearfix">
                    {/* Populated at runtime by script.js */}
                  </ul>
                </div>
              </nav>

              <div className="mobile-nav-toggler">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* End Sticky Menu */}
    </header>
  );
}
