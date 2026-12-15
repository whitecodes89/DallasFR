import { useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';

type GalleryFilter = 'all' | 'fire' | 'water' | 'flood' | 'rebuilding';

const FILTER_TABS: { id: GalleryFilter; label: string }[] = [
  { id: 'all', label: 'All Spaces' },
  { id: 'fire', label: 'Fire Reconstruction' },
  { id: 'water', label: 'Water Repair' },
  { id: 'flood', label: 'Flood Repair' },
  { id: 'rebuilding', label: 'Interior Rebuilding' },
];

export function GallerySection() {
  const [filter, setFilter] = useState<GalleryFilter>('all');

  const visibleItems =
    filter === 'all'
      ? SITE_CONFIG.galleryPlaceholders
      : SITE_CONFIG.galleryPlaceholders.filter(
          (item) => item.category === filter
        );

  return (
    <section className="py-16 lg:py-24 bg-surface border-t border-hairline">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl space-y-3">
            <p className="text-sm font-medium text-amber-gold">
              Reconstruction Showcase
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-navy-900">
              Residential Reconstruction Showcase
            </h2>
            <p className="text-base text-charcoal-700 leading-relaxed">
              Explore the residential interiors and living spaces we repair and
              rebuild across Dallas–Fort Worth—from fire-damaged kitchens and
              living areas to flood-affected ground floors and custom bath
              finishes.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            className="flex flex-wrap lg:flex-nowrap items-center gap-1 p-1 bg-surface-muted rounded-md border border-hairline self-start lg:self-auto lg:shrink-0"
            role="group"
            aria-label="Filter residential reconstruction showcase"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-sm whitespace-nowrap transition-colors duration-150 ${
                    active
                      ? 'bg-surface text-navy-900 shadow-xs'
                      : 'text-charcoal-700 hover:text-navy-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleItems.map((item) => (
            <figure
              key={item.id}
              className="bg-canvas border border-hairline rounded-lg shadow-xs overflow-hidden transition-shadow duration-200 hover:shadow-sm"
            >
              <ResilientImage
                src={item.imageUrl}
                alt={item.imageAlt || item.title}
                aspectRatioClass="aspect-[16/10]"
              />
              <figcaption className="p-6 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-charcoal-500">
                  <span>{item.categoryLabel}</span>
                  <span>Dallas–Fort Worth</span>
                </div>
                <h3 className="text-lg font-semibold text-navy-900">
                  {item.title}
                </h3>
                <p className="text-sm text-charcoal-700 leading-relaxed">
                  {item.scopeSummary}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
