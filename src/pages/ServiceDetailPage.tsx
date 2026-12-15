import { Link } from 'react-router-dom';
import { ArrowRight, Check, Info } from 'lucide-react';
import { getServiceBySlug, SERVICES_DATA } from '../data/servicesData';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/HeroSection';
import { ResilientImage } from '../components/ResilientImage';
import { FaqAccordion } from '../components/FaqAccordion';
import { CtaSection } from '../components/CtaSection';

interface ServiceDetailPageProps {
  slug: string;
}

export function ServiceDetailPage({ slug }: ServiceDetailPageProps) {
  const service = getServiceBySlug(slug);

  if (!service) {
    return (
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center space-y-4">
        <h1 className="text-3xl font-bold text-navy-900">Service Not Found</h1>
        <p className="text-charcoal-700">
          Please select one of our residential reconstruction services below.
        </p>
        <Link
          to="/"
          className="inline-flex items-center px-5 py-2.5 rounded-md bg-navy-900 text-white text-sm font-semibold"
        >
          Return Home
        </Link>
      </div>
    );
  }

  const relatedServices = SERVICES_DATA.filter((item) =>
    service.relatedServiceSlugs.includes(item.slug)
  );

  return (
    <>
      <SeoHead
        title={service.seoTitle}
        description={service.seoDescription}
        path={service.path}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: service.shortTitle, path: service.path },
        ]}
        serviceSchema={{
          name: service.primaryKeyword,
          description: service.seoDescription,
          serviceType: service.shortTitle,
        }}
        faqs={service.faqs}
      />

      <PageHero
        kicker={service.primaryKeyword}
        title={service.title}
        subtitle={service.heroSubtitle}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/#services' },
          { name: service.shortTitle, path: service.path },
        ]}
      />

      {/* Main Overview + Non-Emergency Clarification */}
      <section className="py-16 lg:py-24 bg-surface border-b border-hairline">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">
                  Focused on Post-Damage Residential Rebuilding
                </h2>
                {service.overviewParagraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-base text-charcoal-700 leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="p-5 bg-canvas border border-hairline rounded-md flex items-start gap-3">
                <Info
                  className="w-5 h-5 text-navy-900 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-sm text-charcoal-700 leading-relaxed">
                  {service.nonEmergencyNotice}
                </p>
              </div>

              <div className="pt-2">
                <Link
                  to={`/contact?damage=${encodeURIComponent(service.shortTitle)}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-navy-900 text-white font-semibold text-sm hover:bg-navy-800 transition-colors"
                >
                  <span>Request a Reconstruction Estimate</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="rounded-md overflow-hidden border border-hairline">
                <ResilientImage
                  src={service.image}
                  alt={service.imageAlt}
                  aspectRatioClass="aspect-[4/3]"
                />
              </div>
              <p className="text-xs text-charcoal-500">
                Illustrative architectural interior showing finished residential
                reconstruction quality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Types of Residential Repairs */}
      <section className="py-16 lg:py-24 bg-canvas border-b border-hairline">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-sm font-medium text-amber-gold">
              Repair &amp; Rebuilding Scope
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">
              Types of Residential Repairs Included
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.repairCapabilities.map((cap, idx) => (
              <div
                key={cap.title}
                className="bg-surface border border-hairline rounded-md p-6 sm:p-7 space-y-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <Check
                    className="w-4 h-4 text-amber-gold shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium text-charcoal-500 tabular-nums">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-navy-900">
                  {cap.title}
                </h3>
                <p className="text-sm text-charcoal-700 leading-relaxed">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reconstruction Process */}
      <section className="py-16 lg:py-24 bg-surface border-b border-hairline">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-sm font-medium text-amber-gold">
              Step-by-Step Workflow
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">
              Our Reconstruction Process
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.processSteps.map((step) => (
              <div
                key={step.stepNumber}
                className="bg-canvas border border-hairline rounded-md p-6 space-y-2.5"
              >
                <p className="text-2xl font-bold text-amber-gold tabular-nums">
                  {step.stepNumber}
                </p>
                <h3 className="text-base font-semibold text-navy-900">
                  {step.title}
                </h3>
                <p className="text-sm text-charcoal-700 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insurance Coordination + FAQs */}
      <section className="py-16 lg:py-24 bg-canvas border-b border-hairline">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 bg-navy-950 text-white rounded-md p-7 sm:p-8 space-y-4">
              <p className="text-sm font-medium text-amber-gold-soft">
                Insurance Coordination
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Homeowner &amp; Adjuster Collaboration
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                {service.insuranceCoordination}
              </p>
              <div className="pt-2">
                <Link
                  to="/insurance-reconstruction"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-gold-soft hover:text-white transition-colors"
                >
                  <span>How We Work with Adjusters</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <FaqAccordion faqs={service.faqs} />
            </div>
          </div>
        </div>
      </section>

      {/* Internal Linking to Related Services */}
      <section className="py-14 bg-surface">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <h2 className="text-xl font-bold text-navy-900">
              Related Dallas–Fort Worth Reconstruction Services
            </h2>
            <Link
              to="/service-areas"
              className="text-sm font-semibold text-navy-900 hover:text-amber-gold transition-colors"
            >
              View Service Areas →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                to={rel.path}
                className="group p-5 bg-canvas border border-hairline rounded-md hover:border-navy-700/50 transition-colors space-y-2"
              >
                <h3 className="text-base font-semibold text-navy-900 group-hover:text-amber-gold transition-colors">
                  {rel.shortTitle}
                </h3>
                <p className="text-sm text-charcoal-700 leading-relaxed">
                  {rel.cardSummary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
