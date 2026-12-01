import React from 'react';

interface AlSkyLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export const AlSkyLogo: React.FC<AlSkyLogoProps> = ({ variant = 'light', className = '' }) => {
  const isDark = variant === 'dark';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div
        className={`shrink-0 flex items-center justify-center ${
          isDark ? 'bg-white rounded-[10px] px-2.5 py-1.5' : ''
        }`}
      >
        <img
          src="./images/alsky-logo.png"
          alt="AL SKY Overseas Recruitment Consultants logo"
          className={isDark ? 'h-8 w-auto object-contain' : 'h-9 sm:h-10 w-auto object-contain'}
        />
      </div>
      <div className="flex flex-col leading-tight">
        <span
          className={`text-[15px] sm:text-base font-semibold tracking-tight ${
            isDark ? 'text-white' : 'text-[#181C22]'
          }`}
        >
          AL SKY Overseas
        </span>
        <span
          className={`text-[11px] font-medium ${
            isDark ? 'text-slate-300' : 'text-[#525C6A]'
          }`}
        >
          Recruitment Consultants
        </span>
      </div>
    </div>
  );
};
