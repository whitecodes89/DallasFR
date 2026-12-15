import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { SERVICES_DATA } from '../data/servicesData';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/HeroSection';
import { ServiceAreaSection } from '../components/ServiceAreaSection';
import { CtaSection } from '../components/CtaSection';

export function ServiceAreasPage() {
  return (
    <>
      <SeoHead
        title="Dallas–Fort Worth Service Areas | Home Again Reconstruction"
        description="Explore residential property reconstruction and repair coverage across Dallas–Fort Worth, including proposed service areas in Dallas, Fort Worth, Plano, Frisco, Arlington, and surrounding communities."
        path="/service-areas"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Service Areas', path: '/service-areas' },
        ]}
      />

      <PageHero
        kicker="Regional Coverage"
        title="Residential Reconstruction Services Across Dallas–Fort Worth."
        subtitle="Serving homeowners throughout North Texas with scheduled residential repairs and rebuilding after fire, water, flood, and burst pipe damage."
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Service Areas', path: '/service-areas' },
        ]}
      />

      {/* Interactive DFW Map & Location Explorer */}
      <ServiceAreaSection />

      {/* Clean Location Grid for Configurable Coverage */}
      <section className="py-16 lg:py-24 bg-canvas border-t border-hairline">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-amber-gold">
              Configurable Communities
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">
              Proposed North Texas Communities Served
            </h2>
            <p className="text-base text-charcoal-700 leading-relaxed">
              The communities listed below reflect proposed Dallas–Fort Worth
              service coverage and can be updated in site configuration as
              specific municipal commitments are confirmed.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SITE_CONFIG.serviceAreas.map((area) => (
              <div
                key={area.id}
                className="bg-surface border border-hairline rounded-md p-6 space-y-2.5"
              >
                <div className="flex items-center justify-between text-xs text-charcoal-500">
                  <span>{area.county}</span>
                  <span>
                    {area.confirmed ? 'Confirmed' : 'Proposed Coverage'}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-navy-900">
                  {area.name}, TX
                </h3>
                <p className="text-sm text-charcoal-700 leading-relaxed">
                  {area.notes}
                </p>
              </div>
            ))}
          </div>

          {/* Local Service Links */}
          <div className="bg-surface border border-hairline rounded-md p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h3 className="text-xl font-bold text-navy-900">
                Available Residential Reconstruction Services
              </h3>
              <p className="text-sm text-charcoal-700 leading-relaxed">
                Whether your Dallas–Fort Worth property needs rebuilding after
                a fire or interior repairs after flooding or a burst pipe,
                review our core services before requesting an estimate.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {SERVICES_DATA.map((service) => (
                <Link
                  key={service.slug}
                  to={service.path}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-hairline bg-canvas text-sm font-medium text-navy-900 hover:border-navy-900 transition-colors"
                >
                  <span>{service.shortTitle}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
