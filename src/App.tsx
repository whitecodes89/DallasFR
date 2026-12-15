import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ServiceAreasPage } from './pages/ServiceAreasPage';
import { InsurancePage } from './pages/InsurancePage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage, TermsPage } from './pages/LegalPages';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function NotFoundPage() {
  return (
    <section className="py-24 px-4 text-center max-w-xl mx-auto space-y-5">
      <p className="text-sm font-medium text-amber-gold">Page Not Found</p>
      <h1 className="text-3xl font-bold text-navy-900">
        We couldn&apos;t find that page.
      </h1>
      <p className="text-base text-charcoal-700">
        Please return to the homepage or request a residential reconstruction
        estimate directly.
      </p>
      <div className="pt-2 flex justify-center gap-4">
        <Link
          to="/"
          className="px-5 py-2.5 rounded-md bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition-colors"
        >
          Back to Home
        </Link>
        <Link
          to="/contact"
          className="px-5 py-2.5 rounded-md border border-hairline bg-surface text-navy-900 text-sm font-semibold hover:bg-surface-muted transition-colors"
        >
          Contact Us
        </Link>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-canvas text-charcoal-900">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route
              path="/services/fire-damage-reconstruction"
              element={<ServiceDetailPage slug="fire-damage-reconstruction" />}
            />
            <Route
              path="/services/water-damage-repair"
              element={<ServiceDetailPage slug="water-damage-repair" />}
            />
            <Route
              path="/services/flood-damage-repair"
              element={<ServiceDetailPage slug="flood-damage-repair" />}
            />
            <Route
              path="/services/burst-pipe-damage-repair"
              element={<ServiceDetailPage slug="burst-pipe-damage-repair" />}
            />
            <Route path="/service-areas" element={<ServiceAreasPage />} />
            <Route
              path="/insurance-reconstruction"
              element={<InsurancePage />}
            />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-and-conditions" element={<TermsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
