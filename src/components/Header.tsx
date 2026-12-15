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
    <header className="sticky top-0 z-50 h-16 lg:h-20 bg-surface/95 backdrop-blur-sm border-b border-hairline">
      <div className="max-w-[1240px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-navy-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-900"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="text-navy-900 shrink-0"
          >
            <path
              d="M3 10.5L12 3.5L21 10.5V20.5H15V14H9V20.5H3V10.5Z"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <path
              d="M12 3.5L16.5 7"
              stroke="#B07D1E"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <span>{SITE_CONFIG.company.provisionalName}</span>
        </Link>

        {/* Zone 2 & Mobile Toggle */}
        <Navigation
          mobileOpen={mobileOpen}
          onToggleMobile={handleToggleMobile}
          onCloseMobile={handleCloseMobile}
        />

        {/* Zone 3: Single Primary Action */}
        <div className="hidden lg:flex items-center shrink-0">
          <Link
            to="/contact"
            className="px-5 py-2.5 rounded-md bg-navy-900 text-white text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-navy-800 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
          >
            Request an Estimate
          </Link>
        </div>
      </div>
    </header>
  );
}
