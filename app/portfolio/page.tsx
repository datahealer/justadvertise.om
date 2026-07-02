import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import PageBanner from '@/components/PageBanner';

export const metadata: Metadata = { title: 'Just Advertise – Portfolio' };

export default function Page() {
  return (
    <SiteShell headerVariant="two" footerVariant="newsletter">
      <PageBanner title="Project" current="Project" />

      {/* Project Section Start */}
      <section className="project-section-3 section-padding">
        <div className="project-light">
          <img src="/images/icons/project-light3-1.png" alt="" />
        </div>
        <div className="container">
          <div className="row g-4 g-xl-5">
            <div className="col-lg-6 col-md-6">
              <div className="sec-title mb-0">
                <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle">
                <img src="/images/icons/star.png" alt="img" />Case Study</span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">Selected Case Studies That Reflect <span>Our Expertise</span></h2>
              </div>
              <div className="project-block-three wow fadeInUp" data-wow-delay=".5s">
                <div className="inner-block">
                    <div className="image-block">
                      <img className="hover-img " src="/images/resource/project3-1.jpg" alt="" />
                      <img className="hover-img " src="/images/resource/project3-1.jpg" alt="" />
                      <div className="tag-items">
                        <a href="/portfolio">Design</a>
                        <a href="/portfolio">UI/UX Design</a>
                        <a href="/portfolio">Branding</a>
                      </div>
                    </div>
                    <div className="content-block">
                      <div className="text">
                          09 October, 2025
                      </div>
                      <h4 className="title">
                          <a href="/portfolio-details">Legacy System Migration to cloud</a>
                      </h4>
                    </div>
                </div>
              </div>
              <div className="project-block-three wow fadeInUp" data-wow-delay=".5s">
                <div className="inner-block style-height-2">
                    <div className="image-block">
                      <img className="hover-img " src="/images/resource/project3-2.jpg" alt="" />
                      <img className="hover-img " src="/images/resource/project3-2.jpg" alt="" />
                      <div className="tag-items">
                        <a href="/portfolio">Design</a>
                        <a href="/portfolio">UI/UX Design</a>
                        <a href="/portfolio">Branding</a>
                      </div>
                    </div>
                    <div className="content-block">
                      <div className="text">
                          09 October, 2025
                      </div>
                      <h4 className="title">
                          <a href="/portfolio-details">Hybrid &amp; Progressive Web Apps</a>
                      </h4>
                    </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-6">
               <div className="project-block-three wow fadeInUp" data-wow-delay=".3s">
                  <div className="inner-block top-margin-none">
                      <div className="image-block">
                        <img className="hover-img " src="/images/resource/project3-3.jpg" alt="" />
                        <img className="hover-img " src="/images/resource/project3-3.jpg" alt="" />
                        <div className="tag-items">
                          <a href="/portfolio">Design</a>
                          <a href="/portfolio">UI/UX Design</a>
                          <a href="/portfolio">Branding</a>
                        </div>
                      </div>
                      <div className="content-block">
                         <div className="text">
                            09 October, 2025
                        </div>
                        <h4 className="title">
                            <a href="/portfolio-details">Enterprise Mobile Solutions</a>
                        </h4>
                      </div>
                  </div>
                </div>
                 <div className="project-block-three wow fadeInUp" data-wow-delay=".5s">
                    <div className="inner-block style-height-2">
                        <div className="image-block">
                          <img className="hover-img " src="/images/resource/project3-4.jpg" alt="" />
                          <img className="hover-img " src="/images/resource/project3-4.jpg" alt="" />
                          <div className="tag-items">
                            <a href="/portfolio">Design</a>
                            <a href="/portfolio">UI/UX Design</a>
                            <a href="/portfolio">Branding</a>
                          </div>
                        </div>
                        <div className="content-block">
                          <div className="text">
                              09 October, 2025
                          </div>
                          <h4 className="title">
                              <a href="/portfolio-details">Load Balancing &amp; Scaling Solutions</a>
                          </h4>
                        </div>
                    </div>
                    <div className="project-button wt-hover-btn-wrapper text-center wow fadeInUp" data-wow-delay=".4s">
                        <a href="/portfolio" className="project-btn wt-hover-btn wt-hover-btn-item">
                           View All Work
                            <span className="d-block"><img src="/images/resource/arrow.png" alt="img" /></span>
                        </a>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </section>
      {/* Project Section End */}
    </SiteShell>
  );
}
