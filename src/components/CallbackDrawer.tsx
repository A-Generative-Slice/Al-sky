import React, { useEffect, useState } from 'react';
import {
  X,
  Send,
  Mail,
  CheckCircle2,
  Copy,
  Check,
  Building2,
  UserCheck,
  FileText,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  COMPANY_INFO,
  CURRENT_OPENINGS,
  DESTINATION_MARKETS,
  MANDATORY_DOCUMENTS,
  SPECIALIZATION_SECTORS,
} from '../data/alskyData';
import { EASE_DECEL } from './MotionPrimitives';

export interface DrawerContext {
  mode?: 'employer' | 'candidate';
  roleTitle?: string;
  sector?: string;
  country?: string;
}

interface CallbackDrawerProps {
  isOpen: boolean;
  context: DrawerContext;
  onClose: () => void;
}

export const CallbackDrawer: React.FC<CallbackDrawerProps> = ({ isOpen, context, onClose }) => {
  const [mode, setMode] = useState<'employer' | 'candidate'>(context.mode || 'employer');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState(context.country || 'Dubai (UAE)');
  const [sector, setSector] = useState(context.sector || 'Oil & Gas');
  const [roleTitle, setRoleTitle] = useState(context.roleTitle || CURRENT_OPENINGS[0].title);
  const [passportStatus, setPassportStatus] = useState('Updated Passport Ready');
  const [comments, setComments] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setMode(context.mode || 'employer');
      if (context.roleTitle) setRoleTitle(context.roleTitle);
      if (context.sector) setSector(context.sector);
      if (context.country) setCountry(context.country);
      setSubmitted(false);
      setCopied(false);
    }
  }, [isOpen, context]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const formattedSummary =
    mode === 'employer'
      ? [
          'AL SKY OVERSEAS — EMPLOYER MANPOWER INQUIRY',
          `Contact Name: ${name}`,
          `Organization: ${company || 'Not specified'}`,
          `Target Market: ${country}`,
          `Industry Sector: ${sector}`,
          `Work Email: ${email}`,
          `Phone / WhatsApp: ${phone}`,
          `Requirements: ${comments || 'Callback requested regarding overseas manpower recruitment.'}`,
        ].join('\n')
      : [
          'AL SKY OVERSEAS — CANDIDATE APPLICATION',
          `Applicant Name: ${name}`,
          `Position Applied: ${roleTitle}`,
          `Mobile / WhatsApp: ${phone}`,
          `Email: ${email || 'Not provided'}`,
          `Passport Status: ${passportStatus}`,
          `Experience & Notes: ${comments || 'Interested in overseas placement.'}`,
        ].join('\n');

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(formattedSummary)}`;
  const mailtoSubject =
    mode === 'employer'
      ? `Manpower Inquiry (${sector} - ${country}) | ${company || name}`
      : `Job Application: ${roleTitle} | ${name}`;
  const mailtoUrl = `mailto:${COMPANY_INFO.emails.primary}?subject=${encodeURIComponent(
    mailtoSubject
  )}&body=${encodeURIComponent(formattedSummary)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="callback-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex justify-end bg-[#0D1B2E]/50 backdrop-blur-[3px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            key="callback-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.34, ease: EASE_DECEL }}
            className="w-full max-w-lg bg-white h-full shadow-2xl flex flex-col border-l border-slate-200 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-[#0D1B2E] text-white px-6 py-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-sky-300">Direct recruitment desk</p>
                <h2 id="drawer-title" className="font-editorial text-2xl font-medium mt-0.5">
                  {mode === 'employer' ? 'Request a consultation' : 'Submit your application'}
                </h2>
                <p className="text-xs text-slate-300 mt-1">
                  Chennai Headquarters &amp; Tiruchirappalli Mobilization Office
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close callback drawer"
                className="w-10 h-10 flex items-center justify-center rounded-[10px] text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mode Switcher */}
            <div className="px-6 pt-4 pb-3 bg-[#F4F6F9] border-b border-slate-200">
              <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-200/70 rounded-[12px]">
                <button
                  type="button"
                  onClick={() => {
                    setMode('employer');
                    setSubmitted(false);
                  }}
                  className={`flex items-center justify-center gap-2 py-2 px-3 rounded-[8px] text-xs font-semibold transition-colors cursor-pointer ${
                    mode === 'employer'
                      ? 'bg-white text-[#1254B5]'
                      : 'text-[#525C6A] hover:text-[#181C22]'
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>International employer</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('candidate');
                    setSubmitted(false);
                  }}
                  className={`flex items-center justify-center gap-2 py-2 px-3 rounded-[8px] text-xs font-semibold transition-colors cursor-pointer ${
                    mode === 'candidate'
                      ? 'bg-white text-[#1254B5]'
                      : 'text-[#525C6A] hover:text-[#181C22]'
                  }`}
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>Candidate</span>
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="cb-name" className="block text-xs font-medium text-[#181C22] mb-1.5">
                        Full name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="cb-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={mode === 'employer' ? 'HR or hiring contact' : 'As shown on passport'}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1254B5] focus:border-[#1254B5]"
                      />
                    </div>

                    <div>
                      <label htmlFor="cb-phone" className="block text-xs font-medium text-[#181C22] mb-1.5">
                        Phone or WhatsApp <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="cb-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+971 / +966 / +91 ..."
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1254B5] focus:border-[#1254B5]"
                      />
                    </div>
                  </div>

                  {mode === 'employer' ? (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="cb-company" className="block text-xs font-medium text-[#181C22] mb-1.5">
                            Organization <span className="text-red-600">*</span>
                          </label>
                          <input
                            id="cb-company"
                            type="text"
                            required
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            placeholder="Company name"
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1254B5]"
                          />
                        </div>
                        <div>
                          <label htmlFor="cb-email" className="block text-xs font-medium text-[#181C22] mb-1.5">
                            Work email <span className="text-red-600">*</span>
                          </label>
                          <input
                            id="cb-email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="hr@company.com"
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1254B5]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="cb-country" className="block text-xs font-medium text-[#181C22] mb-1.5">
                            Destination country
                          </label>
                          <select
                            id="cb-country"
                            value={country}
                            onChange={(e) => setCountry(e.target.value)}
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1254B5]"
                          >
                            {DESTINATION_MARKETS.map((m) => (
                              <option key={m.name} value={m.name}>
                                {m.name}
                              </option>
                            ))}
                            <option value="Other International Destination">Other destination</option>
                          </select>
                        </div>
                        <div>
                          <label htmlFor="cb-sector" className="block text-xs font-medium text-[#181C22] mb-1.5">
                            Industry sector
                          </label>
                          <select
                            id="cb-sector"
                            value={sector}
                            onChange={(e) => setSector(e.target.value)}
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1254B5]"
                          >
                            {SPECIALIZATION_SECTORS.map((s) => (
                              <option key={s.id} value={s.name}>
                                {s.name}
                              </option>
                            ))}
                            <option value="Multi-Sector / General Staffing">Multi-sector staffing</option>
                          </select>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="cb-role" className="block text-xs font-medium text-[#181C22] mb-1.5">
                            Position
                          </label>
                          <select
                            id="cb-role"
                            value={roleTitle}
                            onChange={(e) => setRoleTitle(e.target.value)}
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1254B5]"
                          >
                            {CURRENT_OPENINGS.map((role) => (
                              <option key={role.id} value={role.title}>
                                {role.title} ({role.salary})
                              </option>
                            ))}
                            <option value="General Overseas Registration">General overseas registration</option>
                          </select>
                        </div>
                        <div>
                          <label htmlFor="cb-passport" className="block text-xs font-medium text-[#181C22] mb-1.5">
                            Passport status
                          </label>
                          <select
                            id="cb-passport"
                            value={passportStatus}
                            onChange={(e) => setPassportStatus(e.target.value)}
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1254B5]"
                          >
                            <option value="Updated Passport Ready">Updated passport ready</option>
                            <option value="Passport Renewal In Progress">Renewal in progress</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="cb-cand-email" className="block text-xs font-medium text-[#181C22] mb-1.5">
                          Email address
                        </label>
                        <input
                          id="cb-cand-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="candidate@email.com"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1254B5]"
                        />
                      </div>

                      <div className="p-4 rounded-xl bg-[#F4F6F9] border border-slate-200 space-y-2">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#181C22]">
                          <FileText className="w-3.5 h-3.5 text-[#1254B5]" />
                          <span>Mandatory documents for application</span>
                        </div>
                        <ul className="space-y-1 text-xs text-[#525C6A]">
                          {MANDATORY_DOCUMENTS.map((doc) => (
                            <li key={doc.num}>
                              <strong className="text-[#181C22]">{doc.title}:</strong> {doc.detail}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </>
                  )}

                  <div>
                    <label htmlFor="cb-comments" className="block text-xs font-medium text-[#181C22] mb-1.5">
                      {mode === 'employer' ? 'Role specifications and timeline' : 'Experience and trade notes'}
                    </label>
                    <textarea
                      id="cb-comments"
                      rows={3}
                      value={comments}
                      onChange={(e) => setComments(e.target.value)}
                      placeholder={
                        mode === 'employer'
                          ? 'Share required trades, headcount, city, and mobilization timeline...'
                          : 'Share years of experience, ITI or engineering credentials, and license details...'
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1254B5] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[44px] py-3 px-5 rounded-[10px] bg-[#1254B5] hover:bg-[#0D3E8A] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Prepare inquiry</span>
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, ease: EASE_DECEL }}
                  className="space-y-5 py-2"
                >
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-semibold text-emerald-950">Inquiry ready to send</h3>
                      <p className="text-xs text-emerald-800 mt-1">
                        Send your formatted summary directly to AL SKY Overseas via WhatsApp or email.
                      </p>
                    </div>
                  </div>

                  <div className="bg-[#F4F6F9] border border-slate-200 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-[#525C6A]">Dispatch summary</span>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1254B5] hover:underline cursor-pointer"
                      >
                        {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copied ? 'Copied' : 'Copy text'}</span>
                      </button>
                    </div>
                    <pre className="text-xs text-[#181C22] whitespace-pre-wrap leading-relaxed font-sans">
                      {formattedSummary}
                    </pre>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] py-3 px-4 rounded-[10px] bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                    >
                      <img
                        src="./images/whatsapp-icon.png"
                        alt=""
                        aria-hidden="true"
                        className="w-4 h-4 rounded-[4px] object-cover"
                      />
                      <span>Send via WhatsApp</span>
                    </a>
                    <a
                      href={mailtoUrl}
                      className="min-h-[44px] py-3 px-4 rounded-[10px] bg-[#1254B5] hover:bg-[#0D3E8A] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send via email</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="w-full min-h-[42px] py-2.5 text-xs font-semibold text-[#525C6A] hover:text-[#181C22] border border-slate-200 rounded-[10px] hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    Edit details
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
