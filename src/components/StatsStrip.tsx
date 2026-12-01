import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';

interface StatItem {
  value: number;
  suffix: string;
  label: string;
  prefix?: string;
}

const STATS: StatItem[] = [
  { value: 12, suffix: '', label: 'Industrial Sectors' },
  { value: 9, suffix: '+', label: 'Recruitment Corridors' },
  { value: 12, suffix: '', label: 'Active Open Roles' },
  { value: 3, suffix: '+', label: 'Years in Operation' },
  { value: 2, suffix: '', label: 'India Offices' },
];

function useCountUp(target: number, duration: number, started: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, started]);
  return count;
}

const StatCounter: React.FC<{
  item: StatItem;
  delay: number;
  started: boolean;
  className?: string;
}> = ({ item, delay, started, className = '' }) => {
  const count = useCountUp(item.value, 1100, started);
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={started ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay }}
      className={`flex flex-col items-center justify-center text-center p-3.5 sm:p-4 lg:p-1 lg:px-4 rounded-xl lg:rounded-none bg-[#F4F6F9]/80 lg:bg-transparent ${className}`}
    >
      <div className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#1254B5] tabular-nums leading-none tracking-tight">
        {item.prefix || ''}
        {count}
        {item.suffix}
      </div>
      <div className="mt-1.5 text-[11px] sm:text-xs font-medium text-[#525C6A] uppercase tracking-wider">
        {item.label}
      </div>
    </motion.div>
  );
};

export const StatsStrip: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <div ref={ref} className="bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6 lg:py-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-0 lg:divide-x lg:divide-slate-200/80">
          {STATS.map((stat, i) => (
            <StatCounter
              key={stat.label}
              item={stat}
              delay={i * 0.08}
              started={inView}
              className={
                i === STATS.length - 1 ? 'col-span-2 sm:col-span-3 lg:col-span-1' : ''
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
};
