import React from 'react';
import { LegalDocType, PageRoute } from '../types';
import { FIRM_INFO, LEGAL_SERVICES } from '../data/lawFirmData';
import { BrandLogo } from './BrandLogo';
import { SnapchatIcon, TikTokIcon, XIcon } from './SocialIcons';

interface FooterProps {
  onNavigate: (route: PageRoute, servicePreselect?: string) => void;
  onOpenLegalDoc: (doc: LegalDocType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenLegalDoc }) => {
  return (
    <footer className="bg-dark-navy text-on-surface-dark border-t border-secondary">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Column 1: Brand & License */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <BrandLogo variant="light" className="h-16 w-auto" />
            <div className="flex flex-col">
              <span className="font-headline text-title-md text-pure-white">
                {FIRM_INFO.name}
              </span>
              <span className="font-label text-label-md text-gold-light">
                {FIRM_INFO.subtitle}
              </span>
            </div>
          </div>
          <p className="font-body text-body-sm text-on-surface-dark">
            خبرة نظامية وشرعية في خدمة أعمالك. تقديم الخدمات القانونية للأفراد والمنشآت والجمعيات الأهلية بعناية ووضوح.
          </p>
          <span className="font-mono text-mono-md text-gold-light">
            ترخيص المحاماة رقم: {FIRM_INFO.licenseNumber}
          </span>
        </div>

        {/* Column 2: Quick Links */}
        <div className="flex flex-col gap-3 items-start">
          <h3 className="font-headline text-title-md text-pure-white mb-1">روابط سريعة</h3>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-body text-body-sm text-on-surface-dark hover:text-gold-light transition-colors cursor-pointer"
          >
            الرئيسية
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="font-body text-body-sm text-on-surface-dark hover:text-gold-light transition-colors cursor-pointer"
          >
            من نحن
          </button>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="font-body text-body-sm text-on-surface-dark hover:text-gold-light transition-colors cursor-pointer"
          >
            خدماتنا
          </button>
          <button
            type="button"
            onClick={() => onNavigate('articles')}
            className="font-body text-body-sm text-on-surface-dark hover:text-gold-light transition-colors cursor-pointer"
          >
            المقالات القانونية
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="font-body text-body-sm text-on-surface-dark hover:text-gold-light transition-colors cursor-pointer"
          >
            تواصل معنا
          </button>
          <button
            type="button"
            onClick={() => onOpenLegalDoc('privacy')}
            className="font-body text-body-sm text-on-surface-dark hover:text-gold-light transition-colors cursor-pointer"
          >
            سياسة الخصوصية
          </button>
          <button
            type="button"
            onClick={() => onOpenLegalDoc('terms')}
            className="font-body text-body-sm text-on-surface-dark hover:text-gold-light transition-colors cursor-pointer"
          >
            الشروط والأحكام وإخلاء المسؤولية
          </button>
        </div>

        {/* Column 3: Legal Services */}
        <div className="flex flex-col gap-3 items-start">
          <h3 className="font-headline text-title-md text-pure-white mb-1">الخدمات القانونية</h3>
          {LEGAL_SERVICES.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => onNavigate(service.targetRoute)}
              className="font-body text-body-sm text-on-surface-dark hover:text-gold-light transition-colors text-right cursor-pointer"
            >
              {service.title}
            </button>
          ))}
        </div>

        {/* Column 4: Contact Details */}
        <div className="flex flex-col gap-3">
          <h3 className="font-headline text-title-md text-pure-white mb-1">بيانات التواصل</h3>
          <a
            href={FIRM_INFO.phoneHref}
            className="inline-flex items-center gap-2 font-mono text-mono-md text-gold-light hover:text-pure-white transition-colors"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              call
            </span>
            <span dir="ltr">{FIRM_INFO.phoneDisplay}</span>
          </a>
          <a
            href={`mailto:${FIRM_INFO.email}`}
            className="inline-flex items-center gap-2 font-body text-body-sm text-on-surface-dark hover:text-gold-light transition-colors"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              mail
            </span>
            <span dir="ltr">{FIRM_INFO.email}</span>
          </a>
          <p className="inline-flex items-start gap-2 font-body text-body-sm text-on-surface-dark">
            <span className="material-symbols-outlined text-body-md shrink-0 mt-0.5" aria-hidden="true">
              location_on
            </span>
            <span>{FIRM_INFO.address}</span>
          </p>
          <div className="flex flex-wrap gap-2.5 pt-2">
            <a
              href={FIRM_INFO.social.x}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="حساب إكس @awad_law7"
              className="inline-flex items-center gap-2 px-3 py-2 rounded border border-secondary/50 bg-deep-navy text-gold-light hover:bg-secondary hover:text-on-secondary transition-colors duration-state-change font-mono text-label-md"
            >
              <XIcon className="w-4 h-4 shrink-0" />
              <span dir="ltr">@awad_law7</span>
            </a>
            <a
              href={FIRM_INFO.social.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="حساب تيك توك @awad_law"
              className="inline-flex items-center gap-2 px-3 py-2 rounded border border-secondary/50 bg-deep-navy text-gold-light hover:bg-secondary hover:text-on-secondary transition-colors duration-state-change font-mono text-label-md"
            >
              <TikTokIcon className="w-4 h-4 shrink-0" />
              <span dir="ltr">@awad_law</span>
            </a>
            <a
              href={FIRM_INFO.social.snapchat}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="حساب سناب شات @awadilife"
              className="inline-flex items-center gap-2 px-3 py-2 rounded border border-secondary/50 bg-deep-navy text-gold-light hover:bg-secondary hover:text-on-secondary transition-colors duration-state-change font-mono text-label-md"
            >
              <SnapchatIcon className="w-4 h-4 shrink-0" />
              <span dir="ltr">@awadilife</span>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-deep-navy pt-5 pb-24 sm:pb-6 px-4 sm:px-6 text-center">
        <p className="font-body text-body-sm text-on-surface-dark">
          جميع الحقوق محفوظة © {FIRM_INFO.fullName}
        </p>
      </div>
    </footer>
  );
};
