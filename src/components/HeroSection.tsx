import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import type { BreadcrumbItem } from '../utils/seo';

interface HomeHeroProps {
  headline: string;
  subtext: string;
  primaryCtaLabel: string;
  primaryCtaPath: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  imageSrc: string;
  imageAlt: string;
}

export function HomeHero({
  headline,
  subtext,
  primaryCtaLabel,
  primaryCtaPath,
  secondaryCtaLabel,
  secondaryCtaHref,
  imageSrc,
  imageAlt,
}: HomeHeroProps) {
  return (
    <section className="relative bg-navy-950 text-white overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-sm font-medium text-amber-gold-soft tracking-wide">
              Dallas–Fort Worth Residential Reconstruction
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.95rem] font-bold tracking-tight leading-[1.12] text-white">
              {headline.includes('Dallas–Fort Worth') ? (
                <>
                  {headline.split('Dallas–Fort Worth')[0]}
                  <span className="whitespace-nowrap">Dallas–Fort Worth</span>
                  {headline.split('Dallas–Fort Worth')[1]}
                </>
              ) : (
                headline
              )}
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              {subtext}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to={primaryCtaPath}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-amber-gold text-white font-semibold text-sm shadow-sm hover:bg-amber-gold-hover transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-gold-soft"
              >
                <span>{primaryCtaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={secondaryCtaHref}
                className="inline-flex items-center px-6 py-3.5 rounded-md border border-white/25 text-white font-medium text-sm hover:bg-white/10 hover:border-white/40 transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {secondaryCtaLabel}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-lg overflow-hidden border border-white/15 shadow-2xl">
              <ResilientImage
                src={imageSrc}
                alt={imageAlt}
                aspectRatioClass="aspect-[16/10]"
                loading="eager"
              />
            </div>
            <p className="mt-3 text-xs text-slate-400">
              Architectural example of residential property reconstruction and exterior finishes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

interface PageHeroProps {
  kicker: string;
  title: string;
  subtitle: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageHero({ kicker, title, subtitle, breadcrumbs }: PageHeroProps) {
  return (
    <section className="bg-navy-950 text-white border-b border-navy-800">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
            {breadcrumbs.map((crumb, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return (
                <li key={crumb.path} className="inline-flex items-center gap-2">
                  {index > 0 && <span aria-hidden="true">/</span>}
                  {isLast ? (
                    <span className="text-amber-gold-soft font-medium">
                      {crumb.name}
                    </span>
                  ) : (
                    <Link
                      to={crumb.path}
                      className="hover:text-white transition-colors"
                    >
                      {crumb.name}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <p className="text-sm font-medium text-amber-gold-soft mb-3">{kicker}</p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15] max-w-3xl text-white">
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
