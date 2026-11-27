import React from 'react';
import { PageRoute } from '../types';
import { FIRM_INFO, IMAGES } from '../data/lawFirmData';
import { SafeImage } from '../components/SafeImage';
import { WhatsAppIcon } from '../components/SocialIcons';

interface ContactPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  return (
    <>
      {/* Page Banner with Subtle Architectural Backdrop */}
      <section className="relative bg-dark-navy text-on-surface-dark py-16 lg:py-20 border-b border-secondary overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={IMAGES.courthouseArchitecture}
            alt="تواصل مع مكتب المحامي عوض القحطاني لحجز استشارة قانونية"
            className="w-full h-full object-cover opacity-20"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-l from-dark-navy/95 via-dark-navy/85 to-dark-navy/75" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-4">
          <nav aria-label="مسار التنقل" className="flex items-center gap-2 font-label text-label-md text-gold-light">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-pure-white cursor-pointer"
            >
              الرئيسية
            </button>
            <span aria-hidden="true">/</span>
            <span>تواصل معنا</span>
          </nav>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-pure-white">
            تواصل معنا واحجز استشارتك
          </h1>
          <p className="font-body text-body-lg text-on-surface-dark max-w-2xl leading-relaxed">
            نسعد باستقبال استفساراتكم وتنسيق مواعيد الاستشارات القانونية الحضورية في مقر المكتب بمحافظة الفرشة وعن بُعد لجميع مناطق المملكة عبر الاتصال المباشر أو الواتساب أو البريد الإلكتروني.
          </p>
        </div>
      </section>

      {/* Direct Contact & Office Grid */}
      <section className="bg-surface py-12 sm:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Column 1: Direct Contact Channels & Pre-Consultation Guidelines */}
          <div className="lg:col-span-6 min-w-0 flex flex-col gap-6">
            <div className="bg-pure-white border border-outline-subtle rounded-md p-5 sm:p-8 flex flex-col gap-4 sm:gap-5">
              <div className="flex flex-col gap-1.5">
                <h2 className="font-headline text-headline-sm text-deep-navy">
                  قنوات التواصل المباشر
                </h2>
                <p className="font-body text-body-sm text-muted-text leading-relaxed">
                  يمكنكم التواصل مباشرة مع المكتب لحجز الاستشارات الحضورية أو المرئية والهاتفية عبر القنوات المعتمدة التالية:
                </p>
              </div>

              <a
                href={FIRM_INFO.phoneHref}
                className="flex items-center justify-between gap-3 p-4 rounded bg-deep-navy text-pure-white hover:bg-dark-navy transition-colors duration-state-change"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="material-symbols-outlined text-gold-light text-headline-sm shrink-0" aria-hidden="true">
                    call
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="font-label text-label-md text-gold-light">
                      اتصال هاتفي مباشر
                    </span>
                    <span dir="ltr" className="font-mono text-mono-md text-right">
                      {FIRM_INFO.phoneDisplay}
                    </span>
                  </div>
                </div>
                <span className="material-symbols-outlined shrink-0" aria-hidden="true">
                  arrow_back
                </span>
              </a>

              <a
                href={FIRM_INFO.whatsappBase}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 p-4 rounded bg-secondary text-on-secondary hover:bg-gold-light transition-colors duration-state-change"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <WhatsAppIcon className="w-6 h-6 shrink-0" />
                  <div className="flex flex-col min-w-0">
                    <span className="font-label text-label-md">واتساب المكتب</span>
                    <span className="font-label text-label-lg">مراسلة فورية عبر واتساب</span>
                  </div>
                </div>
                <span className="material-symbols-outlined shrink-0" aria-hidden="true">
                  arrow_back
                </span>
              </a>

              <a
                href={`mailto:${FIRM_INFO.email}`}
                className="flex items-center justify-between gap-3 p-4 rounded border border-outline-subtle bg-surface text-deep-navy hover:border-secondary transition-colors duration-state-change"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="material-symbols-outlined text-gold-text text-headline-sm shrink-0" aria-hidden="true">
                    mail
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="font-label text-label-md text-gold-text">
                      البريد الإلكتروني
                    </span>
                    <span dir="ltr" className="font-mono text-mono-md truncate">
                      {FIRM_INFO.email}
                    </span>
                  </div>
                </div>
                <span className="material-symbols-outlined shrink-0" aria-hidden="true">
                  arrow_back
                </span>
              </a>
            </div>

            <div className="bg-pure-white border border-outline-subtle rounded-md p-5 sm:p-8 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-gold-text text-title-md shrink-0" aria-hidden="true">
                  info
                </span>
                <h2 className="font-headline text-title-md text-deep-navy">
                  إرشادات مفيدة قبل موعد الاستشارة
                </h2>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 font-body text-body-sm text-muted-text">
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-gold-text text-body-md shrink-0 mt-0.5" aria-hidden="true">
                    check
                  </span>
                  <span>تجهيز ملخص زمني مختصر للواقعة وأطرافها.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-gold-text text-body-md shrink-0 mt-0.5" aria-hidden="true">
                    check
                  </span>
                  <span>حصر العقود أو السندات أو الإخطارات ذات الصلة.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-gold-text text-body-md shrink-0 mt-0.5" aria-hidden="true">
                    check
                  </span>
                  <span>توضيح هل ترغب في جلسة حضورية أم استشارة عن بُعد.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-gold-text text-body-md shrink-0 mt-0.5" aria-hidden="true">
                    check
                  </span>
                  <span>التحقق من وجود مواعيد جلسات أو مهل نظامية قريبة.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 2: Office Visual, Address & License */}
          <div className="lg:col-span-6 min-w-0 flex flex-col gap-6">
            <div className="bg-pure-white border border-outline-subtle rounded-md overflow-hidden flex flex-col">
              <SafeImage
                src={IMAGES.saudiOffice}
                alt="مقر مكتب المحامي عوض القحطاني لاستقبال الاستشارات القانونية"
                className="w-full h-64 sm:h-72 object-cover object-center"
              />
              <div className="p-5 sm:p-8 flex flex-col gap-4">
                <div className="flex items-center gap-2 text-gold-text">
                  <span className="material-symbols-outlined text-headline-sm shrink-0" aria-hidden="true">
                    location_on
                  </span>
                  <h2 className="font-headline text-headline-sm text-deep-navy">
                    موقع المكتب والاعتماد المهني
                  </h2>
                </div>
                <p className="font-body text-body-md text-dark-text leading-relaxed">
                  {FIRM_INFO.address}
                </p>
                <p className="font-body text-body-sm text-muted-text leading-relaxed">
                  نستقبل المراجعين في مقر المكتب بالتنسيق المسبق، كما تتوفر الاستشارات الهاتفية والمرئية لجميع مناطق المملكة العربية السعودية، مع التنبيه إلى عدم مشاركة المستندات السرية الحساسة إلا بعد التنسيق المباشر وتحديد نطاق الخدمة.
                </p>
                <div className="pt-2 border-t border-outline-subtle flex flex-wrap items-center justify-between gap-3">
                  <p className="font-mono text-mono-md text-gold-text">
                    ترخيص المحاماة رقم: {FIRM_INFO.licenseNumber}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="font-label text-label-md text-deep-navy hover:text-gold-text transition-colors cursor-pointer"
                  >
                    استعراض الخدمات القانونية ←
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
