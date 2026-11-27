import { useEffect, useState } from 'react';
import { LegalArticle, LegalDocType, PageRoute, ServiceRoute } from './types';
import { FIRM_INFO, HOME_FAQS } from './data/lawFirmData';
import { SERVICES_DETAIL_MAP } from './data/servicesDetailData';
import { LEGAL_ARTICLES } from './data/articlesData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { LegalModal } from './components/LegalModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ArticlesPage } from './pages/ArticlesPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { ContactPage } from './pages/ContactPage';

const SERVICE_ROUTES: ServiceRoute[] = [
  'service-litigation',
  'service-contracts',
  'service-consultations',
  'service-governance',
  'service-zakat-finance',
  'service-enforcement',
];

const BASE_META: Record<
  Exclude<PageRoute, ServiceRoute | 'article-detail'>,
  { title: string; description: string }
> = {
  home: {
    title: 'المحامي عوض القحطاني للمحاماة والاستشارات القانونية | شريكك القانوني',
    description:
      'مكتب المحامي عوض القحطاني للمحاماة والاستشارات القانونية (ترخيص 481307) — الترافع أمام المحاكم واللجان، صياغة ومراجعة العقود، الاستشارات النظامية، وحوكمة الجمعيات الأهلية.',
  },
  about: {
    title: 'من نحن — المحامي عوض القحطاني للمحاماة والاستشارات القانونية',
    description:
      'تعرف على مكتب المحامي عوض القحطاني للمحاماة والاستشارات القانونية في المملكة العربية السعودية، نهجنا المهني ومبادئنا في خدمة الأفراد والمنشآت والجمعيات الأهلية.',
  },
  services: {
    title: 'الخدمات القانونية — المحامي عوض القحطاني للمحاماة والاستشارات القانونية',
    description:
      'استعرض كافة الخدمات القانونية: الترافع أمام المحاكم واللجان، صياغة ومراجعة العقود، الاستشارات النظامية، حوكمة الجمعيات الأهلية، الزكاة والتمويل الإسلامي، والتحصيل والتنفيذ.',
  },
  articles: {
    title: 'المقالات القانونية ومركز المعرفة — المحامي عوض القحطاني',
    description:
      'مركز المعرفة القانونية لمكتب المحامي عوض القحطاني: مقالات توعوية معمقة حول العقود، الترافع، الحوكمة، السندات التنفيذية، والتمويل الإسلامي في السعودية.',
  },
  contact: {
    title: 'تواصل معنا — احجز استشارتك | المحامي عوض القحطاني',
    description:
      'تواصل مع مكتب المحامي عوض القحطاني لحجز استشارة قانونية عبر الهاتف 0558482552 أو الواتساب أو البريد الإلكتروني أو زيارة المكتب.',
  },
};

function parseHashState(): { route: PageRoute; articleId: string | null } {
  const rawHash = window.location.hash.replace(/^#/, '');
  if (rawHash.startsWith('article/')) {
    const id = rawHash.slice('article/'.length);
    const exists = LEGAL_ARTICLES.some((a) => a.id === id);
    if (exists) {
      return { route: 'article-detail', articleId: id };
    }
  }
  if (SERVICE_ROUTES.includes(rawHash as ServiceRoute)) {
    return { route: rawHash as ServiceRoute, articleId: null };
  }
  if (
    rawHash === 'home' ||
    rawHash === 'about' ||
    rawHash === 'services' ||
    rawHash === 'articles' ||
    rawHash === 'contact'
  ) {
    return { route: rawHash, articleId: null };
  }
  return { route: 'home', articleId: null };
}

function updateSeoHead(
  title: string,
  description: string,
  canonicalHash: string,
  jsonLd: Record<string, unknown> | null
) {
  document.title = title;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', description);
  setMeta('meta[property="og:title"]', title);
  setMeta('meta[property="og:description"]', description);
  setMeta('meta[name="twitter:title"]', title);
  setMeta('meta[name="twitter:description"]', description);

  let canonicalEl = document.querySelector('link[rel="canonical"]');
  const fullUrl =
    window.location.origin +
    window.location.pathname +
    (canonicalHash ? `#${canonicalHash}` : '');
  if (!canonicalEl) {
    canonicalEl = document.createElement('link');
    canonicalEl.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalEl);
  }
  canonicalEl.setAttribute('href', fullUrl);

  let scriptEl = document.getElementById('route-structured-data');
  if (jsonLd) {
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = 'route-structured-data';
      scriptEl.setAttribute('type', 'application/ld+json');
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(jsonLd);
  } else if (scriptEl) {
    scriptEl.remove();
  }
}

