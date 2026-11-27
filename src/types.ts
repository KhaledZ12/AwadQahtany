export type ServiceRoute =
  | 'service-litigation'
  | 'service-contracts'
  | 'service-consultations'
  | 'service-governance'
  | 'service-zakat-finance'
  | 'service-enforcement';

export type PageRoute =
  | 'home'
  | 'about'
  | 'services'
  | ServiceRoute
  | 'articles'
  | 'article-detail'
  | 'contact';

export type LegalDocType = 'privacy' | 'terms' | null;

export interface LegalService {
  id: string;
  title: string;
  shortDesc: string;
  detailedDesc: string;
  highlights: string[];
  ctaLabel: string;
  icon: string;
  image: string;
  imageAlt: string;
  targetRoute: ServiceRoute;
  selectValue: string;
}

export interface ServiceDetailData {
  route: ServiceRoute;
  id: string;
  breadcrumbLabel: string;
  metaTitle: string;
  metaDescription: string;
  // 1. Detailed introduction
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  heroImageAlt: string;
  whatsappUrl: string;
  // 2. Nature and scope of the service
  scopeTitle: string;
  scopeParagraphs: string[];
  scopeAreas: string[];
  scopeImage: string;
  scopeImageAlt: string;
  // 3. Why the service is important
  whyMattersTitle: string;
  whyMattersIntro: string;
  whyMattersPoints: { icon: string; title: string; desc: string }[];
  // 4. Common situations
  commonSituationsTitle: string;
  commonSituationsIntro: string;
  commonSituations: { title: string; desc: string }[];
  // 5. Relevant legal considerations
  considerationsTitle: string;
  considerationsIntro: string;
  considerations: string[];
  considerationsImage: string;
  considerationsImageAlt: string;
  // 6. Documents and information that may be relevant
  documentsTitle: string;
  documentsIntro: string;
  relevantDocuments: string[];
  // 7. How the service is approached
  processTitle: string;
  processIntro: string;
  processSteps: { step: string; title: string; desc: string }[];
  // 8. Frequently asked questions
  faqs: FaqItem[];
  // 10. Strong contact CTA
  ctaTitle: string;
  ctaSubtitle: string;
  selectValue: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  subheading?: string;
  paragraphs: string[];
  bullets?: string[];
  example?: {
    title: string;
    body: string;
  };
}

export interface LegalArticle {
  id: string;
  title: string;
  category: 'العقود' | 'الاستشارات والترافع' | 'الحوكمة' | 'التحصيل والتمويل';
  readTime: string;
  excerpt: string;
  author: string;
  image: string;
  imageAlt: string;
  intro: string;
  sections: ArticleSection[];
  practicalConsiderations: string[];
  conclusion: string;
  relatedIds: string[];
  relatedServiceRoute: ServiceRoute;
  relatedServiceLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  defaultOpen?: boolean;
}
