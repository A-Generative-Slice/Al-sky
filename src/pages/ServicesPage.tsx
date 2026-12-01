import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Search, CheckCircle2, FileCheck2, Briefcase } from 'lucide-react';
import {
  CURRENT_OPENINGS,
  MANDATORY_DOCUMENTS,
  PROCESS_PHASES,
  PROCESS_STEPS,
  OpeningRole,
} from '../data/alskyData';
import { EditorialBlock, EASE_DECEL, SPRING_CONTROL } from '../components/MotionPrimitives';

interface ServicesPageProps {
  onOpenCallback: (context?: {
    mode?: 'employer' | 'candidate';
    roleTitle?: string;
    sector?: string;
    country?: string;
  }) => void;
}

type CategoryFilter = 'all' | OpeningRole['category'];

export const ServicesPage: React.FC<ServicesPageProps> = ({ onOpenCallback }) => {
  const [activePhase, setActivePhase] = useState<'all' | 1 | 2 | 3 | 4>('all');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const visibleSteps = useMemo(() => {
    if (activePhase === 'all') return PROCESS_STEPS;
    return PROCESS_STEPS.filter((step) => step.phase === activePhase);
  }, [activePhase]);

  const filteredOpenings = useMemo(() => {
    return CURRENT_OPENINGS.filter((role) => {
      const matchesCategory = categoryFilter === 'all' || role.category === categoryFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        role.title.toLowerCase().includes(q) ||
        role.qualification.toLowerCase().includes(q) ||
        role.experience.toLowerCase().includes(q) ||
        role.salary.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [categoryFilter, searchQuery]);

  return (
    <div>
      {/* 1. GCC Network & Services Hero */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm font-medium text-[#1254B5]">Recruitment services &amp; GCC network</p>
              <h1 className="font-editorial text-3xl sm:text-5xl font-medium text-[#181C22] leading-[1.1] text-balance">
                Dependable recruitment built around stringent Middle East timelines
              </h1>
              <p className="text-base text-[#525C6A] leading-relaxed max-w-[60ch]">
                AL SKY Overseas Recruitment Consultants maintains a strong client network across the
                Middle East, from bustling Dubai to Oman. Across the GCC (UAE, Saudi Arabia, Kuwait,
                Oman, Bahrain, and Qatar), we have served reputed organizations ranging from Big Four
                consultancies and leading banks to manufacturing companies and trading houses.
              </p>
              <p className="text-base text-[#525C6A] leading-relaxed max-w-[60ch]">
                Our teams combine tenacity and operational flexibility with strict quality standards
                to meet client-specific mandates cleanly and promptly.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#openings"
                  className="min-h-[44px] inline-flex items-center px-6 py-3 rounded-[10px] bg-[#1254B5] hover:bg-[#0D3E8A] text-white text-sm font-semibold transition-colors"
                >
                  Browse 12 active openings
                </a>
                <button
                  type="button"
                  onClick={() => onOpenCallback({ mode: 'employer' })}
                  className="min-h-[44px] px-6 py-3 rounded-[10px] bg-[#F4F6F9] hover:bg-slate-200 text-[#181C22] text-sm font-semibold transition-colors cursor-pointer"
                >
                  Submit employer mandate
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="media-frame rounded-2xl overflow-hidden border border-slate-200/80">
                <img
                  src="./images/gcc-infrastructure.jpg"
                  alt="GCC industrial and commercial urban skyline"
                  className="w-full h-56 sm:h-64 object-cover"
                />
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs font-medium text-[#181C22]">
                {['UAE', 'Saudi Arabia', 'Kuwait', 'Oman', 'Bahrain', 'Qatar'].map((gcc) => (
                  <div
                    key={gcc}
                    className="px-3 py-2.5 rounded-[10px] bg-[#F4F6F9] flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1254B5] shrink-0" />
                    <span className="truncate">{gcc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sequential 12-Step Recruitment Process */}
      <section id="process" className="bg-[#F4F6F9] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-12">
          <EditorialBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-2">
              <p className="text-sm font-medium text-[#1254B5]">Recruitment process</p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#181C22] text-balance">
                Twelve sequential steps from mandate intake to safe arrival
              </h2>
            </div>

            {/* Sliding Phase Filter Control */}
            <div className="inline-flex flex-wrap gap-1.5 p-1.5 bg-white border border-slate-200/90 rounded-[12px]">
              <button
                type="button"
                onClick={() => setActivePhase('all')}
                className={`relative px-3.5 py-2 rounded-[8px] text-xs font-semibold transition-colors cursor-pointer ${
                  activePhase === 'all' ? 'text-white' : 'text-[#525C6A] hover:text-[#181C22]'
                }`}
              >
                {activePhase === 'all' && (
                  <motion.span
                    layoutId="phase-pill"
                    transition={SPRING_CONTROL}
                    className="absolute inset-0 rounded-[8px] bg-[#0D1B2E]"
                  />
                )}
                <span className="relative z-10">All 12 steps</span>
              </button>
              {PROCESS_PHASES.map((p) => {
                const active = activePhase === p.phase;
                return (
                  <button
                    key={p.phase}
                    type="button"
                    onClick={() => setActivePhase(p.phase)}
                    className={`relative px-3.5 py-2 rounded-[8px] text-xs font-semibold transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-[#525C6A] hover:text-[#181C22]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="phase-pill"
                        transition={SPRING_CONTROL}
                        className="absolute inset-0 rounded-[8px] bg-[#1254B5]"
                      />
                    )}
                    <span className="relative z-10">{p.label}</span>
                  </button>
                );
              })}
            </div>
          </EditorialBlock>

          {/* Animated Sequential Steps Ledger */}
          <AnimatePresence mode="wait">
            <motion.div
              key={String(activePhase)}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: EASE_DECEL }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {visibleSteps.map((step) => (
                <div
                  key={step.number}
                  className="bg-white rounded-xl p-6 border border-slate-200/80 space-y-2.5"
                >
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#1254B5] tabular-nums">Step {step.number}</span>
                    <span className="text-[#525C6A]">Phase {step.phase}</span>
                  </div>
                  <h3 className="text-base font-semibold text-[#181C22]">{step.title}</h3>
                  <p className="text-sm text-[#525C6A] leading-relaxed">{step.description}</p>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 3. Current Openings Board */}
      <section id="openings" className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="space-y-2">
              <p className="text-sm font-medium text-[#1254B5]">Active opportunities</p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#181C22]">
                Current openings ({CURRENT_OPENINGS.length} roles)
              </h2>
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search role, ITI, salary..."
                aria-label="Search open positions"
                className="w-full min-h-[42px] pl-10 pr-4 py-2 text-sm bg-[#F4F6F9] border border-slate-200 rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#1254B5] focus:bg-white"
              />
            </div>
          </div>

          {/* Sliding Category Filter */}
          <div className="flex flex-wrap gap-2 mb-8">
            {[
              { id: 'all' as CategoryFilter, label: 'All roles (12)' },
              { id: 'supervisors' as CategoryFilter, label: 'Engineering & Supervisors (4)' },
              { id: 'technicians' as CategoryFilter, label: 'Technicians & Welders (4)' },
              { id: 'logistics-support' as CategoryFilter, label: 'Drivers, Hospitality & Support (4)' },
            ].map((tab) => {
              const active = categoryFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategoryFilter(tab.id)}
                  className={`relative px-4 py-2 rounded-[10px] text-xs font-semibold transition-colors cursor-pointer ${
                    active ? 'text-white' : 'bg-[#F4F6F9] text-[#525C6A] hover:text-[#181C22]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="openings-filter"
                      transition={SPRING_CONTROL}
                      className="absolute inset-0 rounded-[10px] bg-[#1254B5]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {filteredOpenings.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 p-10 text-center bg-[#F4F6F9]">
              <p className="text-sm font-semibold text-[#181C22]">
                No roles match “{searchQuery}”.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setCategoryFilter('all');
                }}
                className="mt-3 text-xs font-semibold text-[#1254B5] hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {filteredOpenings.map((role) => (
                <article
                  key={role.id}
                  className="py-5 px-2 sm:px-4 hover:bg-[#F4F6F9]/70 transition-colors grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                >
                  <div className="md:col-span-5 space-y-1">
                    <div className="flex items-center gap-2 text-xs text-[#1254B5] font-medium">
                      <Briefcase className="w-3.5 h-3.5" />
                      <span>{role.categoryLabel}</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-[#181C22]">{role.title}</h3>
                    {role.extraNote && (
                      <p className="text-xs font-medium text-amber-700">{role.extraNote}</p>
                    )}
                  </div>

                  <div className="md:col-span-3 text-xs sm:text-sm text-[#525C6A]">
                    <div className="font-medium text-[#181C22]">{role.qualification}</div>
                    <div>Experience: {role.experience}</div>
                  </div>

                  <div className="md:col-span-2 text-sm font-semibold text-[#181C22] tabular-nums">
                    {role.salary}
                  </div>

                  <div className="md:col-span-2 flex md:justify-end">
                    <button
                      type="button"
                      onClick={() => onOpenCallback({ mode: 'candidate', roleTitle: role.title })}
                      className="min-h-[38px] px-4 py-2 rounded-[10px] bg-[#181C22] hover:bg-[#1254B5] text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Apply now
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Mandatory Applicant Documents */}
      <section className="bg-[#F4F6F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 text-sm font-medium text-[#1254B5]">
                <FileCheck2 className="w-4 h-4" />
                <span>Candidate checklist</span>
              </div>
              <h2 className="font-editorial text-3xl font-medium text-[#181C22] text-balance">
                Mandatory documents required for application
              </h2>
              <p className="text-sm text-[#525C6A] leading-relaxed max-w-[46ch]">
                Applicants preparing for overseas interviews and mobilization should keep these three
                documents ready.
              </p>
              <button
                type="button"
                onClick={() => onOpenCallback({ mode: 'candidate' })}
                className="min-h-[42px] px-5 py-2.5 rounded-[10px] bg-[#1254B5] hover:bg-[#0D3E8A] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Register candidate profile
              </button>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {MANDATORY_DOCUMENTS.map((doc) => (
                <div
                  key={doc.num}
                  className="bg-white border border-slate-200/80 rounded-xl p-5 flex items-start justify-between gap-4"
                >
                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-[#181C22]">{doc.title}</h3>
                    <p className="text-sm text-[#525C6A] leading-relaxed">{doc.detail}</p>
                  </div>
                  <span className="px-3 py-1 rounded-md bg-[#F4F6F9] text-xs font-semibold text-[#1254B5] shrink-0">
                    {doc.requirement}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
