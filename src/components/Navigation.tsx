import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { SERVICES_DATA } from '../data/servicesData';

interface NavigationProps {
  mobileOpen: boolean;
  onToggleMobile: () => void;
  onCloseMobile: () => void;
}

export function Navigation({
  mobileOpen,
  onToggleMobile,
  onCloseMobile,
}: NavigationProps) {
  const location = useLocation();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setServicesOpen(false);
    setMobileServicesOpen(false);
    onCloseMobile();
  }, [location.pathname, onCloseMobile]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        onCloseMobile();
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [onCloseMobile]);

  const isActive = (path: string) => location.pathname === path;
  const isServiceRoute = location.pathname.startsWith('/services/');

  const linkClass = (active: boolean) =>
    `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-900 ${
      active
        ? 'text-navy-900 after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-amber-gold'
        : 'text-charcoal-700 hover:text-navy-900'
    }`;

  return (
    <>
      <nav
        aria-label="Primary Navigation"
        className="hidden lg:flex items-center gap-6"
      >
        <Link to="/" className={linkClass(isActive('/'))}>
          Home
        </Link>
        <Link to="/about" className={linkClass(isActive('/about'))}>
          About Us
        </Link>

        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            aria-expanded={servicesOpen}
            aria-haspopup="true"
            onClick={() => setServicesOpen((prev) => !prev)}
            className={`inline-flex items-center gap-1 py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-900 ${
              isServiceRoute
                ? 'text-navy-900 after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-amber-gold'
                : 'text-charcoal-700 hover:text-navy-900'
            }`}
          >
            <span>Services</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-150 ${
                servicesOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {servicesOpen && (
            <div
              role="menu"
              aria-label="Residential Reconstruction Services"
              className="absolute left-0 top-full mt-3 w-72 bg-surface border border-hairline rounded-lg shadow-lg py-2 z-50"
            >
              {SERVICES_DATA.map((service) => (
                <Link
                  key={service.slug}
                  to={service.path}
                  role="menuitem"
                  className={`block px-4 py-2.5 text-sm transition-colors duration-150 ${
                    location.pathname === service.path
                      ? 'bg-surface-muted text-navy-900 font-semibold'
                      : 'text-charcoal-700 hover:bg-canvas hover:text-navy-900'
                  }`}
                >
                  {service.shortTitle}
                </Link>
              ))}
            </div>
          )}
        </div>

        <Link
          to="/service-areas"
          className={linkClass(isActive('/service-areas'))}
        >
          Service Areas
        </Link>
        <Link
          to="/insurance-reconstruction"
          className={linkClass(isActive('/insurance-reconstruction'))}
        >
          Insurance &amp; Reconstruction
        </Link>
        <Link to="/contact" className={linkClass(isActive('/contact'))}>
          Contact
        </Link>
      </nav>

      {/* Mobile Menu Toggle Button */}
      <button
        type="button"
        onClick={onToggleMobile}
        aria-expanded={mobileOpen}
        aria-controls="mobile-navigation-drawer"
        aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-navy-900 hover:bg-surface-muted transition-colors focus-visible:outline-2 focus-visible:outline-navy-900"
      >
        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden fixed inset-x-0 top-[72px] bottom-0 bg-surface z-40 border-t border-hairline overflow-y-auto"
        >
          <nav
            aria-label="Mobile Navigation"
            className="px-6 py-6 flex flex-col gap-1"
          >
            <Link
              to="/"
              className={`py-3 px-2 text-base font-medium border-b border-hairline/70 ${
                isActive('/') ? 'text-navy-900 font-semibold' : 'text-charcoal-700'
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`py-3 px-2 text-base font-medium border-b border-hairline/70 ${
                isActive('/about')
                  ? 'text-navy-900 font-semibold'
                  : 'text-charcoal-700'
              }`}
            >
              About Us
            </Link>

            <div className="border-b border-hairline/70">
              <button
                type="button"
                aria-expanded={mobileServicesOpen}
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className="w-full py-3 px-2 flex items-center justify-between text-base font-medium text-charcoal-700"
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileServicesOpen && (
                <div className="pb-3 pl-4 flex flex-col gap-1">
                  {SERVICES_DATA.map((service) => (
                    <Link
                      key={service.slug}
                      to={service.path}
                      className={`py-2.5 px-2 text-sm rounded-sm ${
                        location.pathname === service.path
                          ? 'text-navy-900 font-semibold bg-surface-muted'
                          : 'text-charcoal-700'
                      }`}
                    >
                      {service.shortTitle}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/service-areas"
              className={`py-3 px-2 text-base font-medium border-b border-hairline/70 ${
                isActive('/service-areas')
                  ? 'text-navy-900 font-semibold'
                  : 'text-charcoal-700'
              }`}
            >
              Service Areas
            </Link>
            <Link
              to="/insurance-reconstruction"
              className={`py-3 px-2 text-base font-medium border-b border-hairline/70 ${
                isActive('/insurance-reconstruction')
                  ? 'text-navy-900 font-semibold'
                  : 'text-charcoal-700'
              }`}
            >
              Insurance &amp; Reconstruction
            </Link>
            <Link
              to="/contact"
              className={`py-3 px-2 text-base font-medium border-b border-hairline/70 ${
                isActive('/contact')
                  ? 'text-navy-900 font-semibold'
                  : 'text-charcoal-700'
              }`}
            >
              Contact
            </Link>

            <div className="pt-6">
              <Link
                to="/contact"
                className="block w-full text-center px-5 py-3.5 rounded-md bg-amber-gold text-white font-semibold text-sm shadow-xs hover:bg-amber-gold-hover transition-colors"
              >
                Request an Estimate
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
