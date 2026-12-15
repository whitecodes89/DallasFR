import { Link } from 'react-router-dom';
import { ArrowRight, Check, Info } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/HeroSection';
import { FaqAccordion } from '../components/FaqAccordion';
import { CtaSection } from '../components/CtaSection';

const COORDINATION_STEPS = [
  {
    number: '01',
    title: 'Initial Property Review',
    description:
      'We inspect the damaged areas of your home after initial stabilization is complete and review your goals for rebuilding.',
  },
  {
    number: '02',
    title: 'Clear Scope Documentation',
    description:
      'We prepare an organized room-by-room residential repair and reconstruction scope detailing materials, framing, drywall, flooring, and finish trades.',
  },
  {
    number: '03',
    title: 'Adjuster Communication',
    description:
      'With your authorization, we communicate with your assigned insurance adjuster to review construction details and clarify supplemental findings uncovered during repairs.',
  },
  {
    number: '04',
    title: 'Scheduled Rebuilding',
    description:
      'Once the repair scope is approved and scheduled, our team executes the residential reconstruction and walks through the finished space with you.',
  },
];

const INSURANCE_FAQS = [
  {
    question: 'Are you an insurance company or a public adjuster?',
    answer:
      'No. Home Again is strictly a residential reconstruction and repair contractor. We do not represent policyholders as public adjusters, interpret insurance policy coverage, or provide legal advice.',
  },
  {
    question: 'How do you help homeowners and adjusters stay aligned?',
    answer:
      'We focus on clear construction documentation—measuring affected areas accurately, noting necessary framing or finish assemblies, and communicating scope updates promptly when concealed damage is found.',
  },
  {
    question: 'Can I contact you before my insurance adjuster completes their review?',
    answer:
      'Yes. Reaching out early allows us to inspect the property, understand your timeline, and discuss the residential repair scope once initial mitigation or plumbing repairs are complete.',
  },
];

export function InsurancePage() {
  return (
    <>
      <SeoHead
        title="Insurance & Reconstruction Coordination | Home Again Dallas–Fort Worth"
        description="Learn how Home Again collaborates with Dallas–Fort Worth homeowners and insurance adjusters during residential property repair and reconstruction."
        path="/insurance-reconstruction"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          {
            name: 'Insurance & Reconstruction',
            path: '/insurance-reconstruction',
          },
        ]}
        faqs={INSURANCE_FAQS}
      />

      <PageHero
        kicker="Project Coordination"
        title="Working Together with Homeowners and Insurance Adjusters."
        subtitle="Clear communication, organized repair documentation, and reliable residential construction coordination across Dallas–Fort Worth."
        breadcrumbs={[
          { name: 'Home', path: '/' },
          {
            name: 'Insurance & Reconstruction',
            path: '/insurance-reconstruction',
          },
        ]}
      />

      <section className="py-16 lg:py-24 bg-surface border-b border-hairline">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">
                Bridging Communication Between Homeowner &amp; Claim Scope
              </h2>
              <p className="text-base text-charcoal-700 leading-relaxed">
                Navigating property repairs after fire, water, flood, or burst
                pipe damage often means coordinating between your family’s daily
                needs and an insurance claim review. Misunderstandings about
                what is included in a reconstruction scope can slow down
                rebuilding.
              </p>
              <p className="text-base text-charcoal-700 leading-relaxed">
                Our team works respectfully alongside both the homeowner and the
                insurance adjuster so everyone shares an accurate picture of the
                structural and finish work needed to return the residence to
                proper condition.
              </p>

              <div className="p-5 bg-canvas border border-hairline rounded-md flex items-start gap-3">
                <Info
                  className="w-5 h-5 text-navy-900 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-sm text-charcoal-700 leading-relaxed">
                  <strong>Important Role Clarification:</strong> Home Again is a
                  residential reconstruction and repair contractor. We do not
                  act as an insurance carrier, public insurance adjuster, or
                  legal representative, and we do not provide 24/7 emergency
                  mitigation services.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 bg-canvas border border-hairline rounded-md p-6 sm:p-8 space-y-5">
              <h3 className="text-lg font-semibold text-navy-900">
                What We Provide During Claim-Related Rebuilds
              </h3>
              <ul className="space-y-3 text-sm text-charcoal-700">
                <li className="flex items-start gap-2.5">
                  <Check
                    className="w-4 h-4 text-amber-gold shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Detailed room-by-room residential repair scope assessments
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    className="w-4 h-4 text-amber-gold shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Photo and field documentation of structural or concealed
                    damage uncovered during construction
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    className="w-4 h-4 text-amber-gold shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Clear material and finish specifications for cabinetry,
                    flooring, drywall, and trim
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    className="w-4 h-4 text-amber-gold shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Consistent homeowner communication throughout the rebuild
                  </span>
                </li>
              </ul>
              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition-colors"
                >
                  <span>Discuss Your Reconstruction Scope</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-canvas border-b border-hairline">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-sm font-medium text-amber-gold">
              Coordination Sequence
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">
              How Claim-Related Reconstruction Moves Forward
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COORDINATION_STEPS.map((step) => (
              <div
                key={step.number}
                className="bg-surface border border-hairline rounded-md p-6 space-y-2.5"
              >
                <p className="text-2xl font-bold text-amber-gold tabular-nums">
                  {step.number}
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

      <section className="py-16 lg:py-24 bg-surface">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FaqAccordion faqs={INSURANCE_FAQS} />
        </div>
      </section>

      <CtaSection />
    </>
  );
}
