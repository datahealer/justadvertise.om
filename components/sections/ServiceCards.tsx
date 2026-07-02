import {
  SERVICES,
  SERVICE_TEXT,
  SERVICE_DETAILS_HREF,
} from '@/lib/data/services';

/** Arrow icon used by every service card's "View Details" link. */
function ArrowIcon() {
  return (
    <svg
      width="19"
      height="16"
      viewBox="0 0 19 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0 8.00008L15 8.00008M18.3361 8.01939C15.2241 7.82927 9 9.16017 9 16.0048M18.3361 7.98545C15.2241 8.17558 9 6.84467 9 0"
        stroke="#8B5CF6"
        strokeWidth="1.5"
      ></path>
    </svg>
  );
}

// Staggered WOW reveal delays, repeating every three cards as in the original.
const DELAYS = ['.3s', '.5s', '.7s'];

/**
 * The six-card service grid reused on the home, about and services pages.
 * Renders only the `.row` of cards so each page can keep its own section
 * wrapper and heading.
 */
export default function ServiceCards() {
  return (
    <div className="row g-2">
      {SERVICES.map((service, i) => (
        <div
          key={service.number}
          className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp"
          data-wow-delay={DELAYS[i % DELAYS.length]}
        >
          <div className="service-block-one">
            <div className="inner-block">
              <span className="dot"></span>
              <span className="number">{service.number}</span>
              <div className="content-box">
                <div className="icon">
                  <img src={service.icon} alt="" />
                </div>
                <h4 className="title">
                  <a href={SERVICE_DETAILS_HREF}>{service.title}</a>
                </h4>
                <div className="text">{SERVICE_TEXT}</div>
                <a href={SERVICE_DETAILS_HREF} className="arrow-link">
                  View Details
                  <ArrowIcon />
                </a>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
