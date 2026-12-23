import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import PageBanner from '@/components/PageBanner';
import { ENGAGEMENTS, PROCESS } from '@/lib/data/site';
import { ROUTES } from '@/lib/routes';

export const metadata: Metadata = {
  title: 'How We Work | Just Advertise',
  description:
    'How Just Advertise works: discovery, analysis, creation and delivery. Hire us for a one-off project, part-time or full-time, with a plan quoted around your needs and budget.',
};

const STEP_DELAYS = [undefined, '.2s', '.4s', '.6s'];
const PLAN_DELAYS = ['.3s', '.5s', '.7s'];

export default function Page() {
  return (
    <SiteShell headerVariant="two" footerVariant="newsletter">
      <PageBanner title="How We Work" current="How We Work" />

      {/* Work Process Section Start */}
      <section className="work-process-section section-padding">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-6">
              <div className="work-process-content-1">
                <div className="sec-title mb-0">
                  <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                    <img src="/images/icons/star.png" alt="" />
                    Our Approach
                  </span>
                  <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">
                    Four Steps from First Call <span>to Final Delivery</span>
                  </h2>
                </div>
                <div className="work-process-thumb wow fadeInUp" data-wow-delay=".3s">
                  <img src="/images/icons/work-process-shape1-1.png" alt="" className="tm-gsap-animate-circle" />
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              {PROCESS.map((step, i) => (
                <div className="working-block-one wow fadeInUp" data-wow-delay={STEP_DELAYS[i % STEP_DELAYS.length]} key={step.title}>
                  <div className={i === 0 ? 'inner-block top-margin-none active' : 'inner-block'}>
                    <div className="step">{step.step}</div>
                    <div className="content-box">
                      <h4 className="title">{step.title}</h4>
                      <div className="text">{step.text}</div>
                      <div className="line"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* Work Process Section End */}

      {/* Engagement Section (the template's pricing cards, without prices) */}
      <section className="pricing-section-2 fix section-padding pt-0">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-8 col-lg-9">
              <div className="sec-title text-center">
                <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle"><img src="/images/icons/star.png" alt="" /> Ways to Work with Us</span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">A Plan Built Around <span>Your Needs and Budget</span></h2>
                <div className="text ja-lead wow fadeInUp" data-wow-delay=".2s">
                  No two brands are the same, so we do not keep a price list. Tell us what you need on a discovery call
                  and we will come back with a plan and a quote that fit.
                </div>
              </div>
            </div>
          </div>
          <div className="row ja-plans">
            {ENGAGEMENTS.map((plan, i) => (
              <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay={PLAN_DELAYS[i % PLAN_DELAYS.length]} key={plan.name}>
                <div className={plan.badge ? 'pricing-block style-2' : 'pricing-block'}>
                  <div className="inner-box">
                    {plan.badge && <div className="recommend">{plan.badge}</div>}
                    <div className="pricing-header">
                      <h6 className="sub-title">{plan.name}</h6>
                      <h3 className="ja-plan-summary">{plan.summary}</h3>
                      <div className="ja-plan-best"><span>Best for:</span> {plan.bestFor}</div>
                      <div className="pricing-flower"><img src="/images/icons/pricing-flower-2-1.png" alt="" /></div>
                    </div>
                    <ul className="pricing-list">
                      {plan.includes.map((item) => (
                        <li key={item}><img src="/images/icons/check-2-1.png" alt="" />{item}</li>
                      ))}
                    </ul>
                    <div className="pricing-button">
                      <a href={ROUTES.contact} className="pricing-btn">Get a Quote</a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* End Engagement Section */}
    </SiteShell>
  );
}
