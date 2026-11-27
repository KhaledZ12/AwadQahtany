import React from 'react';
import { PageRoute } from '../types';
import { APPROACH_STEPS, FIRM_INFO, IMAGES } from '../data/lawFirmData';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  onNavigate: (route: PageRoute, servicePreselect?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <>
      {/* 1. Hero Banner */}
      <section className="relative bg-dark-navy text-on-surface-dark py-20 lg:py-24 border-b border-secondary overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={IMAGES.courthouseArchitecture}
            alt="واجهة معمارية تعبر عن المؤسسات العدلية والقانونية في المملكة العربية السعودية"
            className="w-full h-full object-cover opacity-25"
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
            <span>من نحن</span>
          </nav>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-pure-white text-balance">
            عن المكتب والنهج المهني
          </h1>
          <p className="font-body text-body-lg text-on-surface-dark max-w-2xl leading-relaxed">
            ممارسة قانونية مرخصة تلتزم بالوضوح، ودراسة التفاصيل، واحترام خصوصية كل عميل، وتقديم حلول نظامية وشرعية عملية في المملكة العربية السعودية.
          </p>
        </div>
      </section>

      {/* 2. Detailed Introduction */}
      <section className="bg-pure-white py-16 lg:py-24 border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="font-label text-label-md text-gold-text">التعريف بالمكتب</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance">
              {FIRM_INFO.fullName}
            </h2>
            <p className="font-body text-body-lg text-dark-text text-pretty leading-relaxed">
              تأسست ممارسة مكتب المحامي عوض القحطاني على قناعة راسخة بأن الدور الجوهري للمحامي لا يقتصر على إدارة النزاع بعد وقوعه، بل يمتد ليكون مرجعاً استشارياً وتعاقدياً يحمي الأفراد والمنشآت والجمعيات الأهلية منذ لحظة التخطيط واتخاذ القرار.
            </p>
            <p className="font-body text-body-md text-muted-text text-pretty leading-relaxed">
              نباشر أعمالنا من مقرنا الرئيسي في {FIRM_INFO.address} بترخيص محاماة رقم {FIRM_INFO.licenseNumber}، ونخدم عملاءنا في كافة مناطق المملكة العربية السعودية عبر استقبال المراجعين حضورياً وإتاحة جلسات الاستشارة ومراجعة العقود والترافع الإلكتروني عن بُعد بكل مرونة وانضباط.
            </p>
            <p className="font-body text-body-md text-muted-text text-pretty leading-relaxed">
              تشمل ممارستنا الترافع أمام المحاكم واللجان المختصة، وصياغة ومراجعة العقود والاتفاقيات، والاستشارات النظامية، وحوكمة الجمعيات الأهلية، واستشارات الزكاة والتمويل الإسلامي، والتحصيل وتنفيذ السندات التنفيذية.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-md overflow-hidden border border-outline-subtle shadow-sm">
              <SafeImage
                src={IMAGES.saudiOffice}
                alt="المكتب الإداري الحديث لمكتب المحامي عوض القحطاني"
                className="w-full h-80 lg:h-[420px] object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Professional Legal Philosophy & Clarity of Communication */}
      <section className="bg-surface py-16 lg:py-24 border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-12">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-label text-label-md text-gold-text">الرؤية والمنطلقات</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy">
              فلسفتنا القانونية والتزامنا بوضوح التواصل
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <article className="bg-pure-white border border-outline-subtle rounded-md overflow-hidden flex flex-col">
              <SafeImage
                src={IMAGES.maleLawyerDesk}
                alt="محامٍ سعودي يدرس اللوائح والعقود بدقة في المكتب"
                className="w-full h-64 object-cover object-top"
              />
              <div className="p-8 flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded bg-surface-container flex items-center justify-center text-gold-text shrink-0">
                    <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                      psychology
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-sm text-deep-navy">
                    الفلسفة القانونية الوقائية
                  </h3>
                </div>
                <p className="font-body text-body-md text-muted-text leading-relaxed">
                  نرى أن الإتقان في صياغة العقد والتحقق من الضوابط النظامية قبل التوقيع يختصران مساحات واسعة من الخلاف المستقبلي. وفي حال قيام النزاع، نعتمد على قراءة متأنية لوسائل الإثبات والتسلسل الزمني قبل رسم أي مسار إجرائي، مع الابتعاد التام عن التقديرات المتسرعة.
                </p>
              </div>
            </article>

            <article className="bg-pure-white border border-outline-subtle rounded-md overflow-hidden flex flex-col">
              <SafeImage
                src={IMAGES.maleConsultation}
                alt="جلسة استشارة وتواصل مهني واضح مع العميل"
                className="w-full h-64 object-cover object-center"
              />
              <div className="p-8 flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded bg-surface-container flex items-center justify-center text-gold-text shrink-0">
                    <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                      forum
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-sm text-deep-navy">
                    الالتزام بالوضوح والتواصل المهني
                  </h3>
                </div>
                <p className="font-body text-body-md text-muted-text leading-relaxed">
                  يستحق العميل أن يفهم وضعه النظامي بلغة عربية صريحة خالية من الغموض. نحرص على توضيح الخيارات العملية، والمخاطر المحتملة، ونطاق العمل والمقابل المالي قبل بدء التنفيذ، وإطلاع العميل على مستجدات معاملته بانتظام وأمانة.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Approach to Handling Legal Matters */}
      <section className="bg-deep-navy text-on-surface-dark py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-label text-label-md text-gold-light">آلية العمل</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white">
              منهجيتنا في معالجة المسائل القانونية
            </h2>
            <p className="font-body text-body-md text-on-surface-dark leading-relaxed">
              نتبع خطوات منضبطة في التعامل مع كل استشارة أو ملف أو عقد لضمان الدقة والشفافية في كل مرحلة.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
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

      {/* 5. Understanding Each Client's Legal Needs */}
      <section className="bg-pure-white py-16 lg:py-24 border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-md overflow-hidden border border-outline-subtle">
              <SafeImage
                src={IMAGES.maleGovernanceCouncil}
                alt="فهم احتياجات الأفراد والمنشآت التجارية والجمعيات الأهلية في جلسات العمل"
                className="w-full h-80 lg:h-[400px] object-cover object-center"
              />
            </div>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="font-label text-label-md text-gold-text">فهم طبيعة كل عميل</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy">
              لماذا نُفصّل الحلول القانونية وفق طبيعة كل جهة؟
            </h2>
            <p className="font-body text-body-md text-muted-text leading-relaxed">
              تختلف الأولويات والمخاطر بين فرد يواجه نزاعاً مالياً أو عمالياً، ومنشأة تجارية تسعى لضبط تعاقداتها وتحصيل مستحقاتها، وجمعية أهلية تعمل على تحقيق معايير الحوكمة والامتثال. لذلك نُكيّف كل استشارة وصياغة لتناسب الواقع الفعلي لصاحب الطلب.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="p-5 rounded-md bg-surface border border-outline-subtle flex flex-col gap-2">
                <h3 className="font-headline text-title-md text-deep-navy">الأفراد</h3>
                <p className="font-body text-body-sm text-muted-text leading-relaxed">
                  الاستشارات الحقوقية والعقارية والعمالية، مراجعة العقود الشخصية، والتمثيل أمام المحاكم المختصة.
                </p>
              </div>
              <div className="p-5 rounded-md bg-surface border border-outline-subtle flex flex-col gap-2">
                <h3 className="font-headline text-title-md text-deep-navy">المنشآت التجارية</h3>
                <p className="font-body text-body-sm text-muted-text leading-relaxed">
                  عقود التوريد والشراكات، التحصيل والتنفيذ، استشارات التمويل والزكاة، والترافع التجاري.
                </p>
              </div>
              <div className="p-5 rounded-md bg-surface border border-outline-subtle flex flex-col gap-2">
                <h3 className="font-headline text-title-md text-deep-navy">الجمعيات الأهلية</h3>
                <p className="font-body text-body-sm text-muted-text leading-relaxed">
                  إعداد اللوائح والسياسات الداخلية، تنظيم مصفوفة الصلاحيات، ودعم الامتثال والحوكمة.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Professional Service Principles */}
      <section className="bg-surface py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-label text-label-md text-gold-text">القيم المهنية</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy">
              مبادئنا في تقديم الخدمات القانونية
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-md bg-pure-white border border-outline-subtle flex flex-col gap-3">
              <span className="material-symbols-outlined text-gold-text text-headline-sm" aria-hidden="true">
                policy
              </span>
              <h3 className="font-headline text-title-md text-deep-navy">
                الالتزام النظامي والشرعي
              </h3>
              <p className="font-body text-body-sm text-muted-text leading-relaxed">
                الاستناد الدقيق إلى الأنظمة السعودية المرعية والمبادئ الشرعية المعتمدة في كل دراسة ومذكرة.
              </p>
            </div>
            <div className="p-6 rounded-md bg-pure-white border border-outline-subtle flex flex-col gap-3">
              <span className="material-symbols-outlined text-gold-text text-headline-sm" aria-hidden="true">
                lock
              </span>
              <h3 className="font-headline text-title-md text-deep-navy">السرية وصون الأمانة</h3>
              <p className="font-body text-body-sm text-muted-text leading-relaxed">
                حفظ بيانات العملاء ومستنداتهم ومناقشاتهم بأعلى درجات الخصوصية والمسؤولية المهنية.
              </p>
            </div>
            <div className="p-6 rounded-md bg-pure-white border border-outline-subtle flex flex-col gap-3">
              <span className="material-symbols-outlined text-gold-text text-headline-sm" aria-hidden="true">
                visibility
              </span>
              <h3 className="font-headline text-title-md text-deep-navy">الوضوح والموضوعية</h3>
              <p className="font-body text-body-sm text-muted-text leading-relaxed">
                توصيف الموقف النظامي بواقعية وبيان نطاق العمل والاتفاق التعاقدي بوضوح قبل التنفيذ.
              </p>
            </div>
            <div className="p-6 rounded-md bg-pure-white border border-outline-subtle flex flex-col gap-3">
              <span className="material-symbols-outlined text-gold-text text-headline-sm" aria-hidden="true">
                edit_document
              </span>
              <h3 className="font-headline text-title-md text-deep-navy">العناية بصياغة الوثائق</h3>
              <p className="font-body text-body-sm text-muted-text leading-relaxed">
                إخراج العقود واللوائح والمذكرات بصياغة محكمة ومنظمة تعبر عن حقوق العميل بدقة.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Relevant Contact CTA */}
      <section className="bg-deep-navy text-on-surface-dark py-16 border-t border-secondary">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-mono-md text-gold-light">
              ترخيص المحاماة رقم {FIRM_INFO.licenseNumber}
            </span>
            <h2 className="font-headline text-headline-md text-pure-white">
              هل ترغب في مناقشة احتياجك القانوني مع المكتب؟
            </h2>
            <p className="font-body text-body-md text-on-surface-dark">
              يسعدنا تواصلك لتنسيق استشارة حضورية أو عن بُعد وتحديد الخدمة المناسبة.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded bg-secondary text-on-secondary font-label text-label-lg hover:bg-gold-light transition-colors duration-state-change cursor-pointer"
            >
              <span>احجز استشارة</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded border border-secondary text-pure-white font-label text-label-lg hover:bg-dark-navy transition-colors duration-state-change cursor-pointer"
            >
              <span>تصفح الخدمات</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
