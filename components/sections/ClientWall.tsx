import { ROUTES } from '@/lib/routes';
import { CLIENTS } from '@/lib/data/clients';

/**
 * Every client logo at once, in a tight hairline grid. Small cells and no
 * gaps let the whole clientele read as one wall, where a slider only ever
 * shows a handful.
 */
export default function ClientWall() {
  return (
    <section className="ja-wall section-padding">
      <div className="container">
        <div className="ja-wall__head">
          <div className="sec-title mb-0">
            <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
              <img src="/images/icons/star.png" alt="" />
              Our Clientele
            </span>
            <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
              Trusted by {CLIENTS.length} Brands <span>and Counting</span>
            </h2>
          </div>
          <div className="ja-wall__aside wow fadeInUp" data-wow-delay=".3s">
            <p>
              Restaurants, salons, clinics, law firms and fintech names. Different brands, different
              visions, and a plan built around each one.
            </p>
            <a href={ROUTES.testimonials} className="btn-style-one">
              <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
              <span className="btn-title">Meet Our Clients</span>
              <span className="btn-arrow-right"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
            </a>
          </div>
        </div>
        <ul className="ja-wall__grid wow fadeInUp" data-wow-delay=".2s">
          {CLIENTS.map((client) => (
            <li key={client.name}>
              <img src={client.logo} alt={client.name} title={client.name} loading="lazy" width={400} height={200} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
