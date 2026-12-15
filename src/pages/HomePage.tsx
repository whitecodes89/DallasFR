import { Link } from 'react-router-dom';
import {
  Hammer,
  MessageSquare,
  ShieldCheck,
  Home,
  FileSpreadsheet,
  MapPin,
  ArrowRight,
  Check,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { SERVICES_DATA } from '../data/servicesData';
import { SeoHead } from '../components/SeoHead';
import { HomeHero } from '../components/HeroSection';
import { ResilientImage } from '../components/ResilientImage';
import { ServiceCard } from '../components/ServiceCard';
import { ServiceAreaSection } from '../components/ServiceAreaSection';
import { GallerySection } from '../components/GallerySection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { CtaSection } from '../components/CtaSection';

const WHY_CHOOSE_ITEMS = [
  {
    icon: Home,
    title: 'Dedicated Residential Reconstruction Focus',
    description:
      'We focus strictly on rebuilding and repairing residential homes after damage occurs—not emergency dispatch or temporary mitigation.',
  },
  {
    icon: MessageSquare,
    title: 'Clear, Consistent Communication',
    description:
      'Homeowners receive straightforward updates on repair scope, material selections, and construction milestones from start to finish.',
  },
  {
    icon: Hammer,
    title: 'Quality Craftsmanship & Finish Detail',
    description:
      'From structural framing and subfloors to drywall texture matching, cabinetry, and trim, repairs are built to integrate seamlessly.',
  },
  {
    icon: ShieldCheck,
    title: 'Homeowner-Focused Planning',
    description:
      'Every project is organized around restoring safe, livable, well-finished residential spaces with minimal guesswork.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Insurance Adjuster Collaboration',
    description:
      'We share organized scope documentation and construction observations with homeowners and insurance adjusters throughout the rebuild.',
  },
  {
    icon: MapPin,
    title: 'Dallas–Fort Worth Regional Service',
    description:
      'Serving residential homeowners across Dallas–Fort Worth and surrounding North Texas communities, subject to location confirmation.',
  },
];

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Initial Consultation',
    description:
      'Understand the property damage, homeowner goals, and project requirements during a scheduled consultation.',
  },
  {
    number: '02',
    title: 'Project Assessment',
    description:
      'Review the affected areas and determine the necessary structural and interior repair and reconstruction scope.',
  },
  {
    number: '03',
    title: 'Repair and Reconstruction',
    description:
      'Carry out the agreed-upon residential repair and rebuilding work across framing, drywall, flooring, and finishes.',
  },
  {
    number: '04',
    title: 'Final Walkthrough',
    description:
      'Review the completed work room by room with the homeowner to confirm every detail meets expectations.',
  },
];

