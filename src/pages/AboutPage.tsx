import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/HeroSection';
import { ResilientImage } from '../components/ResilientImage';
import { CtaSection } from '../components/CtaSection';

const ABOUT_PILLARS = [
  {
    title: 'Mission & Purpose',
    body: 'Our focus is straightforward: help Dallas–Fort Worth homeowners repair and rebuild residential properties after fire, water, flood, and burst pipe events with dependable construction management and quality finishes.',
  },
  {
    title: 'Quality Workmanship',
    body: 'We treat repair work with the same architectural care as a custom renovation—ensuring framing, subfloors, drywall textures, cabinetry, and trim come together cleanly.',
  },
  {
    title: 'Homeowner Relationships',
    body: 'Rebuilding after property damage can feel overwhelming. We keep schedules, material selections, and next steps transparent so homeowners never feel left in the dark.',
  },
  {
    title: 'Insurance Adjuster Collaboration',
    body: 'When repairs are part of an insurance claim, we coordinate openly with both homeowners and insurance adjusters to document the required reconstruction scope clearly.',
  },
];

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Us | Home Again Residential Reconstruction Dallas–Fort Worth"
        description="Learn about Home Again, a Dallas–Fort Worth residential property reconstruction and repair contractor helping homeowners rebuild after fire, water, flood, and pipe damage."
        path="/about"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ]}
      />

      <PageHero
        kicker="About Home Again"
        title="Helping Homeowners Move Forward After Property Damage."
        subtitle="A residential property repair and reconstruction contractor dedicated to rebuilding Dallas–Fort Worth homes with clarity, accountability, and skilled craftsmanship."
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ]}
      />

      {/* Editorial Overview */}
      <section className="py-16 lg:py-24 bg-surface border-b border-hairline">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-sm font-medium text-amber-gold">
                Residential Reconstruction Specialists
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">
                Built Around Rebuilding Homes—Not Emergency Dispatch
              </h2>
              <p className="text-base text-charcoal-700 leading-relaxed">
                Home Again serves homeowners across the Dallas–Fort Worth
                metropolitan area who need reliable residential repairs and
                reconstruction after property damage has occurred.
              </p>
              <p className="text-base text-charcoal-700 leading-relaxed">
                Understanding where our work begins is important: we do not
                provide 24/7 emergency response, emergency water extraction, or
                emergency mitigation services. Instead, we focus wholly on the
                construction, carpentry, interior finishing, and rebuilding work
                that turns a damaged house back into a comfortable home.
              </p>

              <div className="p-5 bg-canvas border border-hairline rounded-md space-y-2.5">
                <p className="text-sm font-semibold text-navy-900">
                  Core Residential Services
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-charcoal-700">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-amber-gold shrink-0" aria-hidden="true" />
                    <span>Fire damage reconstruction</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-amber-gold shrink-0" aria-hidden="true" />
                    <span>Water damage repairs</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-amber-gold shrink-0" aria-hidden="true" />
                    <span>Flood damage repairs</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-amber-gold shrink-0" aria-hidden="true" />
                    <span>Burst pipe damage repairs</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-md overflow-hidden border border-hairline">
                <ResilientImage
                  src={SITE_CONFIG.images.craftsmanship}
                  alt="Residential carpenter installing precision doorway trim during home reconstruction"
                  aspectRatioClass="aspect-[4/3]"
                />
              </div>
              <p className="mt-3 text-xs text-charcoal-500">
                Interior finish carpentry and architectural trim work during residential reconstruction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Four Pillars */}
      <section className="py-16 lg:py-24 bg-canvas">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-sm font-medium text-amber-gold">How We Work</p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">
              Principles That Guide Every Project
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ABOUT_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="bg-surface border border-hairline rounded-md p-6 sm:p-8 space-y-3"
              >
                <p className="text-xs font-medium text-amber-gold tabular-nums">
                  0{idx + 1}.
                </p>
                <h3 className="text-xl font-semibold text-navy-900">
                  {pillar.title}
                </h3>
                <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-hairline flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-charcoal-700">
              Need details on regional coverage across North Texas?
            </p>
            <Link
              to="/service-areas"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-amber-gold transition-colors"
            >
              <span>Explore Dallas–Fort Worth Service Areas</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
