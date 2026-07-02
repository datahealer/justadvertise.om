import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import PageBanner from '@/components/PageBanner';

export const metadata: Metadata = { title: 'Just Advertise – Service Details' };

export default function Page() {
  return (
    <SiteShell headerVariant="two" footerVariant="newsletter">
      <PageBanner title="Service Details" current="Services" />

      {/* Start Services Details */}
      <section className="services-details pt-120 pb-120">
        <div className="container">
          <div className="row">
            {/* Start Services Details Sidebar */}
            <div className="col-lg-4">
              <div className="service-sidebar">
                {/* Start Services Details Sidebar Single */}
                <div className="sidebar-widget service-sidebar-single">

                  <div className="sidebar-service-list">
                    <ul>
                      <li><a href="/service-details" className="current"><i className="fas fa-angle-right"></i><span>App Development</span></a></li>
                      <li className="current"><a href="/service-details"><i className="fas fa-angle-right"></i><span>UI/UX Design</span></a></li>
                      <li><a href="/service-details"><i className="fas fa-angle-right"></i><span>Website Design</span></a></li>
                      <li><a href="/service-details"><i className="fas fa-angle-right"></i><span>Web Development</span></a></li>
                      <li><a href="/service-details"><i className="fas fa-angle-right"></i><span>E-commerce Development</span></a></li>
                      <li><a href="/service-details"><i className="fas fa-angle-right"></i><span>Branding Identity</span></a></li>
                    </ul>
                  </div>

                  <div className="service-details-help">
                    <div className="help-shape-1"></div>
                    <div className="help-shape-2"></div>
                    <h2 className="help-title">Contact with <br /> us for any <br /> advice</h2>
                    <div className="help-icon">
                      <span className=" lnr-icon-phone-handset"></span>
                    </div>
                    <div className="help-contact">
                      <p>Need help? Talk to an expert</p>
                      <a href="tel:12463330079">+892 ( 123 ) 112 - 9999</a>
                    </div>
                  </div>

                  {/* Start Services Details Sidebar Single */}
                  <div className="sidebar-widget service-sidebar-single mt-4">
                    <div className="service-sidebar-single-btn wow fadeInUp" data-wow-delay="0.5s" data-wow-duration="1200m">
                      <a href="#" className="theme-btn btn-style-one d-grid">
                        <span><i className="fas fa-file-pdf"></i> download pdf file</span>
                      </a>
                    </div>
                  </div>
                </div>
                {/* End Services Details Sidebar */}
              </div>
            </div>
            {/* Start Services Details Content */}
            <div className="col-lg-8">
              <div className="services-details__content">
                <div className="service-details-image fix">
                  <img className="w-100" data-speed=".8" src="/images/resource/service-details.jpg" alt="" />
                </div>
                <h3 className="mt-4 mb-2">Service Overview</h3>
                <p className="text mb-3">Lorem ipsum is simply free text used by copytyping refreshing. Neque porro est qui dolorem ipsum quia quaed inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Aelltes port lacus quis enim var sed efficitur turpis gilla sed sit amet finibus eros. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the ndustry standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make </p>
                <p className="text mb-3">When an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged Lorem ipsum dolor sit amet consec tetur adipis icing elit  </p>
                <div className="content mt-40">
                  <div className="text">
                    <h3 className="mb-2">Service Center</h3>
                    <p className="text mb-3">Lorem ipsum is simply free text used by copytyping refreshing. Neque porro est qui dolorem ipsum quia quaed inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
                    <blockquote className="blockquote-one mb-3">Lorem ipsum dolor sit amet, consectetur notted adipisicing elit sed do eiusmod remaining essentially unchanged Lorem ipsum dolor sit amet consec tetur</blockquote>
                  </div>
                  <div className="swiper project-image-slider pb-0">
                    <div className="swiper-wrapper">
                      <div className="swiper-slide">
                        <figure className="image">
                          <img className="w-100" src="/images/resource/service-d1.jpg" alt="" />
                        </figure>
                        <p className="text">Lorem ipsum dolor sit amet consec adipis elit Dolor repellat pariatur temporibus doloribus hic conse quatur copy typing refreshing</p>
                      </div>
                      <div className="swiper-slide">
                        <figure className="image">
                          <img className="w-100" src="/images/resource/service-d2.jpg" alt="" />
                        </figure>
                        <p className="text">Lorem ipsum dolor sit amet consec adipis elit Dolor repellat pariatur temporibus doloribus hic conse quatur copy typing refreshing</p>
                      </div>
                      <div className="swiper-slide">
                        <figure className="image">
                          <img className="w-100" src="/images/resource/service-d1.jpg" alt="" />
                        </figure>
                        <p className="text">Lorem ipsum dolor sit amet consec adipis elit Dolor repellat pariatur temporibus doloribus hic conse quatur copy typing refreshing</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="faq-content mt-5">
                  <h3 className="mb-3">Frequently Asked Question</h3>
                  <p className="text mb-3">Lorem ipsum is simply free text used by copytyping refreshing. Neque porro est qui dolorem ipsum quia quaed inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
                  <ul className="accordion-box wow fadeInUp p-0 mt-40" data-wow-delay=".3s">
                    {/* Block */}
                    <li className="accordion block">
                      <div className="acc-btn">What services does your creative agency offer?
                        <div className="icon fa fa-plus"></div>
                      </div>
                      <div className="acc-content">
                        <div className="content">
                          <div className="text">There are many variations of passages the majority have suffered alteration in some fo injected humour, or randomised words believable.</div>
                        </div>
                      </div>
                    </li>
                    {/* Block */}
                    <li className="accordion block active-block">
                      <div className="acc-btn active">Do you provide brand guidelines?
                        <div className="icon fa fa-plus"></div>
                      </div>
                      <div className="acc-content current">
                        <div className="content">
                          <div className="text">There are many variations of passages the majority have suffered alteration in some fo injected humour, or randomised words believable.</div>
                        </div>
                      </div>
                    </li>
                    {/* Block */}
                    <li className="accordion block">
                      <div className="acc-btn">Will my website be mobile-friendly?
                        <div className="icon fa fa-plus"></div>
                      </div>
                      <div className="acc-content">
                        <div className="content">
                          <div className="text">There are many variations of passages the majority have suffered alteration in some fo injected humour, or randomised words believable.</div>
                        </div>
                      </div>
                    </li>
                    {/* Block */}
                    <li className="accordion block">
                      <div className="acc-btn">Do you provide digital marketing services?
                        <div className="icon fa fa-plus"></div>
                      </div>
                      <div className="acc-content">
                        <div className="content">
                          <div className="text">There are many variations of passages the majority have suffered alteration in some fo injected humour, or randomised words believable.</div>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            {/* End Services Details Content */}
          </div>
        </div>
      </section>
      {/* End Services Details */}
    </SiteShell>
  );
}