export function HomePage() {
  return (
    <>
      <SeoHead
        title="Home Again | Dallas–Fort Worth Residential Reconstruction & Repair"
        description="Helping Dallas–Fort Worth homeowners rebuild after fire, water, flood, and burst pipe damage. Residential repair and reconstruction contractor."
        path="/"
        breadcrumbs={[{ name: 'Home', path: '/' }]}
      />

      {/* Section 2: Hero */}
      <HomeHero
        headline="Helping Dallas–Fort Worth Homeowners Rebuild with Confidence."
        subtext="Professional home reconstruction and repair services following fire, water, flood, and plumbing-related property damage. We work with homeowners and insurance adjusters to help bring damaged properties back to life."
        primaryCtaLabel="Request an Estimate"
        primaryCtaPath="/contact"
        secondaryCtaLabel="Explore Our Services"
        secondaryCtaHref="#services"
        imageSrc={SITE_CONFIG.images.hero}
        imageAlt="Newly rebuilt Dallas-Fort Worth residential home exterior with limestone facade and covered timber porch"
      />

      {/* Section 3: Introduction */}
      <section className="py-16 lg:py-24 bg-surface border-b border-hairline">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-sm font-medium text-amber-gold">
                Post-Damage Residential Reconstruction
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-navy-900">
                More Than Repairs. A Fresh Start for Your Home.
              </h2>
              <p className="text-base text-charcoal-700 leading-relaxed">
                When fire, flooding, or a burst pipe disrupts your home, the
                path back to normal begins after initial stabilization is over.
                Home Again is a Dallas–Fort Worth residential reconstruction and
                repair contractor focused on rebuilding living spaces with
                lasting workmanship.
              </p>
              <p className="text-base text-charcoal-700 leading-relaxed">
                We partner closely with homeowners and insurance adjusters to
                clarify repair scopes, coordinate residential trades, and
                rebuild kitchens, living areas, bedrooms, and exteriors cleanly.
              </p>
              <div className="pt-2 border-t border-hairline flex flex-wrap gap-x-6 gap-y-2 text-sm text-navy-900 font-medium">
                <span className="inline-flex items-center gap-2">
                  <Check className="w-4 h-4 text-amber-gold" aria-hidden="true" />
                  <span>Scheduled Construction &amp; Rebuilding</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <Check className="w-4 h-4 text-amber-gold" aria-hidden="true" />
                  <span>Homeowner &amp; Adjuster Coordination</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-lg overflow-hidden border border-hairline shadow-sm">
                <ResilientImage
                  src={SITE_CONFIG.images.craftsmanship}
                  alt="Finish carpenter fitting architectural wood doorway trim during residential reconstruction"
                  aspectRatioClass="aspect-[4/3]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Services Overview */}
      <section id="services" className="py-16 lg:py-24 bg-canvas">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-sm font-medium text-amber-gold">
              Core Reconstruction Services
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-navy-900">
              Specialized Residential Repair &amp; Rebuilding
            </h2>
            <p className="text-base text-charcoal-700 leading-relaxed">
              We focus on post-damage residential construction across four core
              damage categories—never emergency dispatch or mitigation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES_DATA.map((service, index) => (
              <ServiceCard key={service.slug} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Why Choose Us */}
      <section className="py-16 lg:py-24 bg-surface border-t border-hairline">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-sm font-medium text-amber-gold">
              Our Commitment to Homeowners
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-navy-900">
              Your Home Deserves the Right Team.
            </h2>
            <p className="text-base text-charcoal-700 leading-relaxed">
              Rebuilding after property damage calls for steady project
              management, transparent expectations, and construction trades who
              treat your home with respect.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-canvas/70 border border-hairline rounded-lg p-6 space-y-3.5 transition-colors duration-150 hover:border-navy-700/30"
                >
                  <div className="w-10 h-10 rounded-md bg-surface border border-hairline shadow-2xs flex items-center justify-center text-navy-900">
                    <Icon className="w-5 h-5 text-amber-gold" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-navy-900">
                    {item.title}
                  </h3>
                  <p className="text-sm text-charcoal-700 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 6: Our Process */}
      <section className="py-16 lg:py-24 bg-canvas border-t border-hairline">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-sm font-medium text-amber-gold">
              Structured Project Workflow
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-navy-900">
              A Clear Path from Damage to Rebuilding.
            </h2>
            <p className="text-base text-charcoal-700 leading-relaxed">
              Once your property is ready for construction, we follow a
              predictable four-step residential repair workflow.
            </p>
          </div>

          <div className="relative">
            {/* Subtle horizontal step connector on desktop */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-12 right-12 h-px bg-hairline"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="relative bg-surface border border-hairline rounded-lg shadow-xs p-6 flex flex-col space-y-3.5"
                >
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-navy-900 text-amber-gold-soft text-sm font-bold tabular-nums shadow-2xs relative z-10">
                    {step.number}
                  </div>
                  <h3 className="text-lg font-semibold text-navy-900">
                    {step.title}
                  </h3>
                  <p className="text-sm text-charcoal-700 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Insurance Adjuster Collaboration */}
      <section className="py-16 lg:py-20 bg-navy-950 text-white">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-sm font-medium text-amber-gold-soft">
                Project Coordination
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
                Working Together with Homeowners and Insurance Adjusters.
              </h2>
              <p className="text-base text-slate-200 leading-relaxed">
                Property damage repairs often involve insurance claim review. We
                communicate directly with both homeowners and assigned insurance
                adjusters to share clear scope observations, construction
                estimates, and rebuilding progress updates so every party has an
                accurate view of the work required.
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">
                Clarification: Home Again operates strictly as a residential
                reconstruction and repair contractor. We are not an insurance
                company, public adjuster, or legal representative.
              </p>
            </div>

            <div className="lg:col-span-5 bg-navy-900 border border-navy-700/80 rounded-lg shadow-lg p-6 sm:p-8 space-y-5">
              <h3 className="text-lg font-semibold text-white">
                How Coordination Supports Your Rebuild
              </h3>
              <ul className="space-y-3 text-sm text-slate-200">
                <li className="flex items-start gap-2.5">
                  <Check
                    className="w-4 h-4 text-amber-gold-soft shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Detailed room-by-room construction scope documentation
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    className="w-4 h-4 text-amber-gold-soft shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Transparent updates when hidden damage is exposed during
                    demolition or framing
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    className="w-4 h-4 text-amber-gold-soft shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Consistent point of contact for homeowners throughout
                    construction
                  </span>
                </li>
              </ul>
              <div className="pt-2">
                <Link
                  to="/insurance-reconstruction"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-gold-soft hover:text-white transition-colors"
                >
                  <span>Read About Insurance &amp; Reconstruction</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Service Area */}
      <ServiceAreaSection compact />

      {/* Section 9: Project Gallery */}
      <GallerySection />

      {/* Section 10: Testimonials */}
      <TestimonialsSection />

      {/* Section 11: Final CTA */}
      <CtaSection />
    </>
  );
}
