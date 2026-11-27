import React, { useMemo, useState } from 'react';
import { LegalArticle, PageRoute } from '../types';
import { IMAGES } from '../data/lawFirmData';
import { LEGAL_ARTICLES } from '../data/articlesData';
import { SafeImage } from '../components/SafeImage';

interface ArticlesPageProps {
  onNavigate: (route: PageRoute) => void;
  onSelectArticle: (article: LegalArticle) => void;
}

const CATEGORIES = [
  { key: 'all', label: 'الكل' },
  { key: 'العقود', label: 'العقود' },
  { key: 'الاستشارات والترافع', label: 'الاستشارات والترافع' },
  { key: 'الحوكمة', label: 'الحوكمة' },
  { key: 'التحصيل والتمويل', label: 'التحصيل والتمويل' },
] as const;

export const ArticlesPage: React.FC<ArticlesPageProps> = ({
  onNavigate,
  onSelectArticle,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LEGAL_ARTICLES.filter((article) => {
      const matchCat =
        activeCategory === 'all' || article.category === activeCategory;
      const matchSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  const showFeaturedBanner =
    activeCategory === 'all' && searchQuery.trim() === '' && filteredArticles.length > 0;
  const featuredArticle = showFeaturedBanner ? filteredArticles[0] : null;
  const gridArticles = showFeaturedBanner
    ? filteredArticles.slice(1)
    : filteredArticles;

  return (
    <>
      {/* Knowledge Center Hero */}
      <section className="relative bg-dark-navy text-on-surface-dark py-20 border-b border-secondary overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={IMAGES.legalResearch}
            alt="مركز المعرفة والمقالات القانونية التوعوية"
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
            <span>المقالات القانونية ومركز المعرفة</span>
          </nav>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-pure-white">
            مركز المعرفة والمقالات القانونية
          </h1>
          <p className="font-body text-body-lg text-on-surface-dark max-w-2xl">
            مقالات تثقيفية معمّقة ومبسطة حول الأنظمة السعودية والعقود والحوكمة والتنفيذ. المحتوى للتوعية العامة ولا يُعد استشارة قانونية خاصة.
          </p>
        </div>
      </section>

      {/* Search & Category Filter Bar */}
      <section className="bg-pure-white py-6 border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="تصنيفات المقالات">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`px-4 py-2 rounded font-label text-label-md transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-deep-navy text-pure-white'
                      : 'bg-surface-container text-deep-navy hover:bg-secondary hover:text-on-secondary'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-80">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث في المقالات القانونية..."
              aria-label="ابحث في المقالات القانونية"
              className="w-full px-4 py-2.5 rounded border border-outline-subtle bg-surface text-on-surface font-body text-body-sm focus:border-secondary focus:ring-1 focus:ring-secondary outline-none"
            />
          </div>
        </div>
      </section>

      {/* Featured Article + Articles Grid */}
      <section className="bg-surface py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
          {featuredArticle && (
            <article
              onClick={() => onSelectArticle(featuredArticle)}
              className="bg-pure-white border border-outline-subtle rounded-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch hover:border-secondary transition-colors cursor-pointer group"
            >
              <div className="lg:col-span-6 relative min-h-64 bg-deep-navy overflow-hidden">
                <SafeImage
                  src={featuredArticle.image}
                  alt={featuredArticle.imageAlt}
                  className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-surface-enter"
                />
              </div>
              <div className="lg:col-span-6 p-8 lg:p-10 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center gap-3 text-label-md font-label text-gold-text">
                    <span>مقال مختار</span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredArticle.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredArticle.readTime}</span>
                  </div>
                  <h2 className="font-headline text-headline-md text-deep-navy group-hover:text-gold-text transition-colors">
                    {featuredArticle.title}
                  </h2>
                  <p className="font-body text-body-md text-muted-text leading-relaxed">
                    {featuredArticle.intro}
                  </p>
                </div>
                <div className="pt-4 border-t border-outline-subtle flex items-center justify-between text-body-sm text-muted-text">
                  <span>{featuredArticle.author}</span>
                  <span className="inline-flex items-center gap-2 font-label text-label-lg text-deep-navy group-hover:text-gold-text">
                    <span>اقرأ المقال كاملاً</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_back
                    </span>
                  </span>
                </div>
              </div>
            </article>
          )}

          {filteredArticles.length === 0 ? (
            <div className="bg-pure-white border border-outline-subtle rounded-md p-12 text-center flex flex-col items-center gap-4">
              <span className="material-symbols-outlined text-4xl text-gold-text" aria-hidden="true">
                search_off
              </span>
              <h2 className="font-headline text-title-md text-deep-navy">
                لم يتم العثور على مقالات مطابقة لبحثك
              </h2>
              <p className="font-body text-body-sm text-muted-text">
                جرّب تعديل كلمات البحث أو إعادة تعيين التصنيف لعرض جميع المقالات القانونية.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  setSearchQuery('');
                }}
                className="px-5 py-2.5 rounded bg-deep-navy text-pure-white font-label text-label-md hover:bg-dark-navy transition-colors cursor-pointer"
              >
                عرض جميع المقالات
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {gridArticles.map((article) => (
                <article
                  key={article.id}
                  onClick={() => onSelectArticle(article)}
                  className="bg-pure-white border border-outline-subtle rounded-md overflow-hidden flex flex-col justify-between hover:border-secondary transition-colors duration-state-change cursor-pointer group"
                >
                  <div>
                    <div className="h-48 overflow-hidden bg-deep-navy">
                      <SafeImage
                        src={article.image}
                        alt={article.imageAlt}
                        className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-surface-enter"
                      />
                    </div>
                    <div className="p-6 flex flex-col gap-3">
                      <div className="flex items-center justify-between text-label-md font-label text-gold-text">
                        <span>{article.category}</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h2 className="font-headline text-title-md text-deep-navy group-hover:text-gold-text transition-colors">
                        {article.title}
                      </h2>
                      <p className="font-body text-body-sm text-muted-text leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 py-4 border-t border-outline-subtle flex items-center justify-between text-body-sm text-muted-text">
                    <span>{article.author}</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectArticle(article);
                      }}
                      className="inline-flex items-center gap-1.5 font-label text-deep-navy group-hover:text-gold-text transition-colors cursor-pointer"
                    >
                      <span>قراءة المقال</span>
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        arrow_back
                      </span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};
