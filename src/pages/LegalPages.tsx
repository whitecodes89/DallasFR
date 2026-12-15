import { SITE_CONFIG } from '../config/siteConfig';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/HeroSection';

export function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy | Home Again"
        description="Privacy Policy for Home Again residential reconstruction inquiry website."
        path="/privacy-policy"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy-policy' },
        ]}
      />

      <PageHero
        kicker="Legal Notice"
        title="Privacy Policy"
        subtitle="How inquiry information is handled when you request a residential reconstruction estimate."
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy-policy' },
        ]}
      />

      <section className="py-16 bg-surface">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-sm sm:text-base text-charcoal-700 leading-relaxed">
          <p>
            <strong>Scope:</strong> This Privacy Policy applies to residential
            project inquiries submitted to {SITE_CONFIG.company.provisionalName}{' '}
            across the {SITE_CONFIG.company.region} service area.
          </p>
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-navy-900">
              1. Information Collected Through Project Inquiries
            </h2>
            <p>
              When you submit a project inquiry form, we collect only the
              details you voluntarily provide—such as your name, email address,
              phone number, property city or ZIP code, damage type, and project
              description—for the sole purpose of evaluating and responding to
              your residential reconstruction or repair request.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-navy-900">
              2. How Information Is Used
            </h2>
            <p>
              Inquiry details are used solely to schedule consultations, prepare
              residential repair estimates, and communicate regarding your
              requested project. We do not sell personal contact details to
              third-party lead brokers.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-navy-900">
              3. Contact for Privacy Questions
            </h2>
            <p>
              Homeowners may request updates or deletion of submitted inquiry
              details{' '}
              {SITE_CONFIG.contact.emailHref ? (
                <>
                  via{' '}
                  <a
                    href={`mailto:${SITE_CONFIG.contact.emailHref}`}
                    className="underline text-navy-900 hover:text-amber-gold"
                  >
                    {SITE_CONFIG.contact.emailDisplay}
                  </a>
                  .
                </>
              ) : (
                <>through our Contact page.</>
              )}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function TermsPage() {
  return (
    <>
      <SeoHead
        title="Terms and Conditions | Home Again"
        description="Website Terms and Conditions for Home Again residential reconstruction services in Dallas–Fort Worth."
        path="/terms-and-conditions"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Terms and Conditions', path: '/terms-and-conditions' },
        ]}
      />

      <PageHero
        kicker="Legal Notice"
        title="Terms and Conditions"
        subtitle="General website terms for residential reconstruction estimates and informational content."
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Terms and Conditions', path: '/terms-and-conditions' },
        ]}
      />

      <section className="py-16 bg-surface">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-sm sm:text-base text-charcoal-700 leading-relaxed">
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-navy-900">
              1. Informational Website Purpose
            </h2>
            <p>
              Content on this website provides general information regarding
              residential property repair and reconstruction services in
              Dallas–Fort Worth. Submitting an online inquiry does not create a
              construction contract or binding project commitment. All repair
              scopes, schedules, and pricing are governed by written project
              agreements executed after an on-site assessment.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-navy-900">
              2. Non-Emergency Scope Notice
            </h2>
            <p>
              {SITE_CONFIG.company.provisionalName} provides scheduled
              residential repair and reconstruction services after property
              damage has occurred. This website does not offer 24/7 emergency
              dispatch, active fire response, emergency water extraction, or
              emergency mitigation services.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-navy-900">
              3. Insurance Coordination Disclaimer
            </h2>
            <p>
              While we coordinate with homeowners and insurance adjusters on
              construction repair scopes, we are not an insurance company,
              public adjuster, or legal representative. Policy coverage
              determinations remain strictly between the policyholder and their
              insurance carrier.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
