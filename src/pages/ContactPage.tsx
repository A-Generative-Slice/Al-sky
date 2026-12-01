import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  Send,
  CheckCircle2,
  Copy,
  Check,
  Building2,
} from 'lucide-react';
import { motion } from 'motion/react';
import { COMPANY_INFO, DESTINATION_MARKETS, SPECIALIZATION_SECTORS } from '../data/alskyData';
import { EASE_DECEL } from '../components/MotionPrimitives';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState('Employer Manpower Inquiry');
  const [market, setMarket] = useState('Dubai (UAE)');
  const [sector, setSector] = useState('Oil & Gas');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const chennai = COMPANY_INFO.offices[0];
  const trichy = COMPANY_INFO.offices[1];

  const preparedText = [
    'AL SKY OVERSEAS — CONTACT INQUIRY',
    `Inquiry Type: ${inquiryType}`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone / WhatsApp: ${phone}`,
    `Target Market: ${market}`,
    `Sector: ${sector}`,
    `Subject: ${subject || 'Recruitment Consultation'}`,
    `Message: ${message}`,
  ].join('\n');

  const whatsappHref = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    preparedText
  )}`;
  const mailtoHref = `mailto:${COMPANY_INFO.emails.primary}?subject=${encodeURIComponent(
    subject || `${inquiryType} - ${name}`
  )}&body=${encodeURIComponent(preparedText)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(preparedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      {/* 1. Header */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-10">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-medium text-[#1254B5]">Contact &amp; India offices</p>
            <h1 className="font-editorial text-3xl sm:text-5xl font-medium text-[#181C22] leading-[1.1] text-balance">
              Speak directly with our Chennai and Tiruchirappalli desks
            </h1>
            <p className="text-base text-[#525C6A] leading-relaxed max-w-[60ch]">
              Reach our Corporate Office in Chennai or our Branch Office in Tiruchirappalli directly
              by phone, email, or WhatsApp for international employer mandates and candidate inquiries.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Dual Office Directory Cards */}
      <section className="bg-[#F4F6F9] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Chennai Corporate Office */}
            <div className="bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="px-3 py-1 rounded-md bg-[#1254B5]/10 text-[#1254B5] text-xs font-semibold">
                    {chennai.badge}
                  </span>
                  <Building2 className="w-5 h-5 text-[#1254B5]" />
                </div>
                <h2 className="font-editorial text-2xl font-medium text-[#181C22]">
                  {chennai.city}
                </h2>
                <div className="space-y-3 text-sm text-[#525C6A]">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#1254B5] shrink-0 mt-1" />
                    <p className="leading-relaxed text-[#181C22]">{chennai.address}</p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-[#1254B5] shrink-0 mt-1" />
                    <div className="space-y-1 text-xs sm:text-sm tabular-nums">
                      <div>
                        <span className="text-[#525C6A] mr-2">Mobile / WhatsApp:</span>
                        <a
                          href={`tel:${COMPANY_INFO.primaryPhoneHref}`}
                          className="font-semibold text-[#181C22] hover:text-[#1254B5]"
                        >
                          {COMPANY_INFO.primaryPhone}
                        </a>
                      </div>
                      <div>
                        <span className="text-[#525C6A] mr-2">Mobile:</span>
                        <a
                          href={`tel:${COMPANY_INFO.tertiaryPhoneHref}`}
                          className="font-semibold text-[#181C22] hover:text-[#1254B5]"
                        >
                          {COMPANY_INFO.tertiaryPhone}
                        </a>
                      </div>
                      <div>
                        <span className="text-[#525C6A] mr-2">Landline:</span>
                        <a
                          href="tel:04416994551"
                          className="font-semibold text-[#181C22] hover:text-[#1254B5]"
                        >
                          {COMPANY_INFO.landline}
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Mail className="w-4 h-4 text-[#1254B5] shrink-0 mt-1" />
                    <div className="space-y-1 text-xs sm:text-sm">
                      <div>
                        <a
                          href={`mailto:${COMPANY_INFO.emails.primary}`}
                          className="text-[#1254B5] font-semibold hover:underline"
                        >
                          {COMPANY_INFO.emails.primary}
                        </a>
                      </div>
                      <div>
                        <a
                          href={`mailto:${COMPANY_INFO.emails.secondary}`}
                          className="text-[#525C6A] hover:text-[#1254B5]"
                        >
                          {COMPANY_INFO.emails.secondary}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200/70 flex flex-wrap gap-2.5">
                <a
                  href={`tel:${COMPANY_INFO.primaryPhoneHref}`}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-[10px] bg-[#1254B5] hover:bg-[#0D3E8A] text-white text-xs font-semibold transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Chennai HQ</span>
                </a>
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-[10px] bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
                >
                  <img
                    src="./images/whatsapp-icon.png"
                    alt=""
                    aria-hidden="true"
                    className="w-4 h-4 rounded-[4px] object-cover"
                  />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={chennai.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-[10px] border border-slate-300 bg-white hover:bg-slate-50 text-[#181C22] text-xs font-semibold transition-colors"
                >
                  <span>Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Tiruchirappalli Branch Office */}
            <div className="bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="px-3 py-1 rounded-md bg-slate-100 text-[#181C22] text-xs font-semibold">
                    {trichy.badge}
                  </span>
                  <Building2 className="w-5 h-5 text-[#181C22]" />
                </div>
                <h2 className="font-editorial text-2xl font-medium text-[#181C22]">
                  {trichy.city}
                </h2>
                <div className="space-y-3 text-sm text-[#525C6A]">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#1254B5] shrink-0 mt-1" />
                    <p className="leading-relaxed text-[#181C22]">{trichy.address}</p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-[#1254B5] shrink-0 mt-1" />
                    <div className="space-y-1 text-xs sm:text-sm tabular-nums">
                      <div>
                        <span className="text-[#525C6A] mr-2">Branch Mobile:</span>
                        <a
                          href={`tel:${COMPANY_INFO.secondaryPhoneHref}`}
                          className="font-semibold text-[#181C22] hover:text-[#1254B5]"
                        >
                          {COMPANY_INFO.secondaryPhone}
                        </a>
                      </div>
                      <div>
                        <span className="text-[#525C6A] mr-2">Central Desk:</span>
                        <a
                          href={`tel:${COMPANY_INFO.primaryPhoneHref}`}
                          className="font-semibold text-[#181C22] hover:text-[#1254B5]"
                        >
                          {COMPANY_INFO.primaryPhone}
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Mail className="w-4 h-4 text-[#1254B5] shrink-0 mt-1" />
                    <div className="space-y-1 text-xs sm:text-sm">
                      <div>
                        <a
                          href={`mailto:${COMPANY_INFO.emails.recruitment}`}
                          className="text-[#1254B5] font-semibold hover:underline"
                        >
                          {COMPANY_INFO.emails.recruitment}
                        </a>
                      </div>
                      <div>
                        <a
                          href={`mailto:${COMPANY_INFO.emails.primary}`}
                          className="text-[#525C6A] hover:text-[#1254B5]"
                        >
                          {COMPANY_INFO.emails.primary}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200/70 flex flex-wrap gap-2.5">
                <a
                  href={`tel:${COMPANY_INFO.secondaryPhoneHref}`}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-[10px] bg-[#0D1B2E] hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Trichy branch</span>
                </a>
                <a
                  href={trichy.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-[10px] border border-slate-300 bg-white hover:bg-slate-50 text-[#181C22] text-xs font-semibold transition-colors"
                >
                  <span>Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Inquiry Form & Madhavaram Location Schematic */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Inquiry Form */}
            <div className="lg:col-span-7 bg-[#F4F6F9] border border-slate-200/80 rounded-2xl p-6 sm:p-8">
              <div className="mb-6">
                <p className="text-sm font-medium text-[#1254B5] mb-1">Send a message</p>
                <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#181C22]">
                  Direct recruitment &amp; client inquiry form
                </h2>
                <p className="text-xs sm:text-sm text-[#525C6A] mt-1">
                  Required fields are marked <span className="text-red-600 font-semibold">*</span>.
                </p>
              </div>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="c-name" className="block text-xs font-medium text-[#181C22] mb-1.5">
                        Your name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#1254B5]"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-email" className="block text-xs font-medium text-[#181C22] mb-1.5">
                        Email <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#1254B5]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="c-phone" className="block text-xs font-medium text-[#181C22] mb-1.5">
                        Phone or WhatsApp <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+971 / +966 / +91 ..."
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#1254B5]"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-type" className="block text-xs font-medium text-[#181C22] mb-1.5">
                        Inquiry category
                      </label>
                      <select
                        id="c-type"
                        value={inquiryType}
                        onChange={(e) => setInquiryType(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#1254B5]"
                      >
                        <option value="Employer Manpower Inquiry">Employer Manpower Inquiry</option>
                        <option value="Candidate Job Application">Candidate Job Application</option>
                        <option value="Trade Testing & Mobilization">Trade Testing &amp; Mobilization</option>
                        <option value="General Corporate Inquiry">General Corporate Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="c-market" className="block text-xs font-medium text-[#181C22] mb-1.5">
                        Destination country
                      </label>
                      <select
                        id="c-market"
                        value={market}
                        onChange={(e) => setMarket(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#1254B5]"
                      >
                        {DESTINATION_MARKETS.map((m) => (
                          <option key={m.name} value={m.name}>
                            {m.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="c-sector" className="block text-xs font-medium text-[#181C22] mb-1.5">
                        Industry sector
                      </label>
                      <select
                        id="c-sector"
                        value={sector}
                        onChange={(e) => setSector(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#1254B5]"
                      >
                        {SPECIALIZATION_SECTORS.map((s) => (
                          <option key={s.id} value={s.name}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-subject" className="block text-xs font-medium text-[#181C22] mb-1.5">
                      Subject
                    </label>
                    <input
                      id="c-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Brief subject (e.g. MEP Technicians for Dubai project)"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#1254B5]"
                    />
                  </div>

                  <div>
                    <label htmlFor="c-message" className="block text-xs font-medium text-[#181C22] mb-1.5">
                      Message <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="c-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe required roles, headcount, target timeline, or candidate qualifications..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#1254B5] resize-none"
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
                  className="space-y-4"
                >
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-semibold text-emerald-950">Inquiry prepared</h3>
                      <p className="text-xs text-emerald-800 mt-1">
                        Choose email or WhatsApp below to send your formatted message directly to
                        AL SKY Overseas.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-[#525C6A]">Message preview</span>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1254B5] hover:underline cursor-pointer"
                      >
                        {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copied ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                    <pre className="text-xs text-[#181C22] whitespace-pre-wrap leading-relaxed font-sans">
                      {preparedText}
                    </pre>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <a
                      href={mailtoHref}
                      className="min-h-[44px] py-3 px-4 rounded-[10px] bg-[#1254B5] hover:bg-[#0D3E8A] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send via email</span>
                    </a>
                    <a
                      href={whatsappHref}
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
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="w-full min-h-[42px] py-2.5 text-xs font-semibold text-[#525C6A] hover:text-[#181C22] border border-slate-200 rounded-[10px] bg-white cursor-pointer"
                  >
                    Edit message
                  </button>
                </motion.div>
              )}
            </div>

            {/* Chennai Schematic Map & Direct Contact Directory */}
            <div className="lg:col-span-5 space-y-6">
              <div className="border border-slate-200 rounded-2xl overflow-hidden bg-[#F4F6F9]">
                <div className="px-5 py-4 bg-white border-b border-slate-200 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-medium text-[#525C6A]">Corporate office</div>
                    <h3 className="text-base font-semibold text-[#181C22]">Madhavaram, Chennai</h3>
                  </div>
                  <span className="text-xs text-[#525C6A] tabular-nums">13.1583° N, 80.2287° E</span>
                </div>

                <div className="relative w-full h-64 bg-[#F4F6F9] overflow-hidden flex items-center justify-center p-5">
                  <svg
                    viewBox="0 0 420 220"
                    className="w-full h-full"
                    role="img"
                    aria-label="Schematic map of Madhavaram Bus Station and Ring Road Housing Sector, Chennai"
                  >
                    <path
                      d="M 20 155 Q 190 140 400 120"
                      stroke="#CBD5E1"
                      strokeWidth="14"
                      fill="none"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 20 155 Q 190 140 400 120"
                      stroke="#FFFFFF"
                      strokeWidth="6"
                      fill="none"
                      strokeDasharray="8 6"
                    />
                    <path
                      d="M 185 18 L 210 205"
                      stroke="#CBD5E1"
                      strokeWidth="11"
                      fill="none"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 85 55 L 345 55"
                      stroke="#E2E8F0"
                      strokeWidth="7"
                      fill="none"
                      strokeLinecap="round"
                    />

                    <text x="242" y="114" fill="#475569" fontSize="9.5" fontWeight="600">
                      INNER RING ROAD
                    </text>
                    <text x="218" y="45" fill="#64748B" fontSize="9">
                      MADHAVARAM BUS STATION
                    </text>

                    <rect
                      x="174"
                      y="44"
                      width="24"
                      height="22"
                      rx="4"
                      fill="#FFFFFF"
                      stroke="#94A3B8"
                      strokeWidth="1.5"
                    />
                    <text
                      x="186"
                      y="58"
                      textAnchor="middle"
                      fill="#181C22"
                      fontSize="9"
                      fontWeight="600"
                    >
                      BUS
                    </text>

                    <circle cx="204" cy="116" r="24" fill="#1254B5" fillOpacity="0.14" />
                    <circle cx="204" cy="116" r="11" fill="#1254B5" stroke="#FFFFFF" strokeWidth="3" />
                    <rect x="222" y="96" width="166" height="40" rx="8" fill="#0D1B2E" />
                    <text x="232" y="113" fill="#FFFFFF" fontSize="10" fontWeight="600">
                      AL SKY Corporate Office
                    </text>
                    <text x="232" y="127" fill="#94A3B8" fontSize="8.5">
                      280, Ring Rd Housing Sector
                    </text>
                  </svg>
                </div>

                <div className="p-4 bg-white border-t border-slate-200 flex items-center justify-between text-xs">
                  <span className="text-[#525C6A]">Near Madhavaram Bus Station, Ring Road</span>
                  <a
                    href={chennai.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#1254B5] hover:underline shrink-0"
                  >
                    <span>Open directions</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="bg-[#0D1B2E] text-white rounded-2xl p-6 space-y-4">
                <h3 className="text-base font-semibold">Official contact directory</h3>
                <div className="space-y-3 text-xs">
                  <div>
                    <div className="text-slate-400 font-medium mb-1">Phone &amp; WhatsApp lines</div>
                    <div className="text-slate-200 space-y-1 tabular-nums">
                      <div>+91 96299 34959 (Mobile / WhatsApp)</div>
                      <div>+91 94426 08060 (Branch Mobile)</div>
                      <div>+91 87549 54015 (Mobile)</div>
                      <div>0441-6994551 (Office Landline)</div>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-white/10">
                    <div className="text-slate-400 font-medium mb-1">Official emails</div>
                    <div className="text-slate-200 space-y-1">
                      <div>{COMPANY_INFO.emails.primary}</div>
                      <div>{COMPANY_INFO.emails.secondary}</div>
                      <div>{COMPANY_INFO.emails.recruitment}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
