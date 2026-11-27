import React, { useState, useRef, useEffect } from 'react';
import { PageRoute, ServiceRoute } from '../types';
import { FIRM_INFO, LEGAL_SERVICES } from '../data/lawFirmData';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, servicePreselect?: string) => void;
}

const SERVICE_ROUTES: ServiceRoute[] = [
  'service-litigation',
  'service-contracts',
  'service-consultations',
  'service-governance',
  'service-zakat-finance',
  'service-enforcement',
];

export const Header: React.FC<HeaderProps> = ({ currentRoute, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNav = (route: PageRoute) => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    onNavigate(route);
  };

  const isServicesActive =
    currentRoute === 'services' ||
    SERVICE_ROUTES.includes(currentRoute as ServiceRoute);

  const isArticlesActive =
    currentRoute === 'articles' || currentRoute === 'article-detail';

  return (
    <header className="sticky top-0 z-40 bg-pure-white border-b border-outline-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3 sm:gap-6">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2 sm:gap-3 text-right cursor-pointer focus-visible:outline-2 focus-visible:outline-secondary rounded min-w-0"
        >
          <BrandLogo variant="dark" className="h-11 sm:h-14 w-auto shrink-0" />
          <div className="flex flex-col min-w-0">
            <span className="font-headline text-body-sm sm:text-label-lg font-bold text-deep-navy truncate">
              {FIRM_INFO.name}
            </span>
            <span className="hidden sm:block font-label text-label-md text-gold-text truncate">
              {FIRM_INFO.subtitle}
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav aria-label="التنقل الرئيسي" className="hidden lg:flex items-center gap-8">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className={`font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
              currentRoute === 'home'
                ? 'text-gold-text border-b-2 border-secondary pb-1'
                : 'text-deep-navy hover:text-gold-text'
            }`}
          >
            الرئيسية
          </button>

          <button
            type="button"
            onClick={() => handleNav('about')}
            className={`font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
              currentRoute === 'about'
                ? 'text-gold-text border-b-2 border-secondary pb-1'
                : 'text-deep-navy hover:text-gold-text'
            }`}
          >
            من نحن
          </button>

          <div
            className="relative"
            ref={dropdownRef}
            onMouseEnter={() => setServicesDropdownOpen(true)}
            onMouseLeave={() => setServicesDropdownOpen(false)}
          >
            <div className="inline-flex items-center gap-1">
              <button
                type="button"
                onClick={() => handleNav('services')}
                className={`inline-flex items-center gap-1 font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                  isServicesActive
                    ? 'text-gold-text border-b-2 border-secondary pb-1'
                    : 'text-deep-navy hover:text-gold-text'
                }`}
              >
                <span>خدماتنا</span>
              </button>
              <button
                type="button"
                aria-label="قائمة الخدمات الفرعية"
                aria-expanded={servicesDropdownOpen}
                onClick={() => setServicesDropdownOpen((prev) => !prev)}
                className={`inline-flex items-center transition-colors duration-state-change cursor-pointer ${
                  isServicesActive
                    ? 'text-gold-text'
                    : 'text-deep-navy hover:text-gold-text'
                }`}
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  expand_more
                </span>
              </button>
            </div>

            {servicesDropdownOpen && (
              <div className="absolute right-0 top-full pt-2 w-72 z-50">
                <div className="bg-pure-white border border-outline-subtle rounded-md shadow-lg py-2 flex flex-col">
                  <button
                    type="button"
                    onClick={() => handleNav('services')}
                    className={`px-4 py-2.5 text-right font-label text-body-sm border-b border-outline-subtle transition-colors cursor-pointer ${
                      currentRoute === 'services'
                        ? 'bg-surface text-gold-text font-semibold'
                        : 'text-deep-navy hover:bg-surface hover:text-gold-text'
                    }`}
                  >
                    كافة الخدمات القانونية
                  </button>
                  {LEGAL_SERVICES.map((service) => (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => handleNav(service.targetRoute)}
                      className={`px-4 py-2.5 text-right font-label text-body-sm transition-colors cursor-pointer ${
                        currentRoute === service.targetRoute
                          ? 'bg-surface text-gold-text font-semibold'
                          : 'text-deep-navy hover:bg-surface hover:text-gold-text'
                      }`}
                    >
                      {service.title}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleNav('articles')}
            className={`font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
              isArticlesActive
                ? 'text-gold-text border-b-2 border-secondary pb-1'
                : 'text-deep-navy hover:text-gold-text'
            }`}
          >
            المقالات القانونية
          </button>

          <button
            type="button"
            onClick={() => handleNav('contact')}
            className={`font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
              currentRoute === 'contact'
                ? 'text-gold-text border-b-2 border-secondary pb-1'
                : 'text-deep-navy hover:text-gold-text'
            }`}
          >
            تواصل معنا
          </button>
        </nav>

        {/* Header CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {currentRoute === 'contact' ? (
            <a
              href={FIRM_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 sm:px-5 sm:py-2.5 rounded bg-secondary text-on-secondary font-label text-label-md sm:text-label-lg hover:bg-gold-light transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <span className="sm:hidden">اتصل الآن</span>
              <span className="hidden sm:inline">اتصل: {FIRM_INFO.phoneDisplay}</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 sm:px-6 sm:py-3 rounded bg-secondary text-on-secondary font-label text-label-md sm:text-label-lg hover:bg-gold-light transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>احجز استشارتك</span>
            </button>
          )}

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-outline-subtle text-deep-navy cursor-pointer hover:bg-surface"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-pure-white border-t border-outline-subtle px-6 py-4 flex flex-col gap-1 max-h-[75vh] overflow-y-auto">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className={`py-2.5 px-3 rounded text-right font-label text-label-lg ${
              currentRoute === 'home'
                ? 'bg-surface text-gold-text'
                : 'text-deep-navy hover:bg-surface'
            }`}
          >
            الرئيسية
          </button>
          <button
            type="button"
            onClick={() => handleNav('about')}
            className={`py-2.5 px-3 rounded text-right font-label text-label-lg ${
              currentRoute === 'about'
                ? 'bg-surface text-gold-text'
                : 'text-deep-navy hover:bg-surface'
            }`}
          >
            من نحن
          </button>
          <button
            type="button"
            onClick={() => handleNav('services')}
            className={`py-2.5 px-3 rounded text-right font-label text-label-lg ${
              currentRoute === 'services'
                ? 'bg-surface text-gold-text'
                : 'text-deep-navy hover:bg-surface'
            }`}
          >
            خدماتنا القانونية
          </button>
          {LEGAL_SERVICES.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => handleNav(service.targetRoute)}
              className={`py-2 px-6 rounded text-right font-label text-body-sm ${
                currentRoute === service.targetRoute
                  ? 'bg-surface text-gold-text'
                  : 'text-muted-text hover:bg-surface'
              }`}
            >
              — {service.title}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleNav('articles')}
            className={`py-2.5 px-3 rounded text-right font-label text-label-lg ${
              isArticlesActive
                ? 'bg-surface text-gold-text'
                : 'text-deep-navy hover:bg-surface'
            }`}
          >
            المقالات القانونية
          </button>
          <button
            type="button"
            onClick={() => handleNav('contact')}
            className={`py-2.5 px-3 rounded text-right font-label text-label-lg ${
              currentRoute === 'contact'
                ? 'bg-surface text-gold-text'
                : 'text-deep-navy hover:bg-surface'
            }`}
          >
            تواصل معنا
          </button>
        </div>
      )}
    </header>
  );
};
