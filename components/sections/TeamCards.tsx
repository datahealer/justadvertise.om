import { TEAM } from '@/lib/data/people';
import { SITE } from '@/lib/data/site';

const DELAYS = ['.3s', '.5s', '.7s'];

/**
 * Team cards (the template's "team-block"), from the real team list. A member
 * without a portrait gets the brand tile instead of a stock photo.
 */
export default function TeamCards() {
  return (
    <div className="row justify-content-center">
      {TEAM.map((member, i) => {
        const photo = member.photo ?? '/images/team/brand-tile.jpg';
        return (
          <div
            key={member.name}
            className="col-lg-4 col-md-6 wow fadeInUp"
            data-wow-delay={DELAYS[i % DELAYS.length]}
          >
            <div className="team-block">
              <div className="inner-block">
                <div className="image-block">
                  <img src={photo} alt={member.name} />
                  <img src={photo} alt="" />
                </div>
                <div className="content-block">
                  <h4 className="title">
                    {member.href ? <a href={member.href}>{member.name}</a> : member.name}
                  </h4>
                  <div className="text">{member.role}</div>
                  <div className="social-icon">
                    <a href={member.instagram ?? SITE.instagramHref} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                      <i className="fa-brands fa-instagram"></i>
                    </a>
                    <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                      <i className="fa-brands fa-whatsapp"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
