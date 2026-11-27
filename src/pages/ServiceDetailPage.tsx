import React, { useEffect, useState } from 'react';
import { PageRoute, ServiceDetailData } from '../types';
import { FIRM_INFO, LEGAL_SERVICES } from '../data/lawFirmData';
import { SafeImage } from '../components/SafeImage';
import { WhatsAppIcon } from '../components/SocialIcons';

interface ServiceDetailPageProps {
  service: ServiceDetailData;
  onNavigate: (route: PageRoute, servicePreselect?: string) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  service,
  onNavigate,
}) => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    service.faqs[0]?.id ?? null
  );

  useEffect(() => {
    setOpenFaqId(service.faqs[0]?.id ?? null);
  }, [service]);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const otherServices = LEGAL_SERVICES.filter(
    (item) => item.targetRoute !== service.route
  );

  return (
    <>
      {/* 1. Detailed Introduction / Hero */}
      <section className="bg-dark-navy text-on-surface-dark py-16 lg:py-24 border-b border-secondary">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <nav
              aria-label="مسار التنقل"
              className="flex flex-wrap items-center gap-2 font-label text-label-md text-gold-light"
            >
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="hover:text-pure-white cursor-pointer"
              >
                الرئيسية
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="hover:text-pure-white cursor-pointer"
              >
                خدماتنا القانونية
              </button>
              <span aria-hidden="true">/</span>
              <span>{service.breadcrumbLabel}</span>
            </nav>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-pure-white text-balance">
              {service.heroTitle}
            </h1>
            <p className="font-body text-body-lg text-on-surface-dark text-pretty leading-relaxed">
              {service.heroSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('contact', service.selectValue)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-secondary text-on-secondary font-label text-label-lg hover:bg-gold-light transition-colors duration-state-change whitespace-nowrap cursor-pointer"
              >
                <span>اطلب الخدمة الآن</span>
              </button>
              <a
                href={FIRM_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded border border-secondary text-pure-white font-label text-label-lg hover:bg-deep-navy transition-colors duration-state-change whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  call
                </span>
                <span>{FIRM_INFO.phoneDisplay}</span>
              </a>
              <a
                href={service.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded border border-outline-subtle/40 text-pure-white font-label text-label-lg hover:border-secondary transition-colors duration-state-change whitespace-nowrap"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>واتساب مباشر</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-md overflow-hidden border border-secondary">
              <SafeImage
                src={service.heroImage}
                alt={service.heroImageAlt}
                className="w-full h-80 lg:h-96 object-cover object-center"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Nature and Scope of the Service */}
      <section className="bg-pure-white py-16 lg:py-24 border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <span className="font-label text-label-md text-gold-text">طبيعة الخدمة ونطاقها</span>
            <h2 className="font-headline text-headline-md md:text-headline-lg text-deep-navy text-balance">
              {service.scopeTitle}
            </h2>
            {service.scopeParagraphs.map((para, idx) => (
              <p
                key={idx}
                className="font-body text-body-md text-dark-text text-pretty leading-relaxed"
              >
                {para}
              </p>
            ))}
            <div className="pt-2">
              <h3 className="font-headline text-title-md text-deep-navy mb-3">
                أبرز المجالات المشمولة ضمن هذه الخدمة:
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.scopeAreas.map((area, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded bg-surface border border-outline-subtle"
                  >
                    <span className="material-symbols-outlined text-gold-text text-title-md shrink-0 mt-0.5" aria-hidden="true">
                      check_circle
                    </span>
                    <span className="font-body text-body-sm text-dark-text leading-relaxed">
                      {area}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-md overflow-hidden border border-outline-subtle shadow-sm">
              <SafeImage
                src={service.scopeImage}
                alt={service.scopeImageAlt}
                className="w-full h-80 lg:h-[420px] object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Why the Service Is Important */}
      <section className="bg-surface py-16 lg:py-20 border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-label text-label-md text-gold-text">القيمة النظامية</span>
            <h2 className="font-headline text-headline-md text-deep-navy">
              {service.whyMattersTitle}
            </h2>
            <p className="font-body text-body-md text-muted-text leading-relaxed">
              {service.whyMattersIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.whyMattersPoints.map((point) => (
              <div
                key={point.title}
                className="p-6 rounded-md bg-pure-white border border-outline-subtle flex flex-col gap-3"
              >
                <div className="w-12 h-12 rounded bg-surface-container flex items-center justify-center text-gold-text">
                  <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                    {point.icon}
                  </span>
                </div>
                <h3 className="font-headline text-title-md text-deep-navy">
                  {point.title}
                </h3>
                <p className="font-body text-body-sm text-muted-text leading-relaxed">
                  {point.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Common Situations */}
      <section className="bg-pure-white py-16 lg:py-20 border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-label text-label-md text-gold-text">حالات التطبيق العملي</span>
            <h2 className="font-headline text-headline-md text-deep-navy">
              {service.commonSituationsTitle}
            </h2>
            <p className="font-body text-body-md text-muted-text leading-relaxed">
              {service.commonSituationsIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.commonSituations.map((situation) => (
              <div
                key={situation.title}
                className="p-6 rounded-md bg-surface border border-outline-subtle flex flex-col gap-2"
              >
                <h3 className="font-headline text-title-md text-deep-navy">
                  {situation.title}
                </h3>
                <p className="font-body text-body-sm text-muted-text leading-relaxed">
                  {situation.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Relevant Legal Considerations (Split with 3rd Distinct Image) */}
      <section className="bg-surface py-16 lg:py-24 border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-md overflow-hidden border border-outline-subtle">
              <SafeImage
                src={service.considerationsImage}
                alt={service.considerationsImageAlt}
                className="w-full h-80 lg:h-[420px] object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-5">
            <span className="font-label text-label-md text-gold-text">ضوابط مهنية ونظامية</span>
            <h2 className="font-headline text-headline-md text-deep-navy">
              {service.considerationsTitle}
            </h2>
            <p className="font-body text-body-md text-muted-text leading-relaxed">
              {service.considerationsIntro}
            </p>
            <ul className="flex flex-col gap-4 pt-1">
              {service.considerations.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 p-4 rounded-md bg-pure-white border border-outline-subtle"
                >
                  <span className="material-symbols-outlined text-gold-text text-title-md shrink-0 mt-0.5" aria-hidden="true">
                    verified
                  </span>
                  <span className="font-body text-body-sm text-dark-text leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. Documents and Information That May Be Relevant */}
      <section className="bg-pure-white py-16 lg:py-20 border-b border-outline-subtle">
        <div className="max-w-5xl mx-auto px-6 flex flex-col gap-8">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-label text-label-md text-gold-text">التجهيز المسبق</span>
            <h2 className="font-headline text-headline-md text-deep-navy">
              {service.documentsTitle}
            </h2>
            <p className="font-body text-body-md text-muted-text leading-relaxed">
              {service.documentsIntro}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {service.relevantDocuments.map((doc, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-5 rounded-md bg-surface border border-outline-subtle"
              >
                <span className="font-mono text-mono-md text-gold-text font-bold shrink-0">
                  0{idx + 1}
                </span>
                <p className="font-body text-body-sm text-dark-text leading-relaxed">
                  {doc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. How the Service Is Approached */}
      <section className="bg-deep-navy text-on-surface-dark py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-label text-label-md text-gold-light">مراحل التنفيذ</span>
            <h2 className="font-headline text-headline-md text-pure-white">
              {service.processTitle}
            </h2>
            <p className="font-body text-body-md text-on-surface-dark leading-relaxed">
              {service.processIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.processSteps.map((step) => (
              <div
                key={step.step}
                className="p-6 rounded-md bg-dark-navy border border-secondary flex flex-col gap-3"
              >
                <span className="font-mono text-mono-md text-gold-light tabular-nums">
                  {step.step}
                </span>
                <h3 className="font-headline text-title-md text-pure-white">
                  {step.title}
                </h3>
                <p className="font-body text-body-sm text-on-surface-dark leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Frequently Asked Questions */}
      <section className="bg-surface py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-6 flex flex-col gap-8">
          <div className="text-center flex flex-col gap-2">
            <span className="font-label text-label-md text-gold-text">إجابات تخصصية</span>
            <h2 className="font-headline text-headline-md text-deep-navy">
              أسئلة شائعة حول {service.breadcrumbLabel}
            </h2>
          </div>
          <div className="flex flex-col gap-3">
            {service.faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-pure-white border border-outline-subtle rounded-md overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full flex items-center justify-between gap-4 p-5 text-right font-headline text-title-md text-deep-navy hover:text-gold-text transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <span
                      className={`material-symbols-outlined text-gold-text transition-transform duration-state-change shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    >
                      expand_more
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-3 border-t border-outline-subtle">
                      <p className="font-body text-body-md text-muted-text leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Related Services */}
      <section className="bg-pure-white py-14 border-t border-outline-subtle">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
            <h2 className="font-headline text-title-md text-deep-navy">
              خدمات قانونية أخرى ذات صلة
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="font-label text-label-md text-gold-text hover:text-deep-navy transition-colors cursor-pointer"
            >
              استعراض جميع الخدمات
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {otherServices.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.targetRoute)}
                className="p-4 rounded-md bg-surface border border-outline-subtle text-right hover:border-secondary transition-colors flex flex-col gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-gold-text text-title-md" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="font-headline text-body-sm font-semibold text-deep-navy">
                  {item.title}
                </span>
                <span className="font-body text-body-sm text-muted-text line-clamp-2">
                  {item.shortDesc}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Strong Contact CTA */}
      <section className="bg-deep-navy text-on-surface-dark py-16 border-t border-secondary">
        <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-5">
          <span className="font-label text-label-md text-gold-light">
            ترخيص المحاماة رقم {FIRM_INFO.licenseNumber}
          </span>
          <h2 className="font-headline text-headline-md text-pure-white">
            {service.ctaTitle}
          </h2>
          <p className="font-body text-body-md text-on-surface-dark max-w-2xl">
            {service.ctaSubtitle}
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => onNavigate('contact', service.selectValue)}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded bg-secondary text-on-secondary font-label text-label-lg hover:bg-gold-light transition-colors duration-state-change cursor-pointer"
            >
              <span>احجز استشارتك الآن</span>
            </button>
            <a
              href={service.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded border border-secondary text-pure-white font-label text-label-lg hover:bg-dark-navy transition-colors duration-state-change"
            >
              <WhatsAppIcon className="w-5 h-5 shrink-0" />
              <span>مراسلة عبر واتساب</span>
            </a>
            <a
              href={FIRM_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded border border-outline-subtle/40 text-pure-white font-label text-label-lg hover:border-secondary transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                call
              </span>
              <span>اتصل: {FIRM_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
