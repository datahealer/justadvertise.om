import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import PageBanner from '@/components/PageBanner';
import BrandSlider from '@/components/sections/BrandSlider';
import { SERVICES, serviceHref } from '@/lib/data/services';
import { SITE } from '@/lib/data/site';
import { WORK, WorkItem, workImage } from '@/lib/data/work';
import { ROUTES } from '@/lib/routes';

export const metadata: Metadata = {
  title: 'Work | Just Advertise',
  description:
    'Selected work by Just Advertise: social media pages, reels, photography, websites and brand identities for restaurants, salons and firms in Oman.',
};

/** The service page behind each kind of work, so a card's tags lead somewhere useful. */
const SERVICE_SLUG: Record<WorkItem['category'], string> = {
  'Social Media': 'social-media-marketing',
  Video: 'videography',
  Photography: 'photography',
  Web: 'web-design-development',
  Branding: 'branding',
};

function serviceLink(category: WorkItem['category']): string {
  const service = SERVICES.find((s) => s.slug === SERVICE_SLUG[category]);
  return service ? serviceHref(service) : ROUTES.services;
}

function WorkCard({ item, variant, delay }: { item: WorkItem; variant?: string; delay: string }) {
  const image = workImage(item.visual, '750x570');
  const tagHref = serviceLink(item.category);
  return (
    <div className="project-block-three wow fadeInUp" data-wow-delay={delay}>
      <div className={variant ? `inner-block ${variant}` : 'inner-block'}>
        <div className="image-block">
          <img className="hover-img " src={image} alt="" />
          <img className="hover-img " src={image} alt={`${item.title}, for ${item.client}`} />
          <div className="tag-items">
            {item.tags.map((tag) => (
              <a href={tagHref} key={tag}>{tag}</a>
            ))}
          </div>
        </div>
        <div className="content-block">
          <div className="text">{item.client}</div>
          <h4 className="title">
            <a href={item.href} target="_blank" rel="noopener noreferrer">{item.title}</a>
          </h4>
          <p className="ja-work-summary">{item.summary}</p>
          <div className="tag-items">
            <a href={item.href} className="tag-text" target="_blank" rel="noopener noreferrer">See it on Instagram</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  // The template staggers two columns: the heading leads the left one, the
  // round button closes the right one.
  const left = WORK.filter((_, i) => i % 2 === 0);
  const right = WORK.filter((_, i) => i % 2 === 1);

  return (
    <SiteShell headerVariant="two" footerVariant="newsletter">
      <PageBanner title="Our Work" current="Work" />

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
                <img src="/images/icons/star.png" alt="" />Selected Work</span>
                <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">Work That Gives People <span>a Reason to Stop</span></h2>
              </div>
              {left.map((item, i) => (
                <WorkCard key={item.slug} item={item} variant={i === 0 ? undefined : 'style-height-2'} delay=".5s" />
              ))}
            </div>
            <div className="col-lg-6 col-md-6">
              {right.map((item, i) => (
                <WorkCard key={item.slug} item={item} variant={i === 0 ? 'top-margin-none' : 'style-height-2'} delay={i === 0 ? '.3s' : '.5s'} />
              ))}
              <div className="project-block-three">
                <div className="project-button wt-hover-btn-wrapper text-center wow fadeInUp" data-wow-delay=".4s">
                  <a href={SITE.instagramHref} className="project-btn wt-hover-btn wt-hover-btn-item" target="_blank" rel="noopener noreferrer">
                    More on <br /> Instagram
                    <span className="d-block"><img src="/images/resource/arrow.png" alt="" /></span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Project Section End */}

      {/* The brands behind the work */}
      <BrandSlider />
    </SiteShell>
  );
}
