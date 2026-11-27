import React from 'react';
import { PageRoute } from '../types';
import { IMAGES, LEGAL_SERVICES } from '../data/lawFirmData';
import { SafeImage } from '../components/SafeImage';

interface ServicesPageProps {
  onNavigate: (route: PageRoute, servicePreselect?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  return (
    <>
      {/* Page Banner with Architectural Visual */}
      <section className="relative bg-dark-navy text-on-surface-dark py-20 lg:py-24 border-b border-secondary overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={IMAGES.courthouseArchitecture}
            alt="الخدمات والممارسات القانونية في مكتب المحامي عوض القحطاني"
            className="w-full h-full object-cover opacity-20"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-l from-dark-navy/95 via-dark-navy/85 to-dark-navy/75" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 flex flex-col gap-4">
          <nav aria-label="مسار التنقل" className="flex items-center gap-2 font-label text-label-md text-gold-light">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-pure-white cursor-pointer"
            >
              الرئيسية
            </button>
            <span aria-hidden="true">/</span>
            <span>خدماتنا القانونية</span>
          </nav>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-pure-white">
            الخدمات والممارسات القانونية
          </h1>
          <p className="font-body text-body-lg text-on-surface-dark max-w-2xl leading-relaxed">
            ستة مسارات قانونية متخصصة في الترافع وصياغة العقود والاستشارات النظامية وحوكمة الجمعيات الأهلية والزكاة والتمويل الإسلامي والتحصيل والتنفيذ، لخدمة الأفراد والمنشآت في المملكة العربية السعودية.
          </p>
        </div>
      </section>

      {/* Six Detailed Service Cards */}
      <section className="bg-surface py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {LEGAL_SERVICES.map((service) => (
            <article
              key={service.id}
              onClick={() => onNavigate(service.targetRoute)}
              className="bg-pure-white border border-outline-subtle rounded-md overflow-hidden flex flex-col justify-between hover:border-secondary transition-colors duration-state-change cursor-pointer group"
            >
              <div>
                <div className="relative h-60 overflow-hidden bg-deep-navy">
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt}
                    className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-surface-enter"
                  />
                </div>
                <div className="p-8 flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-gold-text text-headline-sm" aria-hidden="true">
                      {service.icon}
                    </span>
                    <h2 className="font-headline text-headline-sm text-deep-navy group-hover:text-gold-text transition-colors">
                      {service.title}
                    </h2>
                  </div>
                  <p className="font-body text-body-md text-muted-text leading-relaxed">
                    {service.detailedDesc}
                  </p>
                  <ul className="flex flex-col gap-2 pt-3 border-t border-outline-subtle">
                    {service.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 font-body text-body-sm text-dark-text"
                      >
                        <span className="material-symbols-outlined text-gold-text text-body-md shrink-0 mt-0.5" aria-hidden="true">
                          check
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="px-8 pb-8 pt-4 border-t border-outline-subtle flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onNavigate(service.targetRoute);
                  }}
                  className="inline-flex items-center gap-2 font-label text-label-lg text-deep-navy group-hover:text-gold-text transition-colors cursor-pointer"
                >
                  <span>{service.ctaLabel}</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_back
                  </span>
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onNavigate('contact', service.selectValue);
                  }}
                  className="font-label text-label-md text-gold-text hover:text-deep-navy transition-colors cursor-pointer"
                >
                  طلب هذه الخدمة
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Consultation Guidance Split */}
      <section className="bg-pure-white py-16 lg:py-20 border-t border-outline-subtle">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="font-label text-label-md text-gold-text">اختيار المسار المناسب</span>
            <h2 className="font-headline text-headline-md text-deep-navy">
              هل تحتاج إلى استشارة وقائية أم إلى تمثيل في نزاع قائم؟
            </h2>
            <p className="font-body text-body-md text-muted-text leading-relaxed">
              في كثير من المعاملات، تتداخل الحاجة بين مراجعة عقد قائم وطلب استشارة حول التحصيل أو الاستعداد للترافع. لذلك نبدأ بجلسة فحص أولية لمستنداتك لتحديد الخدمة الأنسب وتوضيح نطاق العمل بوضوح تام قبل الشروع في أي إجراء.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded bg-surface border border-outline-subtle flex flex-col gap-1.5">
                <h3 className="font-headline text-title-md text-deep-navy">المسار الوقائي</h3>
                <p className="font-body text-body-sm text-muted-text">
                  للعقود الجديدة، والشراكات، ولوائح الجمعيات قبل التوقيع والالتزام.
                </p>
              </div>
              <div className="p-4 rounded bg-surface border border-outline-subtle flex flex-col gap-1.5">
                <h3 className="font-headline text-title-md text-deep-navy">المسار الإجرائي والتنفيذي</h3>
                <p className="font-body text-body-sm text-muted-text">
                  للقضايا المنظورة، والسندات التنفيذية، ومنازعات التحصيل والتنفيذ.
                </p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-md overflow-hidden border border-outline-subtle">
              <SafeImage
                src={IMAGES.legalResearch}
                alt="مراجع نظامية ووثائق لدراسة الاحتياجات القانونية في مكتب المحامي عوض القحطاني"
                className="w-full h-80 object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Consultation CTA */}
      <section className="bg-deep-navy text-on-surface-dark py-16">
        <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-6">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white">
            هل تحتاج إلى تحديد الخدمة الأنسب لحالتك؟
          </h2>
          <p className="font-body text-body-lg text-on-surface-dark">
            تواصل معنا الآن لعرض موضوعك القانوني والحصول على توجيه أولي واضح حول الإجراء المناسب.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded bg-secondary text-on-secondary font-label text-label-lg hover:bg-gold-light transition-colors duration-state-change cursor-pointer"
          >
            <span>احجز استشارتك الآن</span>
          </button>
        </div>
      </section>
    </>
  );
};
