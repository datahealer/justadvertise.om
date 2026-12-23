import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import PageBanner from '@/components/PageBanner';
import TeamCards from '@/components/sections/TeamCards';
import { ROUTES } from '@/lib/routes';

export const metadata: Metadata = {
  title: 'Team | Just Advertise',
  description:
    'Meet the team behind Just Advertise: strategists, designers, photographers, videographers, developers and content creators in Muscat, led by founder Arwa Al Barwani.',
};

export default function Page() {
  return (
    <SiteShell headerVariant="two" footerVariant="newsletter">
      <PageBanner title="Our Team" current="Team" />

      {/* Team Section Start */}
      <section className="team-section section-padding bg-cover" style={{ backgroundImage: "url('/images/background/team-bg-1-1.jpg')" }}>
        <div className="light-shape"><img src="/images/icons/team-light-1-1.png" alt="" /></div>
        <div className="team-shape tm-gsap-animate-circle"><img src="/images/icons/team-shape-1-1.png" alt="" /></div>
        <div className="container">
          <div className="sec-title text-center">
            <span className="sub-title tm-sub-tilte tm-sub-anim tx-subTitle"><img src="/images/icons/star.png" alt="" /> Our Team</span>
            <h2 className="title tx-title sec_title  tm-itm-title tm-itm-anim">The Minds Behind <br /> <span>the Scroll-Stoppers</span></h2>
            <div className="text ja-lead wow fadeInUp" data-wow-delay=".2s">
              Behind every post, reel, shoot and website is a team of strategists, designers, photographers,
              videographers, developers and content creators. We work as one, and we treat your brand as our own.
            </div>
          </div>
          <TeamCards />
          <div className="text-center mt-5 wow fadeInUp" data-wow-delay=".3s">
            <div className="text ja-lead mb-4">
              Want to meet the people who would work on your brand? It starts with a discovery call.
            </div>
            <a href={ROUTES.contact} className="btn-style-one">
              <span className="btn-arrow-left"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
              <span className="btn-title">Book a Discovery Call</span>
              <span className="btn-arrow-right"> <img src="/images/icons/right-arrow-1-2.png" alt="" /> </span>
            </a>
          </div>
        </div>
      </section>
      {/* Team Section End */}
    </SiteShell>
  );
}
