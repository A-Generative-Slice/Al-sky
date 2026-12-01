import React from 'react';
import { Eye, Compass, Quote, Mail, Phone, CheckCircle2 } from 'lucide-react';
import { ABOUT_CONTENT, COMPANY_INFO, WHY_US_PILLARS, PageId } from '../data/alskyData';
import { EditorialBlock } from '../components/MotionPrimitives';

interface AboutPageProps {
  onNavigate: (page: PageId, hash?: string) => void;
  onOpenCallback: (context?: { mode?: 'employer' | 'candidate' }) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenCallback }) => {
  return (
    <div>
      {/* 1. Institutional Overview */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm font-medium text-[#1254B5]">About AL SKY Overseas</p>
              <h1 className="font-editorial text-3xl sm:text-5xl font-medium text-[#181C22] leading-[1.1] text-balance">
                {ABOUT_CONTENT.overviewHeading}
              </h1>
              <div className="space-y-4 text-sm sm:text-base text-[#525C6A] leading-relaxed max-w-[60ch]">
                {ABOUT_CONTENT.overviewParagraphs.map((para, index) => (
                  <p key={index}>{para}</p>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenCallback({ mode: 'employer' })}
                  className="min-h-[44px] px-6 py-3 rounded-[10px] bg-[#1254B5] hover:bg-[#0D3E8A] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Partner with AL SKY
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="min-h-[44px] px-6 py-3 rounded-[10px] bg-[#F4F6F9] hover:bg-slate-200 text-[#181C22] text-sm font-semibold transition-colors cursor-pointer"
                >
                  View our India offices
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-slate-200/80 bg-[#F4F6F9]">
                <div className="media-frame overflow-hidden">
                  <img
                    src="./images/hero-workforce.jpg"
                    alt="Indian engineers reviewing site plans overlooking a Gulf skyline"
                    className="w-full h-64 sm:h-80 object-cover"
                  />
                </div>
                <div className="p-5 bg-white border-t border-slate-200 space-y-2.5">
                  <div className="text-xs font-semibold text-[#181C22]">Core specialist teams</div>
                  <div className="flex flex-wrap gap-2 text-xs font-medium text-[#525C6A]">
                    {[
                      'Client service',
                      'Talent research',
                      'Advertising',
                      'Personal attraction',
                      'Legal & documentation',
                    ].map((fn) => (
                      <span key={fn} className="px-3 py-1 rounded-md bg-[#F4F6F9] text-[#181C22]">
                        {fn}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Vision & Mission */}
      <section className="bg-[#F4F6F9] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-12">
          <EditorialBlock className="max-w-2xl mb-10 space-y-2">
            <p className="text-sm font-medium text-[#1254B5]">Guiding principles</p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#181C22]">
              Our vision and mission
            </h2>
          </EditorialBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200/80 rounded-2xl p-7 sm:p-9 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#1254B5]">
                  <Eye className="w-4 h-4" />
                  <span>Our vision</span>
                </div>
                <p className="text-sm sm:text-base text-[#525C6A] leading-relaxed">
                  {ABOUT_CONTENT.vision}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200/70 flex items-center gap-2 text-xs font-medium text-[#181C22]">
                <CheckCircle2 className="w-4 h-4 text-[#1254B5] shrink-0" />
                <span>Ethical, reliable, and transparent international recruitment</span>
              </div>
            </div>

            <div className="bg-white border border-slate-200/80 rounded-2xl p-7 sm:p-9 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#1254B5]">
                  <Compass className="w-4 h-4" />
                  <span>Our mission</span>
                </div>
                <p className="text-sm sm:text-base text-[#525C6A] leading-relaxed">
                  {ABOUT_CONTENT.mission}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200/70 flex items-center gap-2 text-xs font-medium text-[#181C22]">
                <CheckCircle2 className="w-4 h-4 text-[#1254B5] shrink-0" />
                <span>Connecting organizations globally with verified skill and intent</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Founder's Message */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-12">
          <EditorialBlock className="bg-[#0D1B2E] text-white rounded-2xl p-7 sm:p-10 lg:p-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-4 space-y-5">
                <div className="inline-flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#1254B5] flex items-center justify-center font-editorial text-2xl font-medium text-white shrink-0">
                    MY
                  </div>
                  <div>
                    <p className="text-xs font-medium text-sky-300">Leadership</p>
                    <h2 className="font-editorial text-2xl font-medium text-white mt-0.5">
                      {COMPANY_INFO.director}
                    </h2>
                    <p className="text-xs text-slate-300 mt-0.5">{COMPANY_INFO.directorTitle}</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2.5 text-xs">
                  <div className="text-slate-400 font-medium">Direct contact</div>
                  <a
                    href={`mailto:${COMPANY_INFO.emails.primary}`}
                    className="flex items-center gap-2 text-slate-200 hover:text-white transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    <span>{COMPANY_INFO.emails.primary}</span>
                  </a>
                  <a
                    href={`tel:${COMPANY_INFO.primaryPhoneHref}`}
                    className="flex items-center gap-2 text-slate-200 hover:text-white transition-colors tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    <span>{COMPANY_INFO.primaryPhone}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-8 space-y-5">
                <div className="inline-flex items-center gap-2 text-sm font-medium text-sky-300">
                  <Quote className="w-4 h-4" />
                  <span>Founder’s message</span>
                </div>

                <blockquote className="font-editorial text-lg sm:text-xl text-slate-100 leading-relaxed border-l-2 border-[#1D6CF2] pl-5 sm:pl-6 max-w-[60ch]">
                  “{ABOUT_CONTENT.founderQuote}”
                </blockquote>

                <div className="pt-2 text-sm font-medium text-slate-300">
                  — {COMPANY_INFO.director}, {COMPANY_INFO.directorTitle}
                </div>
              </div>
            </div>
          </EditorialBlock>
        </div>
      </section>

      {/* 4. Operational Advantages */}
      <section className="bg-[#F4F6F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-12">
          <div className="max-w-2xl mb-10 space-y-2">
            <p className="text-sm font-medium text-[#1254B5]">Infrastructure &amp; execution</p>
            <h2 className="font-editorial text-3xl font-medium text-[#181C22]">
              How we deliver consistent global placements
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
            {WHY_US_PILLARS.map((item) => (
              <div key={item.num} className="pt-4 border-t border-slate-300/80 space-y-2">
                <div className="text-xs font-medium text-[#1254B5] tabular-nums">{item.num}</div>
                <h3 className="text-base font-semibold text-[#181C22]">{item.title}</h3>
                <p className="text-sm text-[#525C6A] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
