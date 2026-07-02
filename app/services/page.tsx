import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import PageBanner from '@/components/PageBanner';
import ServiceCards from '@/components/sections/ServiceCards';

export const metadata: Metadata = { title: 'Just Advertise – Services' };

export default function Page() {
  return (
    <SiteShell headerVariant="two" footerVariant="newsletter">
      <PageBanner title="Services" current="Services" />

      {/* Services Section */}
      <section className="service-section pt-120 pb-120">
        <div className="auto-container">
          <ServiceCards />
        </div>
      </section>
      {/* End Services Section */}
    </SiteShell>
  );
}
