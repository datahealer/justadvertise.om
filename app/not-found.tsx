import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Just Advertise – 404' };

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
                  <img src="/images/resource/404.png" alt="" />
                  <h3 className="error-page__sub-title mt-50">Page not found!</h3>
                </div>
                <p className="error-page__text">Sorry we can't find that page! The page you are looking <br /> for was never existed.</p>
                <form className="error-page__form" role="search" aria-label="Search Form">
                  <div className="error-page__form-input">
                    <label htmlFor="error-search" className="visually-hidden">Search</label>
                    <input type="search" id="error-search" name="s" placeholder="Search here" required aria-required="true" />
                    <button type="submit" aria-label="Submit Search"><i className="lnr lnr-icon-magnifier" aria-hidden="true"></i></button>
                  </div>
                </form>
                <a href="/" className="btn-style-one justify-content-center">
                  Back to Home
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End 404 Section */}
    </div>
  );
}
