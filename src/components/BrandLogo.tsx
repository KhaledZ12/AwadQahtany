import React from 'react';
import { FIRM_INFO, IMAGES } from '../data/lawFirmData';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  className = 'h-14 w-auto',
}) => {
  if (variant === 'light') {
    return (
      <div className="inline-flex items-center justify-center bg-pure-white rounded-md p-2 border border-secondary/60 shadow-sm shrink-0">
        <img
          src={IMAGES.logo}
          alt={`الشعار الرسمي — ${FIRM_INFO.fullName}`}
          className={`object-contain ${className}`}
        />
      </div>
    );
  }

  return (
    <img
      src={IMAGES.logo}
      alt={`الشعار الرسمي — ${FIRM_INFO.fullName}`}
      className={`object-contain shrink-0 ${className}`}
    />
  );
};
