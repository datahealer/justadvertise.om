import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteShell from '@/components/SiteShell';
import PageBanner from '@/components/PageBanner';
import { ROUTES } from '@/lib/routes';
import { SERVICES, serviceHref } from '@/lib/data/services';
import { SITE } from '@/lib/data/site';
import { workImage } from '@/lib/data/work';

type Params = { slug: string };

/** Services that have their own landing page (`href`) are not built here. */
const PAGES = SERVICES.filter((service) => !service.href);

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return PAGES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const service = PAGES.find((item) => item.slug === slug);
  if (!service) return {};
  return {
    title: `${service.title} in Oman | ${SITE.name}`,
    description: service.text,
  };
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = PAGES.find((item) => item.slug === slug);
  if (!service) notFound();

  return (
    <SiteShell headerVariant="two" footerVariant="newsletter">
      <PageBanner title={service.title} current="Services" />

      {/* Start Services Details */}
      <section className="services-details pt-120 pb-120">
        <div className="container">
          <div className="row">
            {/* Start Services Details Sidebar */}
            <div className="col-lg-4">
              <div className="service-sidebar">
                <div className="sidebar-widget service-sidebar-single">
                  <div className="sidebar-service-list">
                    <ul>
                      {SERVICES.map((item) => (
                        <li key={item.slug} className={item.slug === service.slug ? 'current' : undefined}>
                          <a href={serviceHref(item)}>
                            <i className="fas fa-angle-right"></i>
                            <span>{item.title}</span>
                          </a>
                        </li>
                      ))}
                      <li>
                        <a href={ROUTES.seo}>
                          <i className="fas fa-angle-right"></i>
                          <span>SEO</span>
                        </a>
                      </li>
                    </ul>
                  </div>

                  <div className="service-details-help">
                    <div className="help-shape-1"></div>
                    <div className="help-shape-2"></div>
                    <h2 className="help-title">Let&rsquo;s talk <br /> about your <br /> brand</h2>
                    <div className="help-icon">
                      <span className=" lnr-icon-phone-handset"></span>
                    </div>
                    <div className="help-contact">
                      <p>Call or WhatsApp</p>
                      <a href={SITE.phoneHref}>{SITE.phone}</a>
                    </div>
                  </div>

                  <div className="sidebar-widget service-sidebar-single mt-4">
                    <div className="service-sidebar-single-btn wow fadeInUp" data-wow-delay="0.5s" data-wow-duration="1200m">
                      <a
                        href={SITE.whatsappHref}
                        className="theme-btn btn-style-one d-grid"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span><i className="fab fa-whatsapp"></i> chat on whatsapp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Start Services Details Content */}
            <div className="col-lg-8">
              <div className="services-details__content">
                <div className="service-details-image fix">
                  <img
                    className="w-100"
                    data-speed=".8"
                    src={workImage(service.visual, '985x687')}
                    alt={`${service.title} by ${SITE.name}`}
                  />
                </div>
                <h3 className="mt-4 mb-2">{service.headline}</h3>
                {service.overview.map((paragraph) => (
                  <p className="text mb-3" key={paragraph}>{paragraph}</p>
                ))}
                <ul className="ja-tags">
                  {service.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>

                <div className="content mt-40">
                  <h3 className="mb-3">What you get</h3>
                  <div className="row ja-deliverables">
                    {service.deliverables.map((item) => (
                      <div className="col-md-6" key={item.title}>
                        <div className="ja-deliverable">
                          <h5 className="title">
                            <i className="fa fa-check-circle"></i> {item.title}
                          </h5>
                          <p className="text">{item.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <blockquote className="blockquote-one mb-3">{SITE.promise}</blockquote>
                </div>

                <div className="faq-content mt-5">
                  <h3 className="mb-3">Questions we get asked</h3>
                  <ul className="accordion-box wow fadeInUp p-0 mt-40" data-wow-delay=".3s">
                    {service.faqs.map((faq, i) => (
                      <li className={`accordion block${i === 0 ? ' active-block' : ''}`} key={faq.question}>
                        <div className={`acc-btn${i === 0 ? ' active' : ''}`}>
                          {faq.question}
                          <div className="icon fa fa-plus"></div>
                        </div>
                        <div className={`acc-content${i === 0 ? ' current' : ''}`}>
                          <div className="content">
                            <div className="text">{faq.answer}</div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End Services Details */}
    </SiteShell>
  );
}
