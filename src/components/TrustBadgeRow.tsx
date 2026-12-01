import React from 'react';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { ShieldCheck, FileCheck2, Stamp, HeartHandshake } from 'lucide-react';

const BADGES = [
  {
    icon: ShieldCheck,
    title: 'Trade-Tested',
    desc: 'Practical skill evaluation at our NSDC-aligned assessment centres in Chennai & Trichy',
  },
  {
    icon: FileCheck2,
    title: 'Document-Verified',
    desc: 'Full background, credential, and police clearance check prior to mobilization',
  },
  {
    icon: Stamp,
    title: 'Embassy-Stamped',
    desc: 'End-to-end visa facilitation, medical, and official embassy attestation support',
  },
  {
    icon: HeartHandshake,
    title: 'Safe Arrival Guaranteed',
    desc: 'Candidate welfare tracked from departure gate to employer onboarding confirmation',
  },
];

export const TrustBadgeRow: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <div ref={ref} className="bg-[#F4F6F9] border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BADGES.map((badge, i) => {
            const Icon = badge.icon;
            return (
              <motion.div
                key={badge.title}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
                className="flex items-start gap-3 p-4 bg-white rounded-xl border border-slate-200/80"
              >
                <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-[#1254B5]/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-[#1254B5]" />
                </div>
                <div className="space-y-0.5">
                  <div className="text-sm font-semibold text-[#181C22]">{badge.title}</div>
                  <div className="text-xs text-[#525C6A] leading-relaxed">{badge.desc}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
