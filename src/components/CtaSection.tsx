import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface CtaSectionProps {
  headline?: string;
  description?: string;
  buttonLabel?: string;
}

export function CtaSection({
  headline = "Ready to Rebuild? Let's Talk About Your Project.",
  description = 'Whether your home has experienced fire, water, flood, or pipe-related damage, our team is here to discuss your repair and reconstruction needs.',
  buttonLabel = 'Request an Estimate',
}: CtaSectionProps) {
  return (
    <section className="bg-navy-900 text-white py-16 lg:py-20 border-t border-navy-800">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
            {headline}
          </h2>
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
            {description}
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-amber-gold text-white font-semibold text-sm shadow-sm hover:bg-amber-gold-hover transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-gold-soft"
            >
              <span>{buttonLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
