import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import PageBanner from '@/components/PageBanner';
import InsightCards from '@/components/sections/InsightCards';
import { SITE } from '@/lib/data/site';

export const metadata: Metadata = {
  title: `Insights | ${SITE.name}`,
  description: 'Plain-spoken ideas on branding, content and digital marketing for businesses in Oman.',
};

export default function Page() {
  return (
    <SiteShell headerVariant="two" footerVariant="newsletter">
      <PageBanner title="Insights" current="Insights" />

      {/* Blog Section */}
      <section className="blog-section pt-90 pb-120">
        <div className="auto-container">
          <InsightCards />
        </div>
      </section>
      {/* End Blog Section */}
    </SiteShell>
  );
}
