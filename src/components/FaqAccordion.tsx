import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { ServiceFaq } from '../data/servicesData';

interface FaqAccordionProps {
  faqs: ServiceFaq[];
  title?: string;
}

export function FaqAccordion({
  faqs,
  title = 'Frequently Asked Questions',
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">
        {title}
      </h2>

      <div className="divide-y divide-hairline border-y border-hairline">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          const panelId = `faq-panel-${index}`;
          const buttonId = `faq-button-${index}`;

          return (
            <div key={faq.question} className="py-1">
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full py-4 flex items-center justify-between gap-4 text-left text-base font-semibold text-navy-900 hover:text-navy-700 transition-colors focus-visible:outline-2 focus-visible:outline-navy-900"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-charcoal-500 shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-amber-gold' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </h3>
              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="pb-5 pr-8 text-sm sm:text-base text-charcoal-700 leading-relaxed"
                >
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
