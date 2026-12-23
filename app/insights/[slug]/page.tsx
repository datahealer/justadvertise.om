import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteShell from '@/components/SiteShell';
import PageBanner from '@/components/PageBanner';
import { ROUTES } from '@/lib/routes';
import { INSIGHTS, insightHref, insightImage, type InsightBlock } from '@/lib/data/insights';
import { SERVICES, serviceHref } from '@/lib/data/services';
import { SITE } from '@/lib/data/site';

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return INSIGHTS.map((insight) => ({ slug: insight.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const insight = INSIGHTS.find((item) => item.slug === slug);
  if (!insight) return {};
  return { title: `${insight.title} | ${SITE.name}`, description: insight.excerpt };
}

function Block({ block }: { block: InsightBlock }) {
  switch (block.type) {
    case 'h':
      return <h4 className="mt-4 mb-3">{block.text}</h4>;
    case 'quote':
      return <blockquote className="blockquote-one mb-3">{block.text}</blockquote>;
    case 'list':
      return (
        <ul className="ja-article-list mb-3">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    default:
      return <p className="blog-details__text-2 mb-3">{block.text}</p>;
  }
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = INSIGHTS.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const insight = INSIGHTS[index];
  const newer = INSIGHTS[index - 1];
  const older = INSIGHTS[index + 1];
  const others = INSIGHTS.filter((item) => item.slug !== insight.slug);

  return (
    <SiteShell headerVariant="two" footerVariant="newsletter">
      <PageBanner title="Insights" current={insight.category} />

      {/* Blog Details Start */}
      <section className="blog-details pt-120 pb-120">
        <div className="container">
          <div className="row">
            <div className="col-xl-8 col-lg-7">
              <div className="blog-details__left">
                <div className="blog-details__img">
                  <img src={insightImage(insight, '1024x683')} alt={insight.title} />
                  <div className="blog-details__date">
                    <span className="day">{insight.date.day}</span>
                    <span className="month">{insight.date.month}</span>
                  </div>
                </div>
                <div className="blog-details__content">
                  <ul className="list-unstyled blog-details__meta">
                    <li><a href={ROUTES.about}><i className="fas fa-user-circle"></i> {SITE.name}</a></li>
                    <li><a href={ROUTES.insights}><i className="fas fa-tag"></i> {insight.category}</a></li>
                  </ul>
                  <h3 className="blog-details__title">{insight.title}</h3>
                  {insight.body.map((block, i) => (
                    <Block block={block} key={i} />
                  ))}
                </div>
                <div className="blog-details__bottom">
                  <p className="blog-details__tags">
                    <span>Topic</span> <a href={ROUTES.insights}>{insight.category}</a>
                  </p>
                  <div className="blog-details__social-list">
                    <a href={SITE.instagramHref} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                      <i className="fab fa-instagram"></i>
                    </a>
                    <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                      <i className="fab fa-whatsapp"></i>
                    </a>
                  </div>
                </div>
                <div className="nav-links">
                  <div className="prev">
                    {newer ? (
                      <a href={insightHref(newer)} rel="prev">{newer.title}</a>
                    ) : (
                      <a href={ROUTES.insights} rel="prev">All insights</a>
                    )}
                  </div>
                  <div className="next">
                    {older ? (
                      <a href={insightHref(older)} rel="next">{older.title}</a>
                    ) : (
                      <a href={ROUTES.contact} rel="next">Talk to us about your brand</a>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-5">
              <div className="sidebar">
                <div className="sidebar__single sidebar__post">
                  <h3 className="sidebar__title">More Insights</h3>
                  <ul className="sidebar__post-list list-unstyled">
                    {others.map((item) => (
                      <li key={item.slug}>
                        <div className="sidebar__post-image">
                          <img src={insightImage(item, '370x334')} alt="" />
                        </div>
                        <div className="sidebar__post-content">
                          <h3>
                            <span className="sidebar__post-content-meta">
                              <i className="fas fa-tag"></i>{item.category}
                            </span>
                            <a href={insightHref(item)}>{item.title}</a>
                          </h3>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="sidebar__single sidebar__category">
                  <h3 className="sidebar__title">Services</h3>
                  <ul className="sidebar__category-list list-unstyled">
                    {SERVICES.map((service) => (
                      <li key={service.slug}>
                        <a href={serviceHref(service)}>
                          {service.title}
                          <span className="icon-right-arrow"></span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="sidebar__single sidebar__tags">
                  <h3 className="sidebar__title">Start a Conversation</h3>
                  <p className="mb-3">{SITE.promise}</p>
                  <div className="sidebar__tags-list">
                    <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                    <a href={SITE.emailHref}>Email</a>
                    <a href={SITE.instagramHref} target="_blank" rel="noopener noreferrer">Instagram</a>
                  </div>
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
