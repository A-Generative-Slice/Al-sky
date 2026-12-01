import React, { useState } from 'react';
import { Phone, Mail, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AlSkyLogo } from './AlSkyLogo';
import { COMPANY_INFO, PageId } from '../data/alskyData';
import { EASE_DECEL, SPRING_CONTROL, ScrollProgressRule } from './MotionPrimitives';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId, hash?: string) => void;
  onOpenCallback: (context?: { mode?: 'employer' | 'candidate'; roleTitle?: string; sector?: string }) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services & Openings' },
  { id: 'specializations', label: 'Specializations' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate, onOpenCallback }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id: PageId) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md">
      {/* Slim Utility Strip */}
      <div className="bg-[#0D1B2E] text-slate-200 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-5 min-w-0">
            <a
              href={`tel:${COMPANY_INFO.primaryPhoneHref}`}
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors tabular-nums truncate"
            >
              <Phone className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span>{COMPANY_INFO.primaryPhone}</span>
            </a>
            <span className="hidden md:inline text-slate-600" aria-hidden="true">
              /
            </span>
            <a
              href={`tel:${COMPANY_INFO.secondaryPhoneHref}`}
              className="hidden md:inline text-slate-300 hover:text-white transition-colors tabular-nums"
            >
              {COMPANY_INFO.secondaryPhone}
            </a>
            <a
              href={`mailto:${COMPANY_INFO.emails.primary}`}
              className="hidden sm:inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors truncate"
            >
              <Mail className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span>{COMPANY_INFO.emails.primary}</span>
            </a>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden lg:inline text-slate-300">
              Chennai HQ &amp; Tiruchirappalli Branch
            </span>
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-emerald-300 hover:text-emerald-200 font-medium transition-colors"
            >
              <img
                src="./images/whatsapp-icon.png"
                alt=""
                aria-hidden="true"
                className="w-4 h-4 rounded-[4px] object-cover shrink-0"
              />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="rounded-md"
            aria-label="AL SKY Overseas Recruitment Consultants Home"
          >
            <AlSkyLogo variant="light" />
          </a>

          {/* Desktop Nav with Spring Sliding Underline */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#/${item.id === 'home' ? '' : item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors ${
                    active ? 'text-[#1254B5] font-semibold' : 'text-[#525C6A] hover:text-[#181C22]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={SPRING_CONTROL}
                      className="absolute left-3 right-3 -bottom-1 h-[2px] rounded-full bg-[#1254B5]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenCallback({ mode: 'employer' })}
              className="hidden sm:inline-flex items-center px-5 py-2.5 rounded-[10px] bg-[#1254B5] hover:bg-[#0D3E8A] text-white text-sm font-medium transition-colors cursor-pointer"
            >
              Request a call
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[10px] border border-slate-200 text-[#181C22] hover:bg-slate-100 transition-colors cursor-pointer"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Subtle Continuous Scroll Depth Hairline */}
      <ScrollProgressRule />

      {/* Animated Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: EASE_DECEL }}
            className="lg:hidden overflow-hidden border-b border-slate-200 bg-white shadow-lg"
          >
            <div className="px-4 py-4 space-y-2">
              <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
                {NAV_ITEMS.map((item) => {
                  const active = currentPage === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#/${item.id === 'home' ? '' : item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      aria-current={active ? 'page' : undefined}
                      className={`px-4 min-h-[44px] flex items-center rounded-[10px] text-sm font-medium transition-colors ${
                        active
                          ? 'bg-[#1254B5] text-white font-semibold'
                          : 'text-[#181C22] hover:bg-slate-100'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </nav>

              <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenCallback({ mode: 'employer' });
                  }}
                  className="w-full min-h-[44px] px-4 rounded-[10px] bg-[#1254B5] text-white text-sm font-medium text-center cursor-pointer transition-colors hover:bg-[#0D3E8A]"
                >
                  Request a call
                </button>
                <div className="flex items-center justify-between text-xs text-[#525C6A] pt-1 px-1">
                  <a href={`tel:${COMPANY_INFO.primaryPhoneHref}`} className="tabular-nums hover:text-[#1254B5]">
                    {COMPANY_INFO.primaryPhone}
                  </a>
                  <a href={`mailto:${COMPANY_INFO.emails.primary}`} className="hover:text-[#1254B5]">
                    {COMPANY_INFO.emails.primary}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
