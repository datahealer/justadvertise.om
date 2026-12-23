import { INSIGHTS, insightHref, insightImage } from '@/lib/data/insights';

const DELAYS = ['.3s', '.5s', '.7s'];

/** The three-card article row (the template's "blog-box"), from real articles. */
export default function InsightCards() {
  return (
    <div className="row">
      {INSIGHTS.map((insight, i) => {
        const href = insightHref(insight);
        const image = insightImage(insight, '424x405');
        return (
          <div
            key={insight.slug}
            className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp"
            data-wow-delay={DELAYS[i % DELAYS.length]}
          >
            <div className="blog-box">
              <div className="inner-box">
                <div className="image-box">
                  <img src={image} alt={insight.title} />
                  <img src={image} alt="" />
                  <div className="num">{insight.date.day}</div>
                </div>
                <div className="content-box">
                  <a href={href} className="post-text">{insight.category}</a>
                  <h4 className="title">
                    <a href={href}>{insight.title}</a>
                  </h4>
                  <a href={href} className="arrow-link">
                    Read More
                    <svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M0 5.60006L10.5 5.60006M12.8353 5.61358C10.6569 5.48049 6.3 6.41212 6.3 11.2034M12.8353 5.58981C10.6569 5.7229 6.3 4.79127 6.3 0" stroke="white" strokeWidth="1.5" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
