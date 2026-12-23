import type { Metadata } from 'next';
import { ROUTES } from '@/lib/routes';

export const metadata: Metadata = { title: 'Page Not Found | Just Advertise' };

export default function NotFound() {
  return (
    <div className="page-wrapper">
      {/* Preloader */}
      <div className="preloader is-loading">
        <div className="preloader-inner">
          <div className="preloader-ball-wrap">
            <div className="preloader-ball-inner-wrap">
              <div className="preloader-ball-inner">
                <div className="preloader-ball"></div>
              </div>
              <div className="preloader-ball-shadow"></div>
            </div>
            <div id="weave-anim" className="preloader-text">Loading...</div>
          </div>
        </div>
        <div className="preloader-overlay"></div>
      </div>

      {/* 404 Section */}
      <section className="">
        <div className="auto-container pt-70 pb-100">
          <div className="row">
            <div className="col-xl-12">
              <div className="error-page__inner theme-btn-main">
                <div className="error-page__title-box">
                  <img src="/images/resource/404.png" alt="404" />
                  <h3 className="error-page__sub-title mt-50">Page not found</h3>
                </div>
                <p className="error-page__text">We make content that stops the scroll. <br /> This page just stopped.</p>
                <div className="d-flex flex-wrap justify-content-center gap-3 mt-4">
                  <a href={ROUTES.home} className="btn-style-one justify-content-center">
                    Back to Home
                  </a>
                  <a href={ROUTES.portfolio} className="btn-style-one justify-content-center">
                    See Our Work
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End 404 Section */}
    </div>
  );
}
