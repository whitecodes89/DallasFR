import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { SERVICES_DATA } from '../data/servicesData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-white border-t border-navy-800">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              to="/"
              aria-label={`${SITE_CONFIG.company.provisionalName} — Home`}
              className="inline-block bg-white rounded-md px-1.5 py-0.5 shadow-xs border border-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-gold-soft"
            >
              <img
                src={SITE_CONFIG.images.logoHorizontal}
                alt={`${SITE_CONFIG.company.provisionalName} — Dallas–Fort Worth Residential Reconstruction`}
                width={235}
                height={149}
                loading="eager"
                referrerPolicy="no-referrer"
                className="block h-16 sm:h-[72px] w-auto object-contain"
              />
            </Link>

            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Residential property reconstruction and repair contractor serving
              homeowners across Dallas–Fort Worth following fire, water, flood,
              and burst pipe damage.
            </p>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              We focus on scheduled residential rebuilding and repair after damage
              has occurred. We do not provide emergency response or mitigation
              services.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-sm font-semibold text-amber-gold-soft tracking-wide">
              Company
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/insurance-reconstruction"
                  className="hover:text-white transition-colors"
                >
                  Insurance &amp; Reconstruction
                </Link>
              </li>
              <li>
                <Link
                  to="/service-areas"
                  className="hover:text-white transition-colors"
                >
                  Service Areas
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-white transition-colors"
                >
                  Request an Estimate
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-sm font-semibold text-amber-gold-soft tracking-wide">
              Reconstruction Services
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {SERVICES_DATA.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={service.path}
                    className="hover:text-white transition-colors"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <p className="text-xs font-medium text-slate-400">
                Dallas–Fort Worth Communities
              </p>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Dallas · Fort Worth · Arlington · Plano · Frisco · Irving ·
                McKinney · Garland · Grand Prairie · Denton
              </p>
            </div>
          </div>

          {/* Contact Placeholders & Social */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-sm font-semibold text-amber-gold-soft tracking-wide">
              Contact Information
            </h2>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Phone
                  className="w-4 h-4 text-amber-gold-soft shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                {SITE_CONFIG.contact.phoneHref ? (
                  <a
                    href={`tel:${SITE_CONFIG.contact.phoneHref}`}
                    className="hover:text-white transition-colors"
                  >
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                ) : (
                  <span className="text-slate-300">
                    {SITE_CONFIG.contact.phoneDisplay}
                  </span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <Mail
                  className="w-4 h-4 text-amber-gold-soft shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                {SITE_CONFIG.contact.emailHref ? (
                  <a
                    href={`mailto:${SITE_CONFIG.contact.emailHref}`}
                    className="hover:text-white transition-colors"
                  >
                    {SITE_CONFIG.contact.emailDisplay}
                  </a>
                ) : (
                  <Link
                    to="/contact"
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {SITE_CONFIG.contact.emailDisplay}
                  </Link>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-amber-gold-soft shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="text-slate-300">
                  {SITE_CONFIG.contact.addressDisplay}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="w-4 h-4 text-amber-gold-soft shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="text-slate-300">
                  {SITE_CONFIG.contact.hoursDisplay}
                </span>
              </li>
            </ul>

            {(SITE_CONFIG.social.facebookUrl ||
              SITE_CONFIG.social.linkedinUrl) && (
              <div className="pt-2">
                <p className="text-xs font-medium text-slate-400 mb-1.5">
                  Connect
                </p>
                <div className="flex items-center gap-4 text-xs text-slate-300">
                  {SITE_CONFIG.social.facebookUrl && (
                    <a
                      href={SITE_CONFIG.social.facebookUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      Facebook
                    </a>
                  )}
                  {SITE_CONFIG.social.facebookUrl &&
                    SITE_CONFIG.social.linkedinUrl && (
                      <span aria-hidden="true">·</span>
                    )}
                  {SITE_CONFIG.social.linkedinUrl && (
                    <a
                      href={SITE_CONFIG.social.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      LinkedIn
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-navy-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {currentYear} {SITE_CONFIG.company.provisionalName} ·{' '}
            {SITE_CONFIG.company.region}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link
              to="/privacy-policy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              to="/terms-and-conditions"
              className="hover:text-white transition-colors"
            >
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
