import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import PageBanner from '@/components/PageBanner';

export const metadata: Metadata = { title: 'Just Advertise – Insights' };

export default function Page() {
  return (
    <SiteShell headerVariant="two" footerVariant="newsletter">
      {/* Start main-content */}
      <PageBanner title="News Grid" current="News" />
      {/* end main-content */}

      {/* Blog Section */}
      <section className="blog-section pt-90 pb-120">
        <div className="auto-container">
          <div className="row">
            <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".1s">
              <div className="blog-box">
                <div className="inner-box">
                  <div className="image-box">
                    <img src="/images/resource/news-1-1.jpg" alt="" />
                    <img src="/images/resource/news-1-1.jpg" alt="" />
                    <div className="num">20</div>
                  </div>
                  <div className="content-box">
                    <a href="/insights/details" className="post-text">Digital Agency</a><h4 className="title"> <a href="/insights/details"> Why Your Brand Needs a Strong Online Presence</a></h4>
                    <a href="/insights/details" className="arrow-link">
                      Read More
                      <svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 5.60006L10.5 5.60006M12.8353 5.61358C10.6569 5.48049 6.3 6.41212 6.3 11.2034M12.8353 5.58981C10.6569 5.7229 6.3 4.79127 6.3 0" stroke="white" strokeWidth="1.5"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".2s">
              <div className="blog-box">
                <div className="inner-box">
                  <div className="image-box">
                    <img src="/images/resource/news-1-2.jpg" alt="" />
                    <img src="/images/resource/news-1-2.jpg" alt="" />
                    <div className="num">05</div>
                  </div>
                  <div className="content-box">
                    <a href="/insights/details" className="post-text">Digital Agency</a><h4 className="title"> <a href="/insights/details"> Designing User Experiences That Actually Convert</a></h4>
                    <a href="/insights/details" className="arrow-link">
                      Read More
                      <svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 5.60006L10.5 5.60006M12.8353 5.61358C10.6569 5.48049 6.3 6.41212 6.3 11.2034M12.8353 5.58981C10.6569 5.7229 6.3 4.79127 6.3 0" stroke="white" strokeWidth="1.5"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".3s">
              <div className="blog-box">
                <div className="inner-box">
                  <div className="image-box">
                    <img src="/images/resource/news-1-3.jpg" alt="" />
                    <img src="/images/resource/news-1-3.jpg" alt="" />
                    <div className="num">08</div>
                  </div>
                  <div className="content-box">
                    <a href="/insights/details" className="post-text">Digital Agency</a>
                    <h4 className="title"><a href="/insights/details"> Brand Identity Essentials for Digital Businesses</a></h4>
                    <a href="/insights/details" className="arrow-link">
                      Read More
                      <svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 5.60006L10.5 5.60006M12.8353 5.61358C10.6569 5.48049 6.3 6.41212 6.3 11.2034M12.8353 5.58981C10.6569 5.7229 6.3 4.79127 6.3 0" stroke="white" strokeWidth="1.5"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".4s">
              <div className="blog-box">
                <div className="inner-box">
                  <div className="image-box">
                    <img src="/images/resource/news-1-2.jpg" alt="" />
                    <img src="/images/resource/news-1-2.jpg" alt="" />
                    <div className="num">05</div>
                  </div>
                  <div className="content-box">
                    <a href="/insights/details" className="post-text">Digital Agency</a><h4 className="title"> <a href="/insights/details"> Designing User Experiences That Actually Convert</a></h4>
                    <a href="/insights/details" className="arrow-link">
                      Read More
                      <svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 5.60006L10.5 5.60006M12.8353 5.61358C10.6569 5.48049 6.3 6.41212 6.3 11.2034M12.8353 5.58981C10.6569 5.7229 6.3 4.79127 6.3 0" stroke="white" strokeWidth="1.5"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".5s">
              <div className="blog-box">
                <div className="inner-box">
                  <div className="image-box">
                    <img src="/images/resource/news-1-3.jpg" alt="" />
                    <img src="/images/resource/news-1-3.jpg" alt="" />
                    <div className="num">08</div>
                  </div>
                  <div className="content-box">
                    <a href="/insights/details" className="post-text">Digital Agency</a>
                    <h4 className="title"><a href="/insights/details"> Brand Identity Essentials for Digital Businesses</a></h4>
                    <a href="/insights/details" className="arrow-link">
                      Read More
                      <svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 5.60006L10.5 5.60006M12.8353 5.61358C10.6569 5.48049 6.3 6.41212 6.3 11.2034M12.8353 5.58981C10.6569 5.7229 6.3 4.79127 6.3 0" stroke="white" strokeWidth="1.5"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".6s">
              <div className="blog-box">
                <div className="inner-box">
                  <div className="image-box">
                    <img src="/images/resource/news-1-1.jpg" alt="" />
                    <img src="/images/resource/news-1-1.jpg" alt="" />
                    <div className="num">20</div>
                  </div>
                  <div className="content-box">
                    <a href="/insights/details" className="post-text">Digital Agency</a><h4 className="title"> <a href="/insights/details"> Why Your Brand Needs a Strong Online Presence</a></h4>
                    <a href="/insights/details" className="arrow-link">
                      Read More
                      <svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 5.60006L10.5 5.60006M12.8353 5.61358C10.6569 5.48049 6.3 6.41212 6.3 11.2034M12.8353 5.58981C10.6569 5.7229 6.3 4.79127 6.3 0" stroke="white" strokeWidth="1.5"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End Blog Section */}
    </SiteShell>
  );
}
