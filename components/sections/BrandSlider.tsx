import { CLIENTS } from '@/lib/data/clients';

/**
 * The client-logo slider (the template's "brand-section"), fed by the real
 * clientele. Each slide repeats its logo twice for the hover flip, as in the
 * original markup.
 */
export default function BrandSlider() {
  return (
    <div className="brand-section ja-brand-slider wow fadeInUp" data-wow-delay=".3s">
      <div className="swiper brand-slider">
        <div className="swiper-wrapper">
          {CLIENTS.map((client) => (
            <div className="swiper-slide" key={client.name}>
              <div className="brand-box-1">
                <span className="brand-img-1">
                  <img src={client.logo} alt={client.name} />
                </span>
                <span className="brand-img-1">
                  <img src={client.logo} alt="" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
