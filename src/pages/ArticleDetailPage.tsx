import React from 'react';
import { LegalArticle, PageRoute } from '../types';
import { LEGAL_ARTICLES } from '../data/articlesData';
import { SafeImage } from '../components/SafeImage';

interface ArticleDetailPageProps {
  article: LegalArticle;
  onNavigate: (route: PageRoute, servicePreselect?: string) => void;
  onSelectArticle: (article: LegalArticle) => void;
}

export const ArticleDetailPage: React.FC<ArticleDetailPageProps> = ({
  article,
  onNavigate,
  onSelectArticle,
}) => {
  const relatedArticles = LEGAL_ARTICLES.filter((item) =>
    article.relatedIds.includes(item.id)
  );

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Article Hero Banner */}
      <section className="bg-dark-navy text-on-surface-dark py-14 lg:py-20 border-b border-secondary">
        <div className="max-w-4xl mx-auto px-6 flex flex-col gap-5">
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
              onClick={() => onNavigate('articles')}
              className="hover:text-pure-white cursor-pointer"
            >
              المقالات القانونية
            </button>
            <span aria-hidden="true">/</span>
            <span className="truncate max-w-full sm:max-w-xs">{article.title}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 font-label text-label-md text-gold-light">
            <span>{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>{article.author}</span>
          </div>

          <h1 className="font-headline text-display-lg-mobile md:text-headline-lg text-pure-white text-balance">
            {article.title}
          </h1>

          <p className="font-body text-body-lg text-on-surface-dark text-pretty">
            {article.excerpt}
          </p>
        </div>
      </section>

      {/* Featured Image + Table of Contents + Article Body */}
      <article className="bg-pure-white py-12 lg:py-16 border-b border-outline-subtle">
        <div className="max-w-4xl mx-auto px-6 flex flex-col gap-10">
          <div className="rounded-md overflow-hidden border border-outline-subtle">
            <SafeImage
              src={article.image}
              alt={article.imageAlt}
              className="w-full h-72 sm:h-96 object-cover object-center"
              priority
            />
          </div>

          {/* Engaging Introduction */}
          <div className="p-6 rounded-md bg-surface border border-outline-subtle">
            <p className="font-body text-body-lg text-dark-text leading-relaxed">
              {article.intro}
            </p>
          </div>

          {/* Table of Contents */}
          {article.sections.length > 1 && (
            <nav
              aria-label="جدول محتويات المقال"
              className="p-6 rounded-md bg-surface-container border border-secondary/50 flex flex-col gap-3"
            >
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-gold-text text-title-md" aria-hidden="true">
                  toc
                </span>
                <h2 className="font-headline text-title-md text-deep-navy">
                  محاور المقال
                </h2>
              </div>
              <ol className="flex flex-col gap-2 pr-1">
                {article.sections.map((section) => (
                  <li key={section.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(section.id)}
                      className="text-right font-body text-body-sm text-deep-navy hover:text-gold-text transition-colors underline underline-offset-4 cursor-pointer"
                    >
                      {section.heading}
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('practical-considerations')}
                    className="text-right font-body text-body-sm text-deep-navy hover:text-gold-text transition-colors underline underline-offset-4 cursor-pointer"
                  >
                    اعتبارات عملية وتوصيات مهمة
                  </button>
                </li>
              </ol>
            </nav>
          )}

          {/* Detailed Sections */}
          <div className="flex flex-col gap-10">
            {article.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="flex flex-col gap-4 scroll-mt-24"
              >
                <h2 className="font-headline text-headline-sm md:text-headline-md text-deep-navy">
                  {section.heading}
                </h2>
                {section.subheading && (
                  <h3 className="font-headline text-title-md text-gold-text">
                    {section.subheading}
                  </h3>
                )}
                {section.paragraphs.map((para, pIdx) => (
                  <p
                    key={pIdx}
                    className="font-body text-body-md text-dark-text leading-relaxed text-pretty"
                  >
                    {para}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="flex flex-col gap-2.5 pt-1 pr-2">
                    {section.bullets.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-2.5 font-body text-body-md text-dark-text leading-relaxed"
                      >
                        <span className="material-symbols-outlined text-gold-text text-title-md shrink-0 mt-0.5" aria-hidden="true">
                          check_small
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.example && (
                  <div className="mt-2 p-6 rounded-md bg-surface-container border border-secondary flex flex-col gap-2">
                    <h3 className="font-headline text-title-md text-deep-navy">
                      {section.example.title}
                    </h3>
                    <p className="font-body text-body-sm text-dark-text leading-relaxed">
                      {section.example.body}
                    </p>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Practical Considerations Box */}
          {article.practicalConsiderations.length > 0 && (
            <section
              id="practical-considerations"
              className="p-6 sm:p-8 rounded-md bg-surface border border-outline-subtle flex flex-col gap-4 scroll-mt-24"
            >
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-gold-text text-headline-sm" aria-hidden="true">
                  checklist
                </span>
                <h2 className="font-headline text-headline-sm text-deep-navy">
                  اعتبارات عملية وتوصيات مهمة
                </h2>
              </div>
              <ul className="flex flex-col gap-3">
                {article.practicalConsiderations.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="font-mono text-mono-md text-gold-text font-bold shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="font-body text-body-md text-dark-text leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Conclusion */}
          <section className="p-6 rounded-md bg-deep-navy text-on-surface-dark flex flex-col gap-3">
            <h2 className="font-headline text-title-md text-gold-light">الخلاصة</h2>
            <p className="font-body text-body-md text-pure-white leading-relaxed">
              {article.conclusion}
            </p>
          </section>

          {/* Disclaimer + Relevant Service CTA */}
          <div className="p-6 sm:p-8 rounded-md bg-surface border border-outline-subtle flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col gap-2 max-w-xl">
              <span className="font-label text-label-md text-gold-text">الخدمة ذات الصلة</span>
              <h2 className="font-headline text-title-md text-deep-navy">
                هل ترغب في مساعدة مهنية حول {article.relatedServiceLabel}؟
              </h2>
              <p className="font-body text-body-sm text-muted-text">
                تنبيه: هذا المقال معدّ للتوعية القانونية العامة ولا يغني عن الاستشارة الخاصة بدراسة مستندات حالتك.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate(article.relatedServiceRoute)}
                className="px-5 py-3 rounded border border-deep-navy text-deep-navy font-label text-label-md hover:bg-pure-white transition-colors cursor-pointer"
              >
                عرض تفاصيل الخدمة
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact', article.relatedServiceLabel)}
                className="px-5 py-3 rounded bg-secondary text-on-secondary font-label text-label-md hover:bg-gold-light transition-colors cursor-pointer"
              >
                احجز استشارة
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="bg-surface py-16">
          <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
            <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
              <h2 className="font-headline text-headline-sm text-deep-navy">
                مقالات قانونية ذات صلة
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('articles')}
                className="inline-flex items-center gap-2 font-label text-label-lg text-deep-navy hover:text-gold-text transition-colors cursor-pointer"
              >
                <span>جميع المقالات</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_back
                </span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((rel) => (
                <article
                  key={rel.id}
                  onClick={() => onSelectArticle(rel)}
                  className="bg-pure-white border border-outline-subtle rounded-md overflow-hidden flex flex-col justify-between hover:border-secondary transition-colors cursor-pointer group"
                >
                  <div>
                    <div className="h-44 overflow-hidden bg-deep-navy">
                      <SafeImage
                        src={rel.image}
                        alt={rel.imageAlt}
                        className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-surface-enter"
                      />
                    </div>
                    <div className="p-6 flex flex-col gap-2">
                      <span className="font-label text-label-md text-gold-text">
                        {rel.category} · {rel.readTime}
                      </span>
                      <h3 className="font-headline text-title-md text-deep-navy group-hover:text-gold-text transition-colors">
                        {rel.title}
                      </h3>
                      <p className="font-body text-body-sm text-muted-text">
                        {rel.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 py-4 border-t border-outline-subtle flex items-center justify-between text-body-sm text-muted-text">
                    <span>{rel.author}</span>
                    <span className="font-label text-deep-navy group-hover:text-gold-text">
                      قراءة المقال
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
};
