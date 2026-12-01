import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Search, Globe2, MapPin, ArrowUpRight } from 'lucide-react';
import {
  DESTINATION_MARKETS,
  SPECIALIZATION_SECTORS,
  SpecializationSector,
} from '../data/alskyData';
import { EditorialBlock, SPRING_CONTROL } from '../components/MotionPrimitives';

interface SpecializationsPageProps {
  onOpenCallback: (context?: {
    mode?: 'employer' | 'candidate';
    roleTitle?: string;
    sector?: string;
    country?: string;
  }) => void;
}

type GroupFilter = 'all' | SpecializationSector['group'];

const SECTOR_PHOTOS: Record<SpecializationSector['group'], { src: string; alt: string; title: string }> = {
  engineering: {
    src: './images/sector-engineering.jpg',
    alt: 'Industrial engineering and MEP technicians inspecting process equipment',
    title: 'Energy, MEP & Technical',
  },
  industrial: {
    src: './images/sector-logistics.jpg',
    alt: 'International port logistics and industrial infrastructure',
    title: 'Construction, Manufacturing & Logistics',
  },
  'hospitality-health': {
    src: './images/sector-hospitality.jpg',
    alt: 'Culinary and hospitality operations in a resort kitchen',
    title: 'Hospitality, Catering & Healthcare',
  },
};

