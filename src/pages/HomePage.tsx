import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, MapPin, Briefcase } from 'lucide-react';
import {
  COMPANY_INFO,
  CURRENT_OPENINGS,
  DESTINATION_MARKETS,
  PROCESS_PHASES,
  PROCESS_STEPS,
  WHY_US_PILLARS,
  PageId,
} from '../data/alskyData';
import {
  EditorialBlock,
  RevealFrame,
  EASE_DECEL,
  SPRING_CONTROL,
} from '../components/MotionPrimitives';
import { StatsStrip } from '../components/StatsStrip';
import { TrustBadgeRow } from '../components/TrustBadgeRow';
import { RecruitmentRouteMap } from '../components/RecruitmentRouteMap';

interface HomePageProps {
  onNavigate: (page: PageId, hash?: string) => void;
  onOpenCallback: (context?: {
    mode?: 'employer' | 'candidate';
    roleTitle?: string;
    sector?: string;
    country?: string;
  }) => void;
}

const SECTOR_SPOTLIGHTS = [
  {
    id: 'engineering',
    tabLabel: 'Energy, MEP & Technical',
    title: 'Oil & Gas, Petrochemical, MEP & HVAC Engineering',
    description:
      'Trade-tested engineers, electrical and mechanical supervisors, HVAC specialists, and coded welders supporting major energy, utility, and building maintenance projects across the Gulf.',
    image: './images/sector-engineering.jpg',
    imageAlt: 'Certified engineers inspecting industrial piping and MEP plant controls',
    roles: ['Electrical Supervisor', 'Mechanical Supervisor', 'HVAC & MEP Supervisor', 'Welder 3G & 6G'],
    sectorName: 'MEP & HVAC',
  },
  {
    id: 'hospitality',
    tabLabel: 'Hospitality, Catering & Care',
    title: 'Hotels, Industrial Catering, FMCG & Healthcare',
    description:
      'Service-trained chefs, culinary personnel, hotel operations teams, and allied facility support staff vetted for international hospitality brands, camps, and healthcare environments.',
    image: './images/sector-hospitality.jpg',
    imageAlt: 'Hospitality chefs and culinary specialists plating service in a resort kitchen',
    roles: ['Hotel Cook', 'Catering Staff', 'Office Boy / Cashier', 'Healthcare Support'],
    sectorName: 'Hotel Operations',
  },
  {
    id: 'logistics',
    tabLabel: 'Construction, Plant & Logistics',
    title: 'Civil Infrastructure, Manufacturing & Global Logistics',
    description:
      'Civil supervisors, CNC and heavy machine operators, and licensed LMV/HMV drivers mobilized for high-output industrial plants, port operations, and civil construction sites.',
    image: './images/sector-logistics.jpg',
    imageAlt: 'Modern international cargo port and freight logistics terminal in daylight',
    roles: ['Civil Supervisor', 'Machine Operators', 'LMV & HMV Drivers', 'Helpers / Cleaners'],
    sectorName: 'Logistics & Supply Chain',
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenCallback }) => {
  const [activeSectorIdx, setActiveSectorIdx] = useState(0);
  const [activePhaseNum, setActivePhaseNum] = useState<1 | 2 | 3 | 4>(1);

  const activeSpotlight = SECTOR_SPOTLIGHTS[activeSectorIdx];
  const featuredOpenings = CURRENT_OPENINGS.slice(0, 4);
  const activePhaseObj =
    PROCESS_PHASES.find((phase) => phase.phase === activePhaseNum) || PROCESS_PHASES[0];
  const activePhaseSteps = PROCESS_STEPS.filter((step) => step.phase === activePhaseNum);
  const formatStepRange = (phaseNum: 1 | 2 | 3 | 4) => {
    const items = PROCESS_STEPS.filter((step) => step.phase === phaseNum);
    if (items.length === 0) return '';
    return `Steps ${String(items[0].number).padStart(2, '0')}–${String(
      items[items.length - 1].number
    ).padStart(2, '0')}`;
  };

  return (
    <div>
      {/* 1. Editorial Split Hero — Clean Photographic Frame & Visible Fold */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8 lg:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-12 items-center">
            {/* Left Narrative */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-5">
              <RevealFrame delay={0.02}>
                <p className="text-xs sm:text-sm font-medium text-[#1254B5]">
                  India to GCC, Europe &amp; Asia Recruitment Consultants
                </p>
              </RevealFrame>

              <RevealFrame delay={0.07}>
                <h1 className="font-editorial text-[34px] sm:text-5xl lg:text-[52px] font-medium text-[#181C22] tracking-tight leading-[1.08] text-balance">
                  Connecting Indian craft with global enterprise
                </h1>
              </RevealFrame>

              <RevealFrame delay={0.12}>
                <p className="text-sm sm:text-base lg:text-lg text-[#525C6A] leading-relaxed max-w-[54ch]">
                  <span className="font-medium text-[#181C22]">{COMPANY_INFO.tagline}.</span>{' '}
                  AL SKY Overseas pairs ethical sourcing and hands-on trade evaluation with fast,
                  reliable mobilization across 12 industrial and service sectors.
                </p>
              </RevealFrame>

              <RevealFrame delay={0.16} className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenCallback({ mode: 'employer' })}
                  className="btn-shift inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-[10px] bg-[#1254B5] hover:bg-[#0D3E8A] text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  <span>Request manpower consultation</span>
                  <ArrowUpRight className="btn-icon w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('services', 'openings')}
                  className="inline-flex items-center justify-center min-h-[46px] px-6 py-3 rounded-[10px] bg-[#F4F6F9] hover:bg-slate-200/80 text-[#181C22] text-sm font-medium transition-colors cursor-pointer"
                >
                  View 12 open roles
                </button>
              </RevealFrame>

              <RevealFrame
                delay={0.2}
                className="pt-3.5 border-t border-slate-200 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#525C6A]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#1254B5] shrink-0" />
                  <span>Chennai Corporate HQ &amp; Tiruchirappalli Branch</span>
                </span>
                <span>Serving Big Four, banking, manufacturing &amp; GCC enterprises</span>
              </RevealFrame>
            </div>

            {/* Right Clean Photographic Composition + Structured Sub-bar (Zero Image Overlap) */}
            <motion.div
              initial={{ opacity: 0, clipPath: 'inset(6% 0% 0% 0% round 16px)' }}
              animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 16px)' }}
              transition={{ duration: 0.72, ease: EASE_DECEL }}
              className="lg:col-span-6 space-y-3"
            >
              <div className="media-frame rounded-2xl overflow-hidden border border-slate-200/80 bg-[#F4F6F9]">
                <img
                  src="./images/hero-workforce.jpg"
                  alt="Indian civil and MEP engineers reviewing blueprints overlooking a GCC skyline"
                  className="w-full h-[220px] sm:h-[310px] lg:h-[340px] xl:h-[380px] object-cover"
                />
              </div>

              <div className="bg-[#F4F6F9] border border-slate-200/80 rounded-xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-[#181C22]">
                    End-to-end 12-step mobilization
                  </div>
                  <div className="text-xs text-[#525C6A] mt-0.5">
                    Client intake, practical testing, medicals, visa stamping &amp; safe arrival
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('services', 'process')}
                  className="btn-shift inline-flex items-center gap-1.5 text-xs font-semibold text-[#1254B5] hover:underline shrink-0 cursor-pointer"
                >
                  <span>Explore workflow</span>
                  <ArrowUpRight className="btn-icon w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Continuous Destination Corridor Strip */}
        <div className="bg-[#0D1B2E] text-white border-t border-slate-800 py-3.5 overflow-hidden">
          <div className="flex w-max animate-ticker">
            {[...DESTINATION_MARKETS, ...DESTINATION_MARKETS].map((market, idx) => (
              <button
                key={`${market.name}-${idx}`}
                type="button"
                onClick={() => onNavigate('specializations', 'markets')}
                className="inline-flex items-center gap-3 px-6 text-xs sm:text-sm text-slate-200 hover:text-sky-300 transition-colors shrink-0 cursor-pointer"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400" aria-hidden="true" />
                <span className="font-medium">{market.name}</span>
                <span className="text-slate-400 text-xs">{market.region}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Counter Strip — between hero ticker and sector spotlight */}
      <StatsStrip />

      {/* 2. Interactive Sector Spotlight — Photographic Crossfade */}
      <section className="bg-[#F4F6F9] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
          <EditorialBlock className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl space-y-2.5">
              <p className="text-sm font-medium text-[#1254B5]">Domain expertise</p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#181C22] leading-tight text-balance">
                Specialized manpower across 12 global industries
              </h2>
            </div>

            {/* Interactive Segmented Tab Control */}
            <div className="w-full xl:w-auto flex flex-wrap sm:flex-nowrap gap-1 p-1.5 bg-white border border-slate-200/90 rounded-[12px] self-start xl:self-auto">
              {SECTOR_SPOTLIGHTS.map((item, idx) => {
                const active = activeSectorIdx === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveSectorIdx(idx)}
                    className={`relative flex-1 sm:flex-initial px-3.5 py-2 min-h-[38px] rounded-[8px] text-xs font-medium text-center sm:whitespace-nowrap transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-[#525C6A] hover:text-[#181C22]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="home-sector-pill"
                        transition={SPRING_CONTROL}
                        className="absolute inset-0 rounded-[8px] bg-[#1254B5]"
                      />
                    )}
                    <span className="relative z-10">{item.tabLabel}</span>
                  </button>
                );
              })}
            </div>
          </EditorialBlock>

          <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSpotlight.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EASE_DECEL }}
                className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                <div className="media-frame lg:col-span-7 overflow-hidden bg-slate-100">
                  <img
                    src={activeSpotlight.image}
                    alt={activeSpotlight.imageAlt}
                    className="w-full h-64 sm:h-80 lg:h-[400px] object-cover"
                  />
                </div>
                <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-[#181C22] leading-snug text-balance">
                      {activeSpotlight.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#525C6A] leading-relaxed max-w-[52ch]">
                      {activeSpotlight.description}
                    </p>
                    <div className="pt-2">
                      <div className="text-xs font-semibold text-[#181C22] mb-2.5">
                        Key sourced categories
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {activeSpotlight.roles.map((role) => (
                          <span
                            key={role}
                            className="px-3 py-1.5 rounded-md bg-[#F4F6F9] text-xs font-medium text-[#181C22]"
                          >
                            {role}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenCallback({ mode: 'employer', sector: activeSpotlight.sectorName })
                      }
                      className="min-h-[40px] px-5 py-2 rounded-[10px] bg-[#1254B5] hover:bg-[#0D3E8A] text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Hire in this sector
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('specializations')}
                      className="btn-shift inline-flex items-center gap-1 text-xs font-semibold text-[#1254B5] hover:underline cursor-pointer"
                    >
                      <span>Explore all 12 sectors</span>
                      <ArrowUpRight className="btn-icon w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Trust / Credential badge row — between sector spotlight & Why AL SKY */}
      <TrustBadgeRow />

      {/* 3. Editorial Advantage Ledger — Why AL SKY Overseas */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Institutional Narrative + Briefing Image */}
            <EditorialBlock className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <p className="text-sm font-medium text-[#1254B5]">Why AL SKY Overseas</p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#181C22] leading-tight text-balance">
                  Built on rigorous screening, custom ERP workflows, and human commitment
                </h2>
                <p className="text-sm sm:text-base text-[#525C6A] leading-relaxed max-w-[54ch]">
                  We serve as a dependable bridge between skilled Indian professionals and client
                  organizations worldwide, committed equally to client satisfaction and candidate
                  welfare.
                </p>
              </div>

              <div className="media-frame rounded-2xl overflow-hidden border border-slate-200/80">
                <img
                  src="./images/corporate-briefing.jpg"
                  alt="AL SKY Overseas recruitment planning and engineering coordination suite"
                  className="w-full h-56 sm:h-64 object-cover"
                />
              </div>

              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="btn-shift inline-flex items-center gap-2 text-sm font-semibold text-[#1254B5] hover:underline cursor-pointer"
              >
                <span>Read founder’s message &amp; vision</span>
                <ArrowUpRight className="btn-icon w-4 h-4" />
              </button>
            </EditorialBlock>

            {/* Right Clean 2-Column Editorial Hairline Ledger */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
              {WHY_US_PILLARS.map((pillar) => (
                <div key={pillar.num} className="pt-4 border-t border-slate-200 space-y-2">
                  <div className="text-xs font-medium text-[#1254B5] tabular-nums">{pillar.num}</div>
                  <h3 className="text-base font-semibold text-[#181C22]">{pillar.title}</h3>
                  <p className="text-sm text-[#525C6A] leading-relaxed">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* India→GCC Animated Route Map — visual divider before phase scrubber */}
      <RecruitmentRouteMap />

      {/* 4. Interactive 4-Phase Process Scrubber & Active Openings Preview */}
      <section className="bg-[#F4F6F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14 space-y-10">
          {/* Interactive 4-Phase Recruitment Track */}
          <EditorialBlock className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="text-sm font-medium text-[#1254B5]">Structured mobilization</p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#181C22] text-balance">
                  Four phases from demand intake to safe arrival
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('services', 'process')}
                className="btn-shift inline-flex items-center gap-1.5 text-sm font-semibold text-[#1254B5] hover:underline self-start sm:self-auto cursor-pointer"
              >
                <span>Inspect all 12 steps</span>
                <ArrowUpRight className="btn-icon w-4 h-4" />
              </button>
            </div>

            {/* Interactive Phase Selector Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {PROCESS_PHASES.map((phase) => {
                const selected = phase.phase === activePhaseNum;
                return (
                  <button
                    key={phase.phase}
                    type="button"
                    onClick={() => setActivePhaseNum(phase.phase)}
                    aria-pressed={selected}
                    className={`relative text-left rounded-xl p-5 border transition-colors cursor-pointer space-y-2.5 ${
                      selected
                        ? 'bg-white border-[#1254B5]'
                        : 'bg-white/80 hover:bg-white border-slate-200/80'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="home-phase-indicator"
                        transition={SPRING_CONTROL}
                        className="absolute left-5 right-5 top-0 h-[2px] bg-[#1254B5] rounded-b-sm"
                      />
                    )}
                    <div className="flex items-center justify-between text-xs font-semibold text-[#1254B5]">
                      <span className="inline-flex items-center gap-2">
                        <span className="w-6 h-6 rounded-md bg-[#1254B5]/10 flex items-center justify-center tabular-nums">
                          {phase.phase}
                        </span>
                        <span>{phase.label}</span>
                      </span>
                      <span className="text-[#525C6A] font-medium tabular-nums">
                        {formatStepRange(phase.phase)}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-[#181C22]">{phase.title}</h3>
                    <p className="text-xs sm:text-sm text-[#525C6A] leading-relaxed">
                      {phase.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Smoothly Animated Active Phase Step Drilldown */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePhaseObj.phase}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: EASE_DECEL }}
                  className="space-y-5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200/80">
                    <div>
                      <span className="text-xs font-semibold text-[#1254B5]">
                        {activePhaseObj.label} breakdown
                      </span>
                      <h3 className="font-editorial text-2xl font-medium text-[#181C22]">
                        {activePhaseObj.title} ({formatStepRange(activePhaseObj.phase)})
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate('services', 'process')}
                      className="btn-shift inline-flex items-center gap-1.5 text-xs font-semibold text-[#1254B5] hover:underline self-start sm:self-auto cursor-pointer"
                    >
                      <span>View full 12-step sequence</span>
                      <ArrowUpRight className="btn-icon w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {activePhaseSteps.map((step) => (
                      <div key={step.number} className="space-y-1.5">
                        <div className="text-xs font-semibold text-[#1254B5] tabular-nums">
                          Step {step.number}
                        </div>
                        <div className="text-sm font-semibold text-[#181C22]">{step.title}</div>
                        <p className="text-xs sm:text-sm text-[#525C6A] leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </EditorialBlock>

          {/* Active Openings & GCC Infrastructure Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 rounded-2xl overflow-hidden bg-[#0D1B2E] text-white flex flex-col justify-between">
              <div className="media-frame overflow-hidden">
                <img
                  src="./images/gcc-infrastructure.jpg"
                  alt="Industrial facility and Gulf commercial skyline"
                  className="w-full h-56 object-cover"
                />
              </div>
              <div className="p-7 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="font-editorial text-2xl font-medium leading-snug text-balance">
                    Trusted across UAE, Saudi Arabia, Kuwait, Oman, Bahrain &amp; Qatar
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed max-w-[44ch]">
                    Supporting leading enterprises, Big Four consultancies, banks, manufacturing
                    plants, and trading houses with prompt, dependable talent placement.
                  </p>
                </div>
                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('services', 'openings')}
                    className="min-h-[40px] px-5 py-2.5 rounded-[10px] bg-[#1D6CF2] hover:bg-sky-500 text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Browse all 12 openings
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenCallback({ mode: 'employer' })}
                    className="min-h-[40px] px-5 py-2.5 rounded-[10px] bg-white/10 hover:bg-white/15 text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Submit requirement
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200">
                  <div className="flex items-center gap-2.5">
                    <Briefcase className="w-4 h-4 text-[#1254B5]" />
                    <h3 className="text-lg font-semibold text-[#181C22]">Featured open positions</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('services', 'openings')}
                    className="text-xs font-semibold text-[#1254B5] hover:underline cursor-pointer"
                  >
                    All 12 roles
                  </button>
                </div>

                <div className="divide-y divide-slate-200/70">
                  {featuredOpenings.map((role) => (
                    <div
                      key={role.id}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="font-semibold text-[#181C22] text-sm sm:text-base">
                          {role.title}
                        </div>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#525C6A]">
                          <span>{role.qualification}</span>
                          <span className="text-slate-300" aria-hidden="true">
                            |
                          </span>
                          <span>Experience: {role.experience}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                        <span className="text-sm font-semibold text-[#181C22] tabular-nums">
                          {role.salary}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onOpenCallback({ mode: 'candidate', roleTitle: role.title })
                          }
                          className="min-h-[36px] px-4 py-1.5 rounded-[10px] bg-[#F4F6F9] hover:bg-[#1254B5] hover:text-white text-[#1254B5] text-xs font-semibold transition-colors cursor-pointer"
                        >
                          Apply
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 mt-2 border-t border-slate-200/70 flex items-center gap-2 text-xs text-[#525C6A]">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  Mandatory candidate documents: Resume/CV, Updated Passport, and Service Certificates.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
