import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import PageBanner from '@/components/PageBanner';

export const metadata: Metadata = { title: 'Just Advertise – Team' };

export default function Page() {
  return (
    <SiteShell headerVariant="two" footerVariant="newsletter">
      <PageBanner title="Team Grid" current="Team" />

      {/* Team Section Start */}
      <section className="team-section section-padding bg-cover" style={{ backgroundImage: "url('/images/background/team-bg-1-1.jpg')" }}>
        <div className="light-shape"><img src="/images/icons/team-light-1-1.png" alt="img" /></div>
        <div className="team-shape tm-gsap-animate-circle"><img src="/images/icons/team-shape-1-1.png" alt="img" /></div>
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".1s">
              <div className="team-block">
                <div className="inner-block">
                  <div className="image-block">
                    <img src="/images/resource/team-1-1.jpg" alt="img" />
                    <img src="/images/resource/team-1-1.jpg" alt="img" />
                  </div>
                  <div className="content-block">
                    <h4 className="title"><a href="/founder">Arwa Al Barwani</a></h4>
                    <div className="text">Developer</div>
                    <div className="social-icon">
                      <a href="#"><i className="fa-brands fa-x-twitter"></i></a>
                      <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
                      <a href="#"><i className="fa-brands fa-pinterest"></i></a>
                      <a href="#"><i className="fa-brands fa-instagram"></i></a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".2s">
              <div className="team-block">
                <div className="inner-block">
                  <div className="image-block">
                    <img src="/images/resource/team-1-2.jpg" alt="img" />
                    <img src="/images/resource/team-1-2.jpg" alt="img" />
                  </div>
                  <div className="content-block">
                    <h4 className="title"><a href="/team-details">Kristin Watson</a></h4>
                    <div className="text">Developer</div>
                    <div className="social-icon">
                      <a href="#"><i className="fa-brands fa-x-twitter"></i></a>
                      <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
                      <a href="#"><i className="fa-brands fa-pinterest"></i></a>
                      <a href="#"><i className="fa-brands fa-instagram"></i></a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".3s">
              <div className="team-block">
                <div className="inner-block">
                  <div className="image-block">
                    <img src="/images/resource/team-1-3.jpg" alt="img" />
                    <img src="/images/resource/team-1-3.jpg" alt="img" />
                  </div>
                  <div className="content-block">
                    <h4 className="title"><a href="/team-details">Bessie Cooper</a></h4>
                    <div className="text">Developer</div>
                    <div className="social-icon">
                      <a href="#"><i className="fa-brands fa-x-twitter"></i></a>
                      <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
                      <a href="#"><i className="fa-brands fa-pinterest"></i></a>
                      <a href="#"><i className="fa-brands fa-instagram"></i></a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".4s">
              <div className="team-block">
                <div className="inner-block">
                  <div className="image-block">
                    <img src="/images/resource/team-1-2.jpg" alt="img" />
                    <img src="/images/resource/team-1-2.jpg" alt="img" />
                  </div>
                  <div className="content-block">
                    <h4 className="title"><a href="/team-details">Kristin Watson</a></h4>
                    <div className="text">Developer</div>
                    <div className="social-icon">
                      <a href="#"><i className="fa-brands fa-x-twitter"></i></a>
                      <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
                      <a href="#"><i className="fa-brands fa-pinterest"></i></a>
                      <a href="#"><i className="fa-brands fa-instagram"></i></a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".5s">
              <div className="team-block">
                <div className="inner-block">
                  <div className="image-block">
                    <img src="/images/resource/team-1-3.jpg" alt="img" />
                    <img src="/images/resource/team-1-3.jpg" alt="img" />
                  </div>
                  <div className="content-block">
                    <h4 className="title"><a href="/team-details">Bessie Cooper</a></h4>
                    <div className="text">Developer</div>
                    <div className="social-icon">
                      <a href="#"><i className="fa-brands fa-x-twitter"></i></a>
                      <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
                      <a href="#"><i className="fa-brands fa-pinterest"></i></a>
                      <a href="#"><i className="fa-brands fa-instagram"></i></a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".6s">
              <div className="team-block">
                <div className="inner-block">
                  <div className="image-block">
                    <img src="/images/resource/team-1-1.jpg" alt="img" />
                    <img src="/images/resource/team-1-1.jpg" alt="img" />
                  </div>
                  <div className="content-block">
                    <h4 className="title"><a href="/founder">Arwa Al Barwani</a></h4>
                    <div className="text">Developer</div>
                    <div className="social-icon">
                      <a href="#"><i className="fa-brands fa-x-twitter"></i></a>
                      <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
                      <a href="#"><i className="fa-brands fa-pinterest"></i></a>
                      <a href="#"><i className="fa-brands fa-instagram"></i></a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Team Section End */}
    </SiteShell>
  );
}
