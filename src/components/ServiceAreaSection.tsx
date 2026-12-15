import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface ServiceAreaSectionProps {
  compact?: boolean;
}

export function ServiceAreaSection({ compact = false }: ServiceAreaSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(
    SITE_CONFIG.serviceAreas[0].id
  );

  const selectedArea =
    SITE_CONFIG.serviceAreas.find((area) => area.id === selectedId) ||
    SITE_CONFIG.serviceAreas[0];

  return (
    <section className="py-16 lg:py-24 bg-surface border-t border-hairline">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Narrative + Configurable Communities */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <p className="text-sm font-medium text-amber-gold">
                Dallas–Fort Worth Regional Coverage
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-navy-900">
                Proudly Serving Dallas–Fort Worth and Surrounding Communities.
              </h2>
              <p className="text-base text-charcoal-700 leading-relaxed">
                Our residential reconstruction and repair team serves homeowners
                across the Dallas–Fort Worth metropolitan area. Select a
                proposed community below to inspect regional coverage notes
                (individual city commitments are configurable pending final
                confirmation).
              </p>
            </div>

            {/* Interactive Community Selector Grid */}
            <div
              className="grid grid-cols-2 sm:grid-cols-3 gap-2.5"
              role="listbox"
              aria-label="Proposed Dallas-Fort Worth service area communities"
            >
              {SITE_CONFIG.serviceAreas.map((area) => {
                const isSelected = area.id === selectedArea.id;
                return (
                  <button
                    key={area.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(area.id)}
                    className={`px-3.5 py-2.5 rounded-md text-left text-sm font-medium border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-navy-900 ${
                      isSelected
                        ? 'bg-navy-900 text-white border-navy-900'
                        : 'bg-canvas text-charcoal-900 border-hairline hover:border-navy-700/50'
                    }`}
                  >
                    <span className="block truncate">{area.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Selected Community Detail Box */}
            <div className="p-5 bg-canvas border border-hairline rounded-lg shadow-xs space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs text-charcoal-500">
                <span>
                  {selectedArea.county} · {selectedArea.regionLabel}
                </span>
                <span>
                  {selectedArea.confirmed
                    ? 'Confirmed Service Area'
                    : 'Proposed / Configurable Location'}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-navy-900">
                {selectedArea.name}, Texas
              </h3>
              <p className="text-sm text-charcoal-700 leading-relaxed">
                {selectedArea.notes}
              </p>
            </div>

            {compact && (
              <div>
                <Link
                  to="/service-areas"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-amber-gold transition-colors"
                >
                  <span>View Full Dallas–Fort Worth Service Area Guide</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>

          {/* Right Column: Clean Architectural DFW Metroplex Map Illustration */}
          <div className="lg:col-span-6">
            <div className="bg-navy-950 text-white rounded-lg border border-navy-800 p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 pb-4 mb-4 border-b border-navy-800 text-xs text-slate-300">
                <span className="font-medium text-white">
                  DFW Metroplex Coverage Map (Illustrative)
                </span>
                <span>North Texas Region</span>
              </div>

              <div className="relative aspect-[4/3] w-full bg-navy-900/60 rounded-md border border-navy-800 overflow-hidden">
                <svg
                  viewBox="0 0 100 78"
                  className="w-full h-full"
                  role="img"
                  aria-label="Illustrative map of proposed Dallas-Fort Worth service area communities"
                >
                  {/* Subtle Grid Lines */}
                  <defs>
                    <pattern
                      id="dfw-grid"
                      width="10"
                      height="10"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 10 0 L 0 0 0 10"
                        fill="none"
                        stroke="rgba(255,255,255,0.06)"
                        strokeWidth="0.3"
                      />
                    </pattern>
                  </defs>
                  <rect width="100" height="78" fill="url(#dfw-grid)" />

                  {/* Regional Highway Corridors (Abstracted I-35E, I-35W, I-30, I-20, SH-121) */}
                  <path
                    d="M 41 14 L 52 49 L 64 52 L 77 44"
                    fill="none"
                    stroke="rgba(229,193,123,0.28)"
                    strokeWidth="0.6"
                    strokeDasharray="1.5 1.5"
                  />
                  <path
                    d="M 24 56 L 41 60 L 49 63 L 64 52"
                    fill="none"
                    stroke="rgba(255,255,255,0.18)"
                    strokeWidth="0.6"
                  />
                  <path
                    d="M 64 52 L 68 31 L 60 18 L 75 16"
                    fill="none"
                    stroke="rgba(255,255,255,0.18)"
                    strokeWidth="0.6"
                  />
                  <path
                    d="M 24 56 L 41 14"
                    fill="none"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="0.5"
                  />

                  {/* City Nodes */}
                  {SITE_CONFIG.serviceAreas.map((area) => {
                    const active = area.id === selectedArea.id;
                    return (
                      <g
                        key={area.id}
                        className="cursor-pointer"
                        onClick={() => setSelectedId(area.id)}
                      >
                        {active && (
                          <circle
                            cx={area.mapCoords.x}
                            cy={area.mapCoords.y}
                            r="4.2"
                            fill="rgba(229,193,123,0.22)"
                          />
                        )}
                        <circle
                          cx={area.mapCoords.x}
                          cy={area.mapCoords.y}
                          r={active ? 2.1 : 1.5}
                          fill={active ? '#E5C17B' : '#FFFFFF'}
                          stroke="#0B1829"
                          strokeWidth="0.6"
                        />
                        <text
                          x={area.mapCoords.x}
                          y={area.mapCoords.y - 3}
                          textAnchor="middle"
                          fontSize="3.1"
                          fontWeight={active ? '700' : '500'}
                          fill={active ? '#E5C17B' : '#CBD5E1'}
                        >
                          {area.name}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="mt-4 flex items-start gap-2.5 text-xs text-slate-300">
                <MapPin
                  className="w-4 h-4 text-amber-gold-soft shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="leading-relaxed">
                  Click any city pin or button to inspect proposed coverage.
                  Homeowners outside listed municipalities may still inquire to
                  confirm availability for residential reconstruction projects.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
