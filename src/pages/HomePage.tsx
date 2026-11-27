import React, { useState } from 'react';
import { PageRoute } from '../types';
import {
  APPROACH_STEPS,
  CONSULTATION_BENEFITS,
  CONTRACT_DOCUMENTATION_COMPARISON,
  FIRM_INFO,
  HOME_FAQS,
  IMAGES,
  LEGAL_SERVICES,
  TRUST_PILLARS,
  WHY_CHOOSE_US,
} from '../data/lawFirmData';
import { SafeImage } from '../components/SafeImage';
import { BrandLogo } from '../components/BrandLogo';
import { WhatsAppIcon } from '../components/SocialIcons';

interface HomePageProps {
  onNavigate: (route: PageRoute, servicePreselect?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [openFaqId, setOpenFaqId] = useState<string | null>('home-faq-1');

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      {/* 1. Hero Section */}
      <section className="relative bg-dark-navy text-on-surface-dark overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={IMAGES.heroLawLibrary}
            alt="مكتبة قانونية فاخرة في مكتب المحامي عوض القحطاني للمحاماة والاستشارات القانونية"
            className="w-full h-full object-cover opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-l from-dark-navy/95 via-dark-navy/85 to-dark-navy/75" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 lg:py-32 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-8 flex flex-col gap-5 sm:gap-6">
            <div className="inline-flex items-center gap-2.5 sm:gap-3 self-start px-3.5 sm:px-4 py-1.5 rounded border border-secondary bg-deep-navy">
              <span className="material-symbols-outlined text-gold-light text-body-md" aria-hidden="true">
                verified
              </span>
              <span className="font-label text-label-md text-gold-light">
                ممارسة قانونية مرخصة — ترخيص رقم {FIRM_INFO.licenseNumber}
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-pure-white text-balance">
                {FIRM_INFO.name}
              </h1>
              <p className="font-headline text-headline-sm md:text-headline-md text-gold-light text-balance">
                {FIRM_INFO.subtitle} — حلول قانونية واستشارات نظامية واضحة تحمي قراراتك وأعمالك
              </p>
            </div>
            <p className="font-body text-body-md sm:text-body-lg text-on-surface-dark max-w-2xl text-pretty leading-relaxed">
              نضع الدراسة المتأنية للأنظمة السعودية والضوابط الشرعية في صلب كل استشارة، وصياغة تعاقدية، ومرافعة أمام المحاكم واللجان، وحوكمة للجمعيات الأهلية؛ لتمكين الأفراد والمنشآت من التعامل مع التزاماتهم وحقوقهم ببصيرة وثقة.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
              <a
                href={FIRM_INFO.whatsappBase}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-secondary text-on-secondary font-label text-label-lg hover:bg-gold-light transition-colors duration-state-change whitespace-nowrap"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>تواصل عبر واتساب</span>
              </a>
              <a
                href={FIRM_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded border border-secondary text-pure-white font-label text-label-lg hover:bg-deep-navy transition-colors duration-state-change whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  call
                </span>
                <span>اتصل الآن: {FIRM_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="bg-pure-white rounded-md p-6 sm:p-8 border border-secondary flex flex-col items-center text-center gap-4 max-w-xs w-full shadow-lg">
              <BrandLogo variant="dark" className="w-44 sm:w-56 h-auto" />
              <div className="w-16 h-px bg-secondary" />
              <p className="font-body text-body-sm text-deep-navy font-medium">
                {FIRM_INFO.tagline}
              </p>
              <a
                href={FIRM_INFO.phoneHref}
                className="font-mono text-label-md text-gold-text hover:text-deep-navy transition-colors"
              >
                {FIRM_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Detailed Practice Introduction */}
      <section className="bg-pure-white py-16 lg:py-24 border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <span className="font-label text-label-md text-gold-text">نبذة عن المكتب والممارسة المهنية</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance">
              {FIRM_INFO.fullName}
            </h2>
            <p className="font-body text-body-lg text-dark-text text-pretty leading-relaxed">
              تُبنى القرارات التجارية والشخصية الناجحة على فهم دقيق للحقوق والالتزامات قبل نشوء أي خلاف. وانطلاقاً من هذه القناعة، يركز مكتبنا على الجمع بين الاستشارة النظامية الاستباقية والصياغة المحكمة للعقود واللوائح، إلى جانب الترافع المهني عند الحاجة.
            </p>
            <p className="font-body text-body-md text-muted-text text-pretty leading-relaxed">
              نخدم الأفراد، والمؤسسات والشركات التجارية، والجمعيات والمؤسسات الأهلية انطلاقاً من مقرنا في {FIRM_INFO.address}، كما نتيح تقديم الاستشارات وإعداد المذكرات ومراجعة العقود ومتابعة القضايا عن بُعد لجميع مناطق المملكة العربية السعودية.
            </p>
            <p className="font-body text-body-md text-muted-text text-pretty leading-relaxed">
              في كل ملف ندرسه، نحرص على توضيح المعطيات النظامية والبدائل الممكنة بموضوعية وأمانة مهنية، دون تعقيد في المصطلحات أو وعود غير واقعية، مع الحفاظ الصارم على سرية بيانات العميل ومستنداته.
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 font-label text-label-lg text-deep-navy hover:text-gold-text transition-colors cursor-pointer"
              >
                <span>تعرّف على فلسفة المكتب ونهجه</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_back
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('articles')}
                className="inline-flex items-center gap-2 font-label text-label-md text-gold-text hover:text-deep-navy transition-colors cursor-pointer"
              >
                <span>زيارة مركز المعرفة والمقالات</span>
              </button>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-md overflow-hidden border border-outline-subtle shadow-sm">
              <SafeImage
                src={IMAGES.maleLawyerDesk}
                alt="محامٍ سعودي يراجع العقود والمستندات القانونية بدقة على مكتبه"
                className="w-full h-80 lg:h-[440px] object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Comprehensive Overview of Six Legal Services */}
      <section className="bg-surface py-16 lg:py-24 border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="font-label text-label-md text-gold-text">مجالات الممارسة القانونية</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy">
                خدماتنا القانونية المتخصصة
              </h2>
              <p className="font-body text-body-md text-muted-text leading-relaxed">
                ستة مسارات مهنية متكاملة تغطي التقاضي، وصياغة العقود، والاستشارات، وحوكمة القطاع غير الربحي، والتمويل والزكاة، وإجراءات التحصيل والتنفيذ.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 font-label text-label-lg text-deep-navy hover:text-gold-text transition-colors duration-state-change shrink-0 cursor-pointer"
            >
              <span>استعرض دليل الخدمات الكامل</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_back
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {LEGAL_SERVICES.map((service) => (
              <article
                key={service.id}
                onClick={() => onNavigate(service.targetRoute)}
                className="bg-pure-white border border-outline-subtle rounded-md overflow-hidden flex flex-col justify-between hover:border-secondary transition-colors duration-state-change h-full cursor-pointer group"
              >
                <div>
                  <div className="relative h-52 overflow-hidden bg-deep-navy">
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt}
                      className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-surface-enter"
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded bg-surface-container flex items-center justify-center text-gold-text shrink-0">
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          {service.icon}
                        </span>
                      </div>
                      <h3 className="font-headline text-title-md text-deep-navy group-hover:text-gold-text transition-colors">
                        {service.title}
                      </h3>
                    </div>
                    <p className="font-body text-body-sm text-muted-text leading-relaxed">
                      {service.detailedDesc}
                    </p>
                    <ul className="flex flex-col gap-2 pt-2 border-t border-outline-subtle">
                      {service.highlights.map((highlight, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 font-body text-body-sm text-dark-text"
                        >
                          <span className="material-symbols-outlined text-gold-text text-body-md shrink-0 mt-0.5" aria-hidden="true">
                            check
                          </span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <footer className="px-6 py-4 border-t border-outline-subtle flex items-center justify-between">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate(service.targetRoute);
                    }}
                    className="inline-flex items-center gap-2 font-label text-label-lg text-deep-navy group-hover:text-gold-text transition-colors duration-state-change cursor-pointer"
                  >
                    <span>{service.ctaLabel}</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_back
                    </span>
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Importance of Legal Consultation */}
      <section className="bg-pure-white py-16 lg:py-24 border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="rounded-md overflow-hidden border border-outline-subtle">
              <SafeImage
                src={IMAGES.maleConsultation}
                alt="مستشار قانوني سعودي ومراجع يناقشان الأوراق والموقف النظامي خلال جلسة استشارة"
                className="w-full h-80 lg:h-[460px] object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6 order-1 lg:order-2">
            <span className="font-label text-label-md text-gold-text">
              أهمية الاستشارة القانونية المسبقة
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance">
              لماذا تُعد الاستشارة القانونية خطوة أساسية قبل أي التزام؟
            </h2>
            <p className="font-body text-body-md text-muted-text text-pretty leading-relaxed">
              تجنّبك الاستشارة المتأنية الدخول في التزامات غامضة أو اتخاذ خطوات إجرائية غير مناسبة. فهي تضع أمامك تصوراً واقعياً لحقوقك وواجباتك والبدائل المتاحة قبل توقيع العقد أو رفع الدعوى.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              {CONSULTATION_BENEFITS.map((item) => (
                <div
                  key={item.title}
                  className="p-5 rounded-md bg-surface border border-outline-subtle flex flex-col gap-2"
                >
                  <span className="material-symbols-outlined text-gold-text text-headline-sm" aria-hidden="true">
                    {item.icon}
                  </span>
                  <h3 className="font-headline text-title-md text-deep-navy">{item.title}</h3>
                  <p className="font-body text-body-sm text-muted-text leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('contact', 'الاستشارات النظامية')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded bg-deep-navy text-pure-white font-label text-label-lg hover:bg-dark-navy transition-colors cursor-pointer"
              >
                <span>احجز جلسة استشارية</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('service-consultations')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded border border-deep-navy text-deep-navy font-label text-label-lg hover:bg-surface transition-colors cursor-pointer"
              >
                <span>تفاصيل خدمة الاستشارات</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Importance of Contract Review & Legal Documentation */}
      <section className="bg-surface py-16 lg:py-24 border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 flex flex-col gap-5">
              <span className="font-label text-label-md text-gold-text">
                الوقاية التعاقدية والتوثيق النظامي
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance">
                أهمية مراجعة العقود وتوثيق المعاملات قبل التنفيذ
              </h2>
              <p className="font-body text-body-md text-muted-text leading-relaxed">
                كثير من النزاعات المالية والتجارية لا تنشأ بسبب سوء النية، بل بسبب الاعتماد على اتفاقات شفهية أو نماذج عقود جاهزة لا تعكس تفاصيل الاتفاق الحقيقي ولا تعالج حالات التأخير أو الفسخ أو التعويض.
              </p>
              <p className="font-body text-body-md text-muted-text leading-relaxed">
                صياغة العقد ومراجعته نظامياً وتوثيق محاضر الاستلام والمراسلات والفواتير يبني منظومة إثبات متينة تحمي أعمالك في كل مرحلة وتيسر استيفاء حقوقك عند الحاجة.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-md overflow-hidden border border-outline-subtle">
                <SafeImage
                  src={IMAGES.contractSigning}
                  alt="تدقيق ومراجعة بنود عقد قانوني قبل التوقيع والاعتماد"
                  className="w-full h-72 object-cover object-center"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {CONTRACT_DOCUMENTATION_COMPARISON.map((col) => (
              <div
                key={col.title}
                className={`p-8 rounded-md border flex flex-col gap-4 ${
                  col.positive
                    ? 'bg-pure-white border-secondary'
                    : 'bg-surface-container border-outline-subtle'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`material-symbols-outlined text-headline-sm ${
                      col.positive ? 'text-gold-text' : 'text-muted-text'
                    }`}
                    aria-hidden="true"
                  >
                    {col.positive ? 'verified_user' : 'warning'}
                  </span>
                  <h3 className="font-headline text-headline-sm text-deep-navy">
                    {col.title}
                  </h3>
                </div>
                <ul className="flex flex-col gap-3">
                  {col.points.map((pt, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 font-body text-body-md text-dark-text leading-relaxed"
                    >
                      <span
                        className={`material-symbols-outlined text-title-md shrink-0 mt-0.5 ${
                          col.positive ? 'text-gold-text' : 'text-error'
                        }`}
                        aria-hidden="true"
                      >
                        {col.positive ? 'check_circle' : 'cancel'}
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 p-6 rounded-md bg-pure-white border border-outline-subtle">
            <div className="flex flex-col gap-1">
              <h3 className="font-headline text-title-md text-deep-navy">
                هل لديك مسودة عقد ترغب في فحصها قبل التوقيع؟
              </h3>
              <p className="font-body text-body-sm text-muted-text">
                نراجع المسودة ونوضح لك مواطن المخاطر والبنود المقترح تعديلها بلغة واضحة.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('service-contracts')}
              className="px-6 py-3 rounded bg-secondary text-on-secondary font-label text-label-lg hover:bg-gold-light transition-colors shrink-0 cursor-pointer"
            >
              استعرض خدمة العقود
            </button>
          </div>
        </div>
      </section>

      {/* 6. Professional Approach Section */}
      <section className="bg-deep-navy text-on-surface-dark py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-12">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-label text-label-md text-gold-light">منهجية العمل في المكتب</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white">
              كيف نتعامل مع مسائلك القانونية خطوة بخطوة
            </h2>
            <p className="font-body text-body-md text-on-surface-dark leading-relaxed">
              مسار عمل مهني ومنضبط يبدأ بالاستماع والفحص، ويمر ببيان الخيارات بوضوح، وينتهي بالمتابعة الدقيقة وفق نطاق الاتفاق.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {APPROACH_STEPS.map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-md bg-dark-navy border border-secondary flex flex-col gap-3"
              >
                <span className="font-mono text-mono-md text-gold-light tabular-nums">
                  {item.step}
                </span>
                <h3 className="font-headline text-title-md text-pure-white">{item.title}</h3>
                <p className="font-body text-body-sm text-on-surface-dark leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why Choose Us Section */}
      <section className="bg-pure-white py-16 lg:py-24 border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <span className="font-label text-label-md text-gold-text">معايير العمل المهني</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy">
                مرتكزات الجودة في مكتبنا
              </h2>
              <p className="font-body text-body-md text-muted-text text-pretty leading-relaxed">
                نلتزم بنهج مهني يضع وضوح الرؤية النظامية وصون مصالح العميل والاهتمام بتفاصيل الصياغة في مقدمة أولوياتنا.
              </p>
            </div>
            <div className="rounded-md overflow-hidden border border-outline-subtle">
              <SafeImage
                src={IMAGES.legalScales}
                alt="ميزان العدالة والمراجع الشرعية والنظامية في المكتبة القانونية"
                className="w-full h-72 object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.title}
                className={`${
                  item.wide ? 'sm:col-span-2' : ''
                } p-6 rounded-md bg-surface border border-outline-subtle flex flex-col gap-2`}
              >
                <span className="material-symbols-outlined text-gold-text text-headline-sm" aria-hidden="true">
                  {item.icon}
                </span>
                <h3 className="font-headline text-title-md text-deep-navy">{item.title}</h3>
                <p className="font-body text-body-sm text-muted-text leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Professional License & Trust Pillars */}
      <section className="bg-surface-container py-16 lg:py-20 border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-pure-white border border-secondary rounded-md p-8">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded bg-deep-navy flex items-center justify-center text-gold-light shrink-0">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    workspace_premium
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-gold-text">اعتماد مهني رسمي</span>
                  <h2 className="font-headline text-headline-sm text-deep-navy">
                    ترخيص المحاماة رقم {FIRM_INFO.licenseNumber}
                  </h2>
                </div>
              </div>
              <p className="font-body text-body-md text-muted-text text-pretty leading-relaxed">
                ممارسة نظامية مرخصة لمهنة المحاماة وتقديم الاستشارات القانونية في المملكة العربية السعودية. نلتزم بأخلاقيات المهنة، وسرية معلومات العملاء، والوضوح الكامل في تحديد نطاق العمل والاتفاقية التعاقدية قبل التنفيذ.
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 font-label text-label-lg text-deep-navy hover:text-gold-text transition-colors cursor-pointer"
                >
                  <span>تواصل مع المكتب للتنسيق</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_back
                  </span>
                </button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-md overflow-hidden border border-outline-subtle">
                <SafeImage
                  src={IMAGES.boardroomGovernance}
                  alt="قاعة الاجتماعات الرسمية في مكتب المحامي عوض القحطاني"
                  className="w-full h-56 object-cover object-center"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TRUST_PILLARS.map((pillar) => (
              <div
                key={pillar.label}
                className="bg-pure-white border border-outline-subtle rounded-md p-6 flex flex-col gap-2"
              >
                <span className="font-label text-label-md text-gold-text">{pillar.label}</span>
                <h3 className="font-headline text-title-md text-deep-navy">{pillar.value}</h3>
                <p className="font-body text-body-sm text-muted-text leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Comprehensive FAQ Section */}
      <section className="bg-surface py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-6 flex flex-col gap-10">
          <div className="flex flex-col gap-3 text-center">
            <span className="font-label text-label-md text-gold-text">إجابات واضحة</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy">
              الأسئلة الشائعة
            </h2>
            <p className="font-body text-body-md text-muted-text">
              إجابات وافية على أكثر الاستفسارات تداولاً حول آلية العمل، والاستشارات عن بُعد، وما يُستحسن تجهيزه.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {HOME_FAQS.map((faq) => {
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
                    className="w-full flex items-center justify-between gap-4 p-5 text-right font-headline text-title-md text-deep-navy hover:text-gold-text transition-colors duration-state-change cursor-pointer"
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

      {/* 10. Final Contact CTA */}
      <section className="bg-deep-navy text-on-surface-dark py-16 lg:py-20 border-t border-secondary">
        <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-6">
          <span className="font-label text-label-md text-gold-light">
            استشارات حضورية وعن بُعد لجميع مناطق المملكة
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white">
            هل تحتاج إلى استشارة قانونية أو مراجعة عقد؟
          </h2>
          <p className="font-body text-body-lg text-on-surface-dark max-w-xl leading-relaxed">
            تواصل معنا عبر الهاتف أو الواتساب أو البريد الإلكتروني لمناقشة احتياجك القانوني وتحديد الخطوة النظامية المناسبة.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-2 w-full sm:w-auto">
            <a
              href={FIRM_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded bg-secondary text-on-secondary font-label text-label-lg hover:bg-gold-light transition-colors duration-state-change whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                call
              </span>
              <span>اتصل بنا: {FIRM_INFO.phoneDisplay}</span>
            </a>
            <a
              href={FIRM_INFO.whatsappBase}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded border border-secondary text-pure-white font-label text-label-lg hover:bg-dark-navy transition-colors duration-state-change whitespace-nowrap"
            >
              <WhatsAppIcon className="w-5 h-5 shrink-0" />
              <span>تواصل عبر واتساب</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded border border-outline-subtle/40 text-pure-white font-label text-label-lg hover:border-secondary transition-colors duration-state-change whitespace-nowrap cursor-pointer"
            >
              <span>صفحة التواصل والموقع</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