export const SpecializationsPage: React.FC<SpecializationsPageProps> = ({ onOpenCallback }) => {
  const [groupFilter, setGroupFilter] = useState<GroupFilter>('all');
  const [query, setQuery] = useState('');

  const filteredSectors = useMemo(() => {
    return SPECIALIZATION_SECTORS.filter((s) => {
      const matchesGroup = groupFilter === 'all' || s.group === groupFilter;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.keyRoles.some((r) => r.toLowerCase().includes(q));
      return matchesGroup && matchesQuery;
    });
  }, [groupFilter, query]);

  const gccMarkets = DESTINATION_MARKETS.filter((m) => m.region === 'GCC');
  const intlMarkets = DESTINATION_MARKETS.filter((m) => m.region !== 'GCC');

  return (
    <div>
      {/* 1. Editorial Header & Visual Triad */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-12 space-y-10">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-medium text-[#1254B5]">Industry specializations &amp; markets</p>
            <h1 className="font-editorial text-3xl sm:text-5xl font-medium text-[#181C22] leading-[1.1] text-balance">
              Twelve core industries supplying nine international recruitment corridors
            </h1>
            <p className="text-base text-[#525C6A] leading-relaxed max-w-[60ch]">
              From technical Oil &amp; Gas and MEP engineering teams to hospitality, FMCG,
              healthcare, and port logistics, AL SKY Overseas maintains vetted talent pools ready for
              global placement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {(['engineering', 'industrial', 'hospitality-health'] as const).map((grp) => {
              const photo = SECTOR_PHOTOS[grp];
              const isSelected = groupFilter === grp;
              return (
                <button
                  key={grp}
                  type="button"
                  onClick={() => setGroupFilter(grp)}
                  aria-pressed={isSelected}
                  className={`media-frame btn-shift text-left rounded-2xl overflow-hidden border transition-colors cursor-pointer bg-[#F4F6F9] ${
                    isSelected ? 'border-[#1254B5]' : 'border-slate-200/90 hover:border-slate-300'
                  }`}
                >
                  <div className="overflow-hidden bg-slate-100">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full h-44 object-cover"
                    />
                  </div>
                  <div className="p-4 flex items-center justify-between gap-3 border-t border-slate-200/80 bg-[#F4F6F9]">
                    <div>
                      <div className="text-sm font-semibold text-[#181C22]">{photo.title}</div>
                      <div className="text-xs text-[#525C6A] mt-0.5">Filter 4 specializations</div>
                    </div>
                    <ArrowUpRight className="btn-icon w-4 h-4 text-[#1254B5] shrink-0" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. 12 Sectors Directory */}
      <section className="bg-[#F4F6F9] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <h2 className="font-editorial text-3xl font-medium text-[#181C22]">
                Areas of specialization
              </h2>
              <p className="text-sm text-[#525C6A] mt-1">
                Filter by industry group or search specific trade disciplines.
              </p>
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sector or trade..."
                aria-label="Search industry specializations"
                className="w-full min-h-[42px] pl-10 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#1254B5]"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-10">
            {[
              { id: 'all' as GroupFilter, label: 'All sectors (12)' },
              { id: 'engineering' as GroupFilter, label: 'Energy, MEP & Technical (4)' },
              { id: 'industrial' as GroupFilter, label: 'Construction, Manufacturing & Logistics (4)' },
              { id: 'hospitality-health' as GroupFilter, label: 'Hospitality, Catering & Healthcare (4)' },
            ].map((tab) => {
              const active = groupFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setGroupFilter(tab.id)}
                  className={`relative px-4 py-2 rounded-[10px] text-xs font-semibold transition-colors cursor-pointer ${
                    active ? 'text-white' : 'bg-white text-[#525C6A] hover:text-[#181C22]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="sector-tab"
                      transition={SPRING_CONTROL}
                      className="absolute inset-0 rounded-[10px] bg-[#1254B5]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {filteredSectors.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
              <p className="text-sm font-semibold text-[#181C22]">No sectors match “{query}”.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setGroupFilter('all');
                }}
                className="mt-2 text-xs font-semibold text-[#1254B5] hover:underline cursor-pointer"
              >
                Show all 12 sectors
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSectors.map((sector) => (
                <article
                  key={sector.id}
                  className="bg-white border border-slate-200/80 rounded-2xl p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="text-xs font-medium text-[#1254B5]">{sector.groupLabel}</div>
                    <h3 className="font-editorial text-2xl font-medium text-[#181C22]">
                      {sector.name}
                    </h3>
                    <p className="text-sm text-[#525C6A] leading-relaxed">{sector.summary}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {sector.keyRoles.map((role) => (
                        <span
                          key={role}
                          className="px-2.5 py-1 rounded-md bg-[#F4F6F9] text-xs font-medium text-[#181C22]"
                        >
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onOpenCallback({ mode: 'employer', sector: sector.name })}
                      className="btn-shift inline-flex items-center gap-1.5 text-xs font-semibold text-[#1254B5] hover:underline cursor-pointer"
                    >
                      <span>Request talent for {sector.name}</span>
                      <ArrowUpRight className="btn-icon w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. Active Recruitment Destination Markets */}
      <section id="markets" className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-12 space-y-12">
          <EditorialBlock className="space-y-2">
            <div className="inline-flex items-center gap-2 text-sm font-medium text-[#1254B5]">
              <Globe2 className="w-4 h-4" />
              <span>Global footprint</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#181C22]">
              Countries for which we recruit
            </h2>
            <p className="text-sm text-[#525C6A] max-w-[54ch]">
              Direct recruitment support for organizations across the GCC, Europe, and Asia.
            </p>
          </EditorialBlock>

          {/* GCC Cluster */}
          <div className="space-y-4">
            <h3 className="text-base font-semibold text-[#181C22] pb-2 border-b border-slate-200">
              GCC &amp; Middle East corridors (6 markets)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {gccMarkets.map((market) => (
                <div
                  key={market.name}
                  className="bg-[#F4F6F9] rounded-xl p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-medium text-[#1254B5]">
                      <span>{market.highlight}</span>
                      <MapPin className="w-4 h-4 text-slate-400" />
                    </div>
                    <h4 className="font-editorial text-xl font-medium text-[#181C22]">
                      {market.name}
                    </h4>
                    <p className="text-sm text-[#525C6A] leading-relaxed">{market.focus}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenCallback({ mode: 'employer', country: market.name })}
                    className="btn-shift inline-flex items-center gap-1 text-xs font-semibold text-[#1254B5] hover:underline self-start cursor-pointer"
                  >
                    <span>Inquire for {market.name}</span>
                    <ArrowUpRight className="btn-icon w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Europe & Asia Cluster */}
          <div className="space-y-4">
            <h3 className="text-base font-semibold text-[#181C22] pb-2 border-b border-slate-200">
              Europe &amp; Asia corridors (3 markets)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {intlMarkets.map((market) => (
                <div
                  key={market.name}
                  className="bg-[#F4F6F9] rounded-xl p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-medium text-[#1254B5]">
                      <span>{market.highlight}</span>
                      <Globe2 className="w-4 h-4 text-slate-400" />
                    </div>
                    <h4 className="font-editorial text-xl font-medium text-[#181C22]">
                      {market.name}
                    </h4>
                    <p className="text-sm text-[#525C6A] leading-relaxed">{market.focus}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenCallback({ mode: 'employer', country: market.name })}
                    className="btn-shift inline-flex items-center gap-1 text-xs font-semibold text-[#1254B5] hover:underline self-start cursor-pointer"
                  >
                    <span>Inquire for {market.name}</span>
                    <ArrowUpRight className="btn-icon w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
