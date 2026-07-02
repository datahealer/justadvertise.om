import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import PageBanner from '@/components/PageBanner';

export const metadata: Metadata = { title: 'Just Advertise – News Details' };

export default function Page() {
  return (
    <SiteShell headerVariant="two" footerVariant="newsletter">
      {/* Start main-content */}
      <PageBanner title="News Details" current="News" />
      {/* end main-content */}

      {/* Blog Details Start */}
      <section className="blog-details pt-120 pb-120">
        <div className="container">
          <div className="row">
            <div className="col-xl-8 col-lg-7">
              <div className="blog-details__left">
                <div className="blog-details__img">
                  <img src="/images/resource/news-details.jpg" alt="" />
                  <div className="blog-details__date">
                    <span className="day">28</span>
                    <span className="month">Aug</span>
                  </div>
                </div>
                <div className="blog-details__content">
                  <ul className="list-unstyled blog-details__meta">
                    <li><a href="/insights/details"><i className="fas fa-user-circle"></i> Admin</a> </li>
                    <li><a href="/insights/details"><i className="fas fa-comments"></i> 02 Comments</a></li>
                  </ul>
                  <h3 className="blog-details__title">Technical SEO Audit Framework for 2026</h3>
                  <p className="blog-details__text-2 mb-3">Mauris non dignissim purus, ac commodo diam. Donec sit amet lacinia nulla. Aliquam quis purus in justo pulvinar tempor. Aliquam tellus nulla, sollicitudin at euismod nec, feugiat at nisi. Quisque vitae odio nec lacus interdum tempus. Phasellus a rhoncus erat. Vivamus vel eros vitae est aliquet </p>
                  <p className="blog-details__text-2 mb-3">Mauris non dignissim purus, ac commodo diam. Donec sit amet lacinia nulla. Aliquam quis purus in justo pulvinar tempor. Aliquam tellus nulla, sollicitudin at euismod nec, feugiat at nisi. Quisque vitae odio nec lacus interdum tempus. Phasellus a rhoncus erat. Vivamus vel eros vitae est aliquet </p>
                  <p className="blog-details__text-2 mb-3">Mauris non dignissim purus, ac commodo diam. Donec sit amet lacinia nulla. Aliquam quis purus in justo pulvinar tempor. Aliquam tellus nulla, sollicitudin at euismod nec, feugiat at nisi. Quisque vitae odio nec lacus interdum tempus. Phasellus a rhoncus erat. Vivamus vel eros vitae est aliquet </p>
                </div>
                <div className="blog-details__bottom">
                  <p className="blog-details__tags"> <span>Tags</span> <a href="/insights/details">Business</a> <a href="/insights/details">Agency</a> </p>
                  <div className="blog-details__social-list"> <a href="/insights/details"><i className="fa fa-x"></i></a> <a href="/insights/details"><i className="fab fa-facebook"></i></a> <a href="/insights/details"><i className="fab fa-pinterest-p"></i></a> <a href="/insights/details"><i className="fab fa-instagram"></i></a> </div>
                </div>
                <div className="nav-links">
                  <div className="prev">
                    <a href="/insights/details" rel="prev">Bring to the table win-win survival strategies</a>
                  </div>
                  <div className="next">
                    <a href="/insights/details" rel="next">How to lead a healthy &amp; well-balanced life</a>
                  </div>
                </div>
                <div className="comment-one">
                  <h3 className="comment-one__title">2 Comments</h3>
                  <div className="comment-one__single">
                    <div className="comment-one__image"> <img src="/images/resource/testi1-1.jpg" alt="" /> </div>
                    <div className="comment-one__content">
                      <h3>Kevin Martin</h3>
                      <p>Mauris non dignissim purus, ac commodo diam. Donec sit amet lacinia nulla. Aliquam quis purus in justo pulvinar tempor. Aliquam tellus nulla, sollicitudin at euismod.</p>
                      <a href="/insights/details" className="theme-btn btn-style-one comment-one__btn">Reply</a>
                    </div>
                  </div>
                  <div className="comment-one__single">
                    <div className="comment-one__image"> <img src="/images/resource/testi1-1.jpg" alt="" /> </div>
                    <div className="comment-one__content">
                      <h3>Sarah Albert</h3>
                      <p>Mauris non dignissim purus, ac commodo diam. Donec sit amet lacinia nulla. Aliquam quis purus in justo pulvinar tempor. Aliquam tellus nulla, sollicitudin at euismod.</p>
                      <a href="/insights/details" className="theme-btn btn-style-one comment-one__btn">Reply</a>
                    </div>
                  </div>
                  <div className="comment-form">
                    <h3 className="comment-form__title mb-3">Leave a Comment</h3>
                    <form id="contact_form" name="contact_form" className="" action="/includes/sendmail.php" method="post">
                      <div className="row">
                        <div className="col-sm-6">
                          <div className="mb-3">
                            <input name="form_name" className="form-control" type="text" placeholder="Enter Name" />
                          </div>
                        </div>
                        <div className="col-sm-6">
                          <div className="mb-3">
                            <input name="form_email" className="form-control required email" type="email" placeholder="Enter Email" />
                          </div>
                        </div>
                      </div>
                      <div className="mb-3">
                        <textarea name="form_message" className="form-control required" rows={5} placeholder="Enter Message"></textarea>
                      </div>
                      <div className="mb-3 theme-btn-main">
                        <input name="form_botcheck" className="form-control" type="hidden" value="" />
                        <button type="submit" className="btn-style-one" data-loading-text="Please wait...">
                          <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                          <span className="btn-title">Submit Comment</span>
                          <span className="btn-arrow-right"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-5">
              <div className="sidebar">
                <div className="sidebar__single sidebar__search">
                  <form action="#" className="sidebar__search-form">
                    <input type="search" placeholder="Search here" />
                    <button type="submit"><i className="lnr-icon-search"></i></button>
                  </form>
                </div>
                <div className="sidebar__single sidebar__post">
                  <h3 className="sidebar__title">Latest Posts</h3>
                  <ul className="sidebar__post-list list-unstyled">
                    <li>
                      <div className="sidebar__post-image"> <img src="/images/resource/news-1.jpg" alt="" /> </div>
                      <div className="sidebar__post-content">
                        <h3>
                          <span className="sidebar__post-content-meta">
                          <i className="fas fa-user-circle"></i>Admin</span>
                          <a href="/insights/details">Cloud Migration Strategy for Businesses</a>
                        </h3>
                      </div>
                    </li>
                    <li>
                      <div className="sidebar__post-image"> <img src="/images/resource/news-2.jpg" alt="" /> </div>
                      <div className="sidebar__post-content">
                        <h3>
                          <span className="sidebar__post-content-meta">
                          <i className="fas fa-user-circle"></i>Admin</span>
                          <a href="/insights/details">Cybersecurity Risk Assessment Guide</a>
                        </h3>
                      </div>
                    </li>
                    <li>
                      <div className="sidebar__post-image"> <img src="/images/resource/news-3.jpg" alt="" /> </div>
                      <div className="sidebar__post-content">
                        <h3>
                          <span className="sidebar__post-content-meta">
                          <i className="fas fa-user-circle"></i>Admin</span>
                          <a href="/insights/details">Scalable Web Application Architecture</a>
                        </h3>
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="sidebar__single sidebar__category">
                  <h3 className="sidebar__title">Categories</h3>
                  <ul className="sidebar__category-list list-unstyled">
                    <li><a href="/insights/details">Performance Marketing<span className="icon-right-arrow"></span></a> </li>
                    <li className="active"><a href="/insights/details">Web Development<span className="icon-right-arrow"></span></a></li>
                    <li><a href="/insights/details">IT Infrastructure<span className="icon-right-arrow"></span></a> </li>
                    <li><a href="/insights/details">Cybersecurity<span className="icon-right-arrow"></span></a> </li>
                    <li><a href="/insights/details">Cloud Solutions<span className="icon-right-arrow"></span></a> </li>
                    <li><a href="/insights/details">UI/UX Strategy<span className="icon-right-arrow"></span></a> </li>
                  </ul>
                </div>
                <div className="sidebar__single sidebar__tags">
                  <h3 className="sidebar__title">Tags</h3>
                  <div className="sidebar__tags-list"> <a href="#">DevOps</a> <a href="#">LinkBuilding</a> <a href="#">LocalSearch</a> <a href="#">PPC</a> <a href="#">CRO</a> <a href="#">Typography</a> </div>
                </div>
                <div className="sidebar__single sidebar__comments">
                  <h3 className="sidebar__title">Recent Comments</h3>
                  <ul className="sidebar__comments-list list-unstyled">
                    <li>
                      <div className="sidebar__comments-icon"> <i className="fas fa-comments"></i> </div>
                      <div className="sidebar__comments-text-box">
                        <p>A wordpress commenter on <br /> launch new mobile app</p>
                      </div>
                    </li>
                    <li>
                      <div className="sidebar__comments-icon"> <i className="fas fa-comments"></i> </div>
                      <div className="sidebar__comments-text-box">
                        <p> <span>John Doe</span> on template:</p>
                        <h5>comments</h5>
                      </div>
                    </li>
                    <li>
                      <div className="sidebar__comments-icon"> <i className="fas fa-comments"></i> </div>
                      <div className="sidebar__comments-text-box">
                        <p>A wordpress commenter on <br /> launch new mobile app</p>
                      </div>
                    </li>
                    <li>
                      <div className="sidebar__comments-icon"> <i className="fas fa-comments"></i> </div>
                      <div className="sidebar__comments-text-box">
                        <p> <span>John Doe</span> on template:</p>
                        <h5>comments</h5>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Blog Details End */}
    </SiteShell>
  );
}
