import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import type { ServiceDetail } from '../data/servicesData';

interface ServiceCardProps {
  service: ServiceDetail;
  index: number;
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  const numberLabel = String(index + 1).padStart(2, '0');

  return (
    <article className="group h-full bg-surface border border-hairline rounded-lg shadow-xs overflow-hidden flex flex-col transition-all duration-200 hover:shadow-md hover:border-navy-700/35">
      <Link to={service.path} className="block overflow-hidden">
        <ResilientImage
          src={service.image}
          alt={service.imageAlt}
          aspectRatioClass="aspect-[4/3]"
          className="transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </Link>

      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2.5">
          <p className="text-xs font-medium text-amber-gold tabular-nums">
            {numberLabel}. Residential Reconstruction
          </p>
          <h3 className="text-xl font-semibold text-navy-900 leading-snug">
            <Link
              to={service.path}
              className="hover:text-navy-700 transition-colors focus-visible:outline-2 focus-visible:outline-navy-900"
            >
              {service.shortTitle}
            </Link>
          </h3>
          <p className="text-sm text-charcoal-700 leading-relaxed">
            {service.cardSummary}
          </p>
        </div>

        <div className="pt-2 border-t border-hairline/80">
          <Link
            to={service.path}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-amber-gold transition-colors duration-150"
          >
            <span>Learn More</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
