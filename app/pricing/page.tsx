import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import PageBanner from '@/components/PageBanner';

export const metadata: Metadata = { title: 'Just Advertise – Pricing' };

export default function Page() {
  return (
    <SiteShell headerVariant="two" footerVariant="newsletter">
      <PageBanner title="Pricing" current="Pricing" />

      {/* Pricing Section Three */}
      <section className="pricing-section-2 fix section-padding">
        <div className="container">
          <div className="row">
            <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".3s">
              <div className="pricing-block">
                <div className="inner-box">
                  <div className="pricing-header">
                    <h6 className="sub-title">Starter Plan</h6>
                    <h2 className="price"><sup>$</sup> 399 <sub>/ Monthly</sub></h2>
                    <div className="pricing-flower"><img src="/images/icons/pricing-flower-2-1.png" alt="" /></div>
                  </div>
                  <ul className="pricing-list">
                    <li><img src="/images/icons/check-2-1.png" alt="" />Full Website SEO Audit</li>
                    <li><img src="/images/icons/check-2-1.png" alt="" />Keyword Research &amp; Targeting</li>
                    <li><img src="/images/icons/check-2-1.png" alt="" />Market &amp; Industry Research</li>
                    <li><img src="/images/icons/check-2-1.png" alt="" />SEO Strategy Development</li>
                    <li><img src="/images/icons/check-2-1.png" alt="" />Monthly Health Reports</li>
                  </ul>
                  <div className="pricing-button">
                    <a href="/contact" className="pricing-btn">Get Started</a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".5s">
              <div className="pricing-block style-2">
                <div className="inner-box">
                  <div className="recommend">Recommended</div>
                  <div className="pricing-header">
                    <h6 className="sub-title">Professional Plan</h6>
                    <h2 className="price"><sup>$</sup> 660 <sub>/ Monthly</sub></h2>
                    <div className="pricing-flower"><img src="/images/icons/pricing-flower-2-1.png" alt="" /></div>
                  </div>
                  <ul className="pricing-list">
                    <li><img src="/images/icons/check-2-1.png" alt="" />Full Website SEO Audit</li>
                    <li><img src="/images/icons/check-2-1.png" alt="" />Keyword Research &amp; Targeting</li>
                    <li><img src="/images/icons/check-2-1.png" alt="" />Market &amp; Industry Research</li>
                    <li><img src="/images/icons/check-2-1.png" alt="" />SEO Strategy Development</li>
                    <li><img src="/images/icons/check-2-1.png" alt="" />Monthly Health Reports</li>
                  </ul>
                  <div className="pricing-button">
                    <a href="/contact" className="pricing-btn">Get Started</a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".7s">
              <div className="pricing-block">
                <div className="inner-box">
                  <div className="pricing-header">
                    <h6 className="sub-title">Enterprise Plan</h6>
                    <h2 className="price"><sup>$</sup> 990 <sub>/ Monthly</sub></h2>
                    <div className="pricing-flower"><img src="/images/icons/pricing-flower-2-1.png" alt="" /></div>
                  </div>
                  <ul className="pricing-list">
                    <li><img src="/images/icons/check-2-1.png" alt="" />Full Website SEO Audit</li>
                    <li><img src="/images/icons/check-2-1.png" alt="" />Keyword Research &amp; Targeting</li>
                    <li><img src="/images/icons/check-2-1.png" alt="" />Market &amp; Industry Research</li>
                    <li><img src="/images/icons/check-2-1.png" alt="" />SEO Strategy Development</li>
                    <li><img src="/images/icons/check-2-1.png" alt="" />Monthly Health Reports</li>
                  </ul>
                  <div className="pricing-button">
                    <a href="/contact" className="pricing-btn">Get Started</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End Pricing Section Three */}
    </SiteShell>
  );
}
