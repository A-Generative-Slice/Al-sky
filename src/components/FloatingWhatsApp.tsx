import React, { useState } from 'react';
import { X, ArrowUpRight, PhoneCall } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { COMPANY_INFO } from '../data/alskyData';
import { EASE_DECEL } from './MotionPrimitives';

interface FloatingWhatsAppProps {
  onOpenCallback: () => void;
}

const QUICK_MESSAGES = {
  employer: 'Hello AL SKY Overseas, we are looking to recruit verified Indian manpower for our overseas operations.',
  candidate: 'Hello AL SKY Overseas, I would like to inquire about current overseas job openings.',
} as const;

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ onOpenCallback }) => {
  const [open, setOpen] = useState(false);
  const [preset, setPreset] = useState<'employer' | 'candidate'>('employer');

  const activeMessage = QUICK_MESSAGES[preset];
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    activeMessage
  )}`;

  return (
    <div className="flex fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-30 flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.24, ease: EASE_DECEL }}
            className="w-[calc(100vw-2rem)] max-w-80 bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden"
            role="dialog"
            aria-label="WhatsApp Direct Desk"
          >
            <div className="bg-[#0D1B2E] text-white px-4 py-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src="./images/whatsapp-icon.png"
                  alt=""
                  aria-hidden="true"
                  className="w-7 h-7 rounded-[7px] object-cover shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-sm font-semibold truncate">AL SKY direct desk</div>
                  <div className="text-xs text-slate-300 tabular-nums">{COMPANY_INFO.primaryPhone}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close quick contact panel"
                className="w-8 h-8 flex items-center justify-center rounded-[8px] bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 space-y-3.5">
              <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F4F6F9] rounded-[10px]">
                <button
                  type="button"
                  onClick={() => setPreset('employer')}
                  className={`py-2 px-2.5 rounded-[8px] text-xs font-medium transition-colors cursor-pointer ${
                    preset === 'employer'
                      ? 'bg-white text-[#1254B5] font-semibold'
                      : 'text-[#525C6A] hover:text-[#181C22]'
                  }`}
                >
                  Employer mandate
                </button>
                <button
                  type="button"
                  onClick={() => setPreset('candidate')}
                  className={`py-2 px-2.5 rounded-[8px] text-xs font-medium transition-colors cursor-pointer ${
                    preset === 'candidate'
                      ? 'bg-white text-[#1254B5] font-semibold'
                      : 'text-[#525C6A] hover:text-[#181C22]'
                  }`}
                >
                  Candidate inquiry
                </button>
              </div>

              <p className="text-xs text-[#525C6A] leading-relaxed bg-[#F4F6F9] rounded-[10px] p-3">
                {activeMessage}
              </p>

              <div className="space-y-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shift w-full min-h-[44px] py-2.5 px-4 rounded-[10px] bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center justify-between transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <img
                      src="./images/whatsapp-icon.png"
                      alt=""
                      aria-hidden="true"
                      className="w-4 h-4 rounded-[4px] object-cover"
                    />
                    <span>Start WhatsApp chat</span>
                  </span>
                  <ArrowUpRight className="btn-icon w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onOpenCallback();
                  }}
                  className="btn-shift w-full min-h-[44px] py-2.5 px-4 rounded-[10px] bg-[#F4F6F9] hover:bg-slate-200 text-[#181C22] text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <PhoneCall className="w-4 h-4 text-[#1254B5]" />
                    <span>Request a callback</span>
                  </span>
                  <ArrowUpRight className="btn-icon w-4 h-4 text-[#525C6A]" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Open direct WhatsApp and callback options"
        aria-expanded={open}
        className="group inline-flex items-center gap-2.5 p-1.5 sm:pr-4 rounded-[14px] bg-[#0D1B2E] hover:bg-[#172A45] text-white shadow-lg border border-slate-700/60 text-xs font-medium transition-colors cursor-pointer"
      >
        <span className="w-9 h-9 rounded-[8px] overflow-hidden shrink-0 flex items-center justify-center">
          <img
            src="./images/whatsapp-icon.png"
            alt="WhatsApp"
            className="w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          />
        </span>
        <span className="hidden sm:inline font-semibold tracking-tight">WhatsApp desk</span>
      </button>
    </div>
  );
};
