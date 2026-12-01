import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { AlSkyLogo } from './AlSkyLogo';
import { COMPANY_INFO, DESTINATION_MARKETS, PageId } from '../data/alskyData';

interface FooterProps {
  onNavigate: (page: PageId, hash?: string) => void;
  onOpenCallback: (context?: { mode?: 'employer' | 'candidate' }) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenCallback }) => {
  const chennai = COMPANY_INFO.offices[0];
  const trichy = COMPANY_INFO.offices[1];

  return (
    <footer className="bg-[#0D1B2E] text-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-14 pb-24 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column with Original PNG Logo */}
          <div className="lg:col-span-4 space-y-4">
            <AlSkyLogo variant="dark" />
            <p className="text-sm text-slate-300 leading-relaxed max-w-[44ch]">
              Connecting skilled Indian engineering, technical, hospitality, and operational talent
              with global employers across the GCC, Europe, and Asia.
            </p>
            <p className="font-editorial text-base text-sky-300">
              “{COMPANY_INFO.tagline}”
            </p>
            <div className="pt-2 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onOpenCallback({ mode: 'employer' })}
                className="px-4 py-2.5 rounded-[10px] bg-[#1D6CF2] hover:bg-sky-500 text-white text-xs font-medium transition-colors cursor-pointer"
              >
                Request manpower
              </button>
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] bg-white/10 hover:bg-white/15 text-emerald-300 text-xs font-medium transition-colors"
              >
                <img
                  src="./images/whatsapp-icon.png"
                  alt=""
                  aria-hidden="true"
                  className="w-4 h-4 rounded-[4px] object-cover shrink-0"
                />
                <span>WhatsApp desk</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold text-slate-400">Navigation</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { id: 'home' as PageId, label: 'Home' },
                { id: 'services' as PageId, label: 'Services & Process' },
                { id: 'services' as PageId, hash: 'openings', label: 'Current Openings' },
                { id: 'specializations' as PageId, label: 'Specializations' },
                { id: 'about' as PageId, label: 'About Us' },
                { id: 'contact' as PageId, label: 'Contact & Offices' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={`#/${link.id === 'home' ? '' : link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id, link.hash);
                    }}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Chennai Corporate Office */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold text-slate-400">{chennai.badge}</h3>
            <div className="space-y-2.5 text-sm text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <p className="leading-relaxed text-xs sm:text-sm">{chennai.address}</p>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <div className="space-y-0.5 text-xs tabular-nums">
                  <div>
                    <a href={`tel:${COMPANY_INFO.primaryPhoneHref}`} className="hover:text-white transition-colors">
                      {COMPANY_INFO.primaryPhone}
                    </a>
                  </div>
                  <div>
                    <a href={`tel:${COMPANY_INFO.tertiaryPhoneHref}`} className="hover:text-white transition-colors">
                      {COMPANY_INFO.tertiaryPhone}
                    </a>
                  </div>
                  <div>
                    <a href="tel:04416994551" className="hover:text-white transition-colors">
                      Ph: {COMPANY_INFO.landline}
                    </a>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.emails.primary}`}
                  className="text-xs hover:text-white transition-colors truncate"
                >
                  {COMPANY_INFO.emails.primary}
                </a>
              </div>
            </div>
          </div>

          {/* Tiruchirappalli Branch Office */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold text-slate-400">{trichy.badge}</h3>
            <div className="space-y-2.5 text-sm text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <p className="leading-relaxed text-xs sm:text-sm">{trichy.address}</p>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <div className="text-xs tabular-nums">
                  <a href={`tel:${COMPANY_INFO.secondaryPhoneHref}`} className="hover:text-white transition-colors">
                    {COMPANY_INFO.secondaryPhone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <div className="space-y-0.5 text-xs">
                  <div>
                    <a href={`mailto:${COMPANY_INFO.emails.recruitment}`} className="hover:text-white transition-colors">
                      {COMPANY_INFO.emails.recruitment}
                    </a>
                  </div>
                  <div>
                    <a href={`mailto:${COMPANY_INFO.emails.secondary}`} className="hover:text-white transition-colors">
                      {COMPANY_INFO.emails.secondary}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="text-slate-500 font-medium">Markets served:</span>
            {DESTINATION_MARKETS.map((m) => (
              <span key={m.name} className="text-slate-300">
                {m.name}
              </span>
            ))}
          </div>
          <div className="text-slate-400 shrink-0">{COMPANY_INFO.copyright}</div>
        </div>
      </div>
    </footer>
  );
};
