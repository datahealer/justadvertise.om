import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import PageBanner from '@/components/PageBanner';

export const metadata: Metadata = { title: 'Just Advertise – FAQ' };

export default function Page() {
  return (
    <SiteShell headerVariant="two" footerVariant="newsletter">
      {/* Start main-content */}
      <PageBanner title="FAQ" current="FAQ" />
      {/* end main-content */}

      {/* FAQ Section */}
      <section className="faqs-section pt-120 pb-120">
        <div className="container">
          <div className="row">
            {/* FAQ Column */}
            <div className="faq-column col-lg-6">
              <div className="inner-column pt-0">
                <ul className="accordion-box wow fadeInLeft mb-5 mb-lg-0">
                  {/* Block */}
                  <li className="accordion block active-block">
                    <div className="acc-btn active">What services does your digital agency offer?
                      <div className="icon far fa-angle-down"></div>
                    </div>
                    <div className="acc-content current">
                      <div className="content">
                        <div className="text">I cannot say enough good things about the team at [Company Name]. They took our vision and turned it into a stunning website that perfectly captures our brand. The process was seamless, and they kept us informed every step of the way. </div>
                      </div>
                    </div>
                  </li>
                  {/* Block */}
                  <li className="accordion block">
                    <div className="acc-btn">How long have you been in business?
                      <div className="icon far fa-angle-down"></div>
                    </div>
                    <div className="acc-content">
                      <div className="content">
                        <div className="text">I cannot say enough good things about the team at [Company Name]. They took our vision and turned it into a stunning website that perfectly captures our brand. The process was seamless, and they kept us informed every step of the way. </div>
                      </div>
                    </div>
                  </li>
                  {/* Block */}
                  <li className="accordion block">
                    <div className="acc-btn">What industries do you specialize in?
                      <div className="icon far fa-angle-down"></div>
                    </div>
                    <div className="acc-content">
                      <div className="content">
                        <div className="text">I cannot say enough good things about the team at [Company Name]. They took our vision and turned it into a stunning website that perfectly captures our brand. The process was seamless, and they kept us informed every step of the way. </div>
                      </div>
                    </div>
                  </li>
                  {/* Block */}
                  <li className="accordion block">
                    <div className="acc-btn">Do you design custom websites?
                      <div className="icon far fa-angle-down"></div>
                    </div>
                    <div className="acc-content">
                      <div className="content">
                        <div className="text">I cannot say enough good things about the team at [Company Name]. They took our vision and turned it into a stunning website that perfectly captures our brand. The process was seamless, and they kept us informed every step of the way. </div>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
            {/* FAQ Column */}
            <div className="faq-column col-lg-6">
              <div className="inner-column pt-0">
                <ul className="accordion-box wow fadeInLeft">
                  {/* Block */}
                  <li className="accordion block active-block">
                    <div className="acc-btn active">What services does your digital agency offer?
                      <div className="icon far fa-angle-down"></div>
                    </div>
                    <div className="acc-content current">
                      <div className="content">
                        <div className="text">I cannot say enough good things about the team at [Company Name]. They took our vision and turned it into a stunning website that perfectly captures our brand. The process was seamless, and they kept us informed every step of the way. </div>
                      </div>
                    </div>
                  </li>
                  {/* Block */}
                  <li className="accordion block">
                    <div className="acc-btn">How long have you been in business?
                      <div className="icon far fa-angle-down"></div>
                    </div>
                    <div className="acc-content">
                      <div className="content">
                        <div className="text">I cannot say enough good things about the team at [Company Name]. They took our vision and turned it into a stunning website that perfectly captures our brand. The process was seamless, and they kept us informed every step of the way. </div>
                      </div>
                    </div>
                  </li>
                  {/* Block */}
                  <li className="accordion block">
                    <div className="acc-btn">What industries do you specialize in?
                      <div className="icon far fa-angle-down"></div>
                    </div>
                    <div className="acc-content">
                      <div className="content">
                        <div className="text">I cannot say enough good things about the team at [Company Name]. They took our vision and turned it into a stunning website that perfectly captures our brand. The process was seamless, and they kept us informed every step of the way. </div>
                      </div>
                    </div>
                  </li>
                  {/* Block */}
                  <li className="accordion block">
                    <div className="acc-btn">Do you design custom websites?
                      <div className="icon far fa-angle-down"></div>
                    </div>
                    <div className="acc-content">
                      <div className="content">
                        <div className="text">I cannot say enough good things about the team at [Company Name]. They took our vision and turned it into a stunning website that perfectly captures our brand. The process was seamless, and they kept us informed every step of the way. </div>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End FAQ Section */}
    </SiteShell>
  );
}
