import React from 'react';
import { FIRM_INFO } from '../data/lawFirmData';
import { WhatsAppIcon } from './SocialIcons';

export const FloatingActions: React.FC = () => {
  return (
    <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-50 flex flex-col gap-2.5 sm:gap-3">
      <a
        href={FIRM_INFO.whatsappBase}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل عبر واتساب"
        className="inline-flex items-center justify-center gap-2 w-12 h-12 sm:w-auto sm:h-auto sm:px-4 sm:py-3 rounded-full bg-secondary text-on-secondary shadow-md hover:bg-gold-light transition-colors duration-state-change font-label text-label-md"
      >
        <WhatsAppIcon className="w-5 h-5 shrink-0" />
        <span className="hidden sm:inline">واتساب</span>
      </a>
      <a
        href={FIRM_INFO.phoneHref}
        aria-label="اتصال هاتفي مباشر"
        className="inline-flex items-center justify-center gap-2 w-12 h-12 sm:w-auto sm:h-auto sm:px-4 sm:py-3 rounded-full bg-deep-navy text-pure-white border border-secondary shadow-md hover:bg-dark-navy transition-colors duration-state-change font-label text-label-md"
      >
        <span className="material-symbols-outlined text-title-md text-gold-light" aria-hidden="true">
          call
        </span>
        <span className="hidden sm:inline">اتصل بنا</span>
      </a>
    </div>
  );
};
