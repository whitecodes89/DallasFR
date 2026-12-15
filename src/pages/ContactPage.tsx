import { useSearchParams } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Info } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/HeroSection';
import { ContactForm } from '../components/ContactForm';
import { DAMAGE_TYPE_OPTIONS } from '../utils/validation';

function mapQueryToDamageOption(param: string | null): string {
  if (!param) return '';
  const lower = param.toLowerCase();
  if (lower.includes('fire')) return DAMAGE_TYPE_OPTIONS[0];
  if (lower.includes('burst') || lower.includes('pipe'))
    return DAMAGE_TYPE_OPTIONS[3];
  if (lower.includes('flood')) return DAMAGE_TYPE_OPTIONS[2];
  if (lower.includes('water')) return DAMAGE_TYPE_OPTIONS[1];
  return '';
}

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialDamageType = mapQueryToDamageOption(searchParams.get('damage'));

  return (
    <>
      <SeoHead
        title="Contact & Request an Estimate | Home Again Dallas–Fort Worth"
        description="Request a residential reconstruction or repair estimate in Dallas–Fort Worth for fire, water, flood, or burst pipe property damage."
        path="/contact"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]}
      />

      <PageHero
        kicker="Project Inquiries"
        title="Request a Residential Reconstruction Estimate."
        subtitle="Tell us about your Dallas–Fort Worth property and the repair or rebuilding work needed. Our team responds during standard business hours."
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]}
      />

      <section className="py-16 lg:py-24 bg-canvas">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Configurable Contact Placeholders */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="bg-surface border border-hairline rounded-md p-6 sm:p-8 space-y-6">
                <div className="space-y-2">
                  <h2 className="text-xl font-bold text-navy-900">
                    Direct Contact Details
                  </h2>
                  <p className="text-sm text-charcoal-700 leading-relaxed">
                    Connect with our Dallas–Fort Worth residential reconstruction
                    team using the estimate request form or scheduling details
                    below.
                  </p>
                </div>

                <ul className="space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <Phone
                      className="w-5 h-5 text-amber-gold shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-navy-900">Phone</p>
                      {SITE_CONFIG.contact.phoneHref ? (
                        <a
                          href={`tel:${SITE_CONFIG.contact.phoneHref}`}
                          className="text-charcoal-700 hover:text-navy-900 underline"
                        >
                          {SITE_CONFIG.contact.phoneDisplay}
                        </a>
                      ) : (
                        <p className="text-charcoal-700">
                          {SITE_CONFIG.contact.phoneDisplay}
                        </p>
                      )}
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Mail
                      className="w-5 h-5 text-amber-gold shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-navy-900">Email</p>
                      {SITE_CONFIG.contact.emailHref ? (
                        <a
                          href={`mailto:${SITE_CONFIG.contact.emailHref}`}
                          className="text-charcoal-700 hover:text-navy-900 underline"
                        >
                          {SITE_CONFIG.contact.emailDisplay}
                        </a>
                      ) : (
                        <p className="text-charcoal-700">
                          {SITE_CONFIG.contact.emailDisplay}
                        </p>
                      )}
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <MapPin
                      className="w-5 h-5 text-amber-gold shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-navy-900">
                        Service Region &amp; Address
                      </p>
                      <p className="text-charcoal-700">
                        {SITE_CONFIG.contact.addressDisplay}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Clock
                      className="w-5 h-5 text-amber-gold shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-navy-900">
                        Business Hours
                      </p>
                      <p className="text-charcoal-700">
                        {SITE_CONFIG.contact.hoursDisplay}
                      </p>
                    </div>
                  </li>
                </ul>

                {/* Service Area Map or Regional Coverage Summary */}
                <div className="pt-4 border-t border-hairline">
                  <p className="text-xs font-semibold text-navy-900 mb-2">
                    Dallas–Fort Worth Service Coverage
                  </p>
                  {SITE_CONFIG.contact.googleMapsEmbedUrl ? (
                    <iframe
                      title="Office Location Map"
                      src={SITE_CONFIG.contact.googleMapsEmbedUrl}
                      className="w-full h-44 rounded-md border border-hairline"
                      loading="lazy"
                    />
                  ) : (
                    <div className="rounded-md bg-canvas border border-hairline p-4 flex items-start gap-3">
                      <MapPin
                        className="w-4 h-4 text-amber-gold shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <p className="text-xs text-charcoal-700 leading-relaxed">
                        Residential reconstruction and interior repair
                        consultations across Dallas, Tarrant, Collin, and Denton
                        counties.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-5 bg-surface border border-hairline rounded-md flex items-start gap-3">
                <Info
                  className="w-5 h-5 text-navy-900 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-xs text-charcoal-700 leading-relaxed">
                  <strong>Non-Emergency Contractor Notice:</strong> We handle
                  scheduled residential reconstruction and repairs after damage
                  has occurred. We do not offer 24/7 emergency dispatch, active
                  fire response, or emergency water extraction.
                </p>
              </div>
            </aside>

            {/* Right Column: Validated Lead Form */}
            <div className="lg:col-span-7">
              <ContactForm initialDamageType={initialDamageType} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
