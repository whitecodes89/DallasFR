import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/siteConfig';
import { Navigation } from './Navigation';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleToggleMobile = useCallback(() => {
    setMobileOpen((prev) => !prev);
  }, []);

  const handleCloseMobile = useCallback(() => {
    setMobileOpen(false);
  }, []);

  return (
    <header className="sticky top-0 z-50 h-[72px] lg:h-[88px] bg-surface border-b border-hairline shadow-2xs">
      <div className="max-w-[1240px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Official Horizontal Brand Logo */}
        <Link
          to="/"
          className="inline-flex items-center shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-900"
          aria-label={`${SITE_CONFIG.company.provisionalName} — Home`}
        >
          <img
            src={SITE_CONFIG.images.logoHorizontal}
            alt={`${SITE_CONFIG.company.provisionalName} — Dallas–Fort Worth Residential Reconstruction`}
            width={235}
            height={149}
            loading="eager"
            referrerPolicy="no-referrer"
            className="block h-[62px] sm:h-[66px] lg:h-[76px] w-auto object-contain shrink-0"
          />
        </Link>

        {/* Zone 2 & Mobile Toggle */}
        <Navigation
          mobileOpen={mobileOpen}
          onToggleMobile={handleToggleMobile}
          onCloseMobile={handleCloseMobile}
        />

        {/* Zone 3: Single Primary Gold CTA */}
        <div className="hidden lg:flex items-center shrink-0">
          <Link
            to="/contact"
            className="px-5 py-2.5 rounded-md bg-amber-gold text-white text-sm font-semibold whitespace-nowrap shrink-0 shadow-xs hover:bg-amber-gold-hover transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
          >
            Request an Estimate
          </Link>
        </div>
      </div>
    </header>
  );
}