export default function App() {
  const initial = parseHashState();
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(initial.route);
  const [activeArticleId, setActiveArticleId] = useState<string | null>(
    initial.articleId
  );
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  const activeArticle: LegalArticle | null =
    currentRoute === 'article-detail' && activeArticleId
      ? LEGAL_ARTICLES.find((a) => a.id === activeArticleId) ?? LEGAL_ARTICLES[0]
      : null;

  useEffect(() => {
    if (currentRoute === 'article-detail' && activeArticle) {
      updateSeoHead(
        `${activeArticle.title} — ${FIRM_INFO.name}`,
        activeArticle.excerpt,
        `article/${activeArticle.id}`,
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: activeArticle.title,
          description: activeArticle.excerpt,
          author: {
            '@type': 'Person',
            name: activeArticle.author,
          },
          publisher: {
            '@type': 'LegalService',
            name: FIRM_INFO.fullName,
          },
        }
      );
      return;
    }

    if (SERVICE_ROUTES.includes(currentRoute as ServiceRoute)) {
      const detail = SERVICES_DETAIL_MAP[currentRoute as ServiceRoute];
      updateSeoHead(detail.metaTitle, detail.metaDescription, detail.route, {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: detail.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
      return;
    }

    const meta = BASE_META[currentRoute as keyof typeof BASE_META] ?? BASE_META.home;
    const jsonLd =
      currentRoute === 'home'
        ? {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: HOME_FAQS.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          }
        : null;

    updateSeoHead(
      meta.title,
      meta.description,
      currentRoute === 'home' ? '' : currentRoute,
      jsonLd
    );
  }, [currentRoute, activeArticle]);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashState();
      setCurrentRoute(parsed.route);
      setActiveArticleId(parsed.articleId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (route: PageRoute) => {
    setActiveArticleId(null);
    setCurrentRoute(route);
    window.location.hash = route === 'home' ? '' : `#${route}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectArticle = (article: LegalArticle) => {
    setActiveArticleId(article.id);
    setCurrentRoute('article-detail');
    window.location.hash = `#article/${article.id}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isServiceDetail = SERVICE_ROUTES.includes(currentRoute as ServiceRoute);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased">
      <Header currentRoute={currentRoute} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentRoute === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentRoute === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {currentRoute === 'services' && <ServicesPage onNavigate={handleNavigate} />}
        {isServiceDetail && (
          <ServiceDetailPage
            service={SERVICES_DETAIL_MAP[currentRoute as ServiceRoute]}
            onNavigate={handleNavigate}
          />
        )}
        {currentRoute === 'articles' && (
          <ArticlesPage
            onNavigate={handleNavigate}
            onSelectArticle={handleSelectArticle}
          />
        )}
        {currentRoute === 'article-detail' && activeArticle && (
          <ArticleDetailPage
            article={activeArticle}
            onNavigate={handleNavigate}
            onSelectArticle={handleSelectArticle}
          />
        )}
        {currentRoute === 'contact' && (
          <ContactPage onNavigate={handleNavigate} />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenLegalDoc={(doc) => setLegalDoc(doc)}
      />

      <FloatingActions />

      <LegalModal
        legalDoc={legalDoc}
        onClose={() => setLegalDoc(null)}
      />
    </div>
  );
}
