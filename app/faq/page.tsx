import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import PageBanner from '@/components/PageBanner';
import { FAQS, Faq, SITE } from '@/lib/data/site';
import { ROUTES } from '@/lib/routes';

export const metadata: Metadata = {
  title: 'FAQ | Just Advertise',
  description:
    'Answers to the questions we hear most: what Just Advertise does, how we get started, what it costs, and how part-time and full-time plans work.',
};

/** One accordion column. The first question of each column starts open, as in the template. */
function FaqColumn({ faqs, className }: { faqs: Faq[]; className: string }) {
  return (
    <div className="faq-column col-lg-6">
      <div className="inner-column pt-0">
        <ul className={className}>
          {faqs.map((faq, i) => (
            <li key={faq.question} className={i === 0 ? 'accordion block active-block' : 'accordion block'}>
              <div className={i === 0 ? 'acc-btn active' : 'acc-btn'}>
                {faq.question}
                <div className="icon far fa-angle-down"></div>
              </div>
              <div className={i === 0 ? 'acc-content current' : 'acc-content'}>
                <div className="content">
                  <div className="text">{faq.answer}</div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Page() {
  const half = Math.ceil(FAQS.length / 2);

  return (
    <SiteShell headerVariant="two" footerVariant="newsletter">
      {/* Start main-content */}
      <PageBanner title="FAQ" current="FAQ" />
      {/* end main-content */}

      {/* FAQ Section */}
      <section className="faqs-section pt-120 pb-120">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-8 col-lg-9">
              <div className="sec-title text-center mb-60">
                <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle"><img src="/images/icons/star.png" alt="" /> Good Questions</span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">Everything You Wanted to Ask, <span>Answered</span></h2>
              </div>
            </div>
          </div>
          <div className="row">
            <FaqColumn faqs={FAQS.slice(0, half)} className="accordion-box wow fadeInLeft mb-5 mb-lg-0" />
            <FaqColumn faqs={FAQS.slice(half)} className="accordion-box wow fadeInLeft" />
          </div>
          <div className="text-center mt-5 pt-3 wow fadeInUp" data-wow-delay=".3s">
            <div className="text ja-lead mb-4">
              Did not find your question? Ask us directly on{' '}
              <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp, {SITE.phone}</a>.
            </div>
            <a href={ROUTES.contact} className="btn-style-one">
              <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
              <span className="btn-title">Ask Us Anything</span>
              <span className="btn-arrow-right"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
            </a>
          </div>
        </div>
      </section>
      {/* End FAQ Section */}
    </SiteShell>
  );
}
