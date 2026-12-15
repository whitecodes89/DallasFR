import { ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export function TestimonialsSection() {
  return (
    <section className="py-16 lg:py-24 bg-canvas border-t border-hairline">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-12">
          <p className="text-sm font-medium text-amber-gold">
            Homeowner Experience
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-navy-900">
            Built Around Clear Communication and Lasting Craftsmanship
          </h2>
          <p className="text-base text-charcoal-700 leading-relaxed">
            Every residential reconstruction project is guided by transparent
            scheduling, consistent updates, and close attention to architectural
            finish details.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SITE_CONFIG.testimonialPlaceholders.map((item, idx) => (
            <article
              key={item.id}
              className="bg-surface border border-hairline rounded-lg shadow-xs p-6 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-charcoal-500">
                  <span>{item.projectType}</span>
                  <span className="tabular-nums">0{idx + 1}</span>
                </div>

                <ShieldCheck
                  className="w-6 h-6 text-amber-gold/85"
                  strokeWidth={1.65}
                  aria-hidden="true"
                />

                <div className="space-y-2">
                  <h3 className="text-base font-semibold text-navy-900">
                    {item.title}
                  </h3>
                  <p className="text-sm text-charcoal-700 leading-relaxed">
                    {item.statement}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-hairline text-xs space-y-1">
                <p className="font-semibold text-navy-900">
                  {item.focusLabel}
                </p>
                <p className="text-charcoal-500">{item.regionLabel}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
