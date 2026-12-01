import { useEffect, useMemo, useState } from 'react';
import type { PillarPage } from '../data/pillarPagesData';
import type { ToolkitTab } from './ToolkitHub';
import { PillarPageView } from './PillarPageView';
import { getPillarPath } from '../utils/persianRoutes';

export const PILLAR_TOPICS = [
  { slug: 'immigration-to-greece', label: 'مهاجرت به یونان', schemaType: 'Article' as const },
  { slug: 'immigration-methods', label: 'روش‌های مهاجرت به یونان چیست؟', schemaType: 'Article' as const },
  { slug: 'why-greece-iran', label: 'چرا یونان‌نشین؟', schemaType: 'AboutPage' as const },
  { slug: 'immigration-steps', label: 'مراحل مهاجرت به یونان', schemaType: 'HowTo' as const },
  { slug: 'immigration-requirements', label: 'شرایط مهاجرت به کشور یونان', schemaType: 'Article' as const },
  { slug: 'immigration-costs', label: 'هزینه مهاجرت به یونان', schemaType: 'Article' as const },
  { slug: 'immigration-laws', label: 'قوانین مهاجرت به یونان', schemaType: 'Article' as const },
  { slug: 'greece-passport', label: 'اخذ پاسپورت یونان', schemaType: 'HowTo' as const },
] as const;

export type PillarTopicSlug = (typeof PILLAR_TOPICS)[number]['slug'];

const SITE_NAME = 'یونان‌نشین';
const DEFAULT_TITLE = 'یونان‌نشین | راهنمای جامع زندگی، اقامت و امور اداری در یونان';
const DEFAULT_DESCRIPTION =
  'راهنمای مستقل و رایگان برای ایرانیان مقیم یونان: مسیرهای اقامت، AFM، AMKA، مسکن، کار، مدرسه و هزینه زندگی — با لینک مستقیم به منابع رسمی یونان.';

// In-memory cache so dynamic imports resolve once and switching pages is instant
let cachedPages: PillarPage[] | null = null;

async function loadPillarPageBySlug(slug: string): Promise<{
  page: PillarPage | null;
  allPages: PillarPage[];
}> {
  if (!cachedPages) {
    const mod = await import('../data/pillarPagesData');
    cachedPages = mod.PILLAR_PAGES;
  }
  const page = cachedPages.find((p) => p.slug === slug) ?? null;
  return { page, allPages: cachedPages };
}

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLdScript(id: string, payload: Record<string, unknown> | null) {
  const existing = document.getElementById(id) as HTMLScriptElement | null;
  if (!payload) {
    if (existing) existing.remove();
    return;
  }
  let scriptEl = existing;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = id;
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(payload);
}

function buildPillarSchemas(page: PillarPage, pageUrl: string, origin: string) {
  const topicMeta = PILLAR_TOPICS.find((t) => t.slug === page.slug);
  const fullImageUrl = page.heroImage.startsWith('http')
    ? page.heroImage
    : `${origin}${page.heroImage}`;

  const mainEntitySchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': topicMeta?.schemaType === 'AboutPage' ? 'AboutPage' : 'Article',
    '@id': `${pageUrl}#article`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': pageUrl,
    },
    headline: page.title,
    name: page.title,
    description: page.metaDescription,
    inLanguage: 'fa-IR',
    image: fullImageUrl,
    keywords: page.tags.map((t) => t.replace(/_/g, ' ')).join(', '),
    dateModified: '2026-04-01',
    author: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: `${origin}/`,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: `${origin}/`,
    },
    citation: page.officialSources.map((s) => s.url),
  };

  const breadcrumbSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'صفحه اصلی یونان‌نشین',
        item: `${origin}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'راهنمای جامع مهاجرت به یونان',
        item: `${origin}/#pillar-pages`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: page.title,
        item: pageUrl,
      },
    ],
  };

  const faqSchema: Record<string, unknown> | null =
    page.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          '@id': `${pageUrl}#faq`,
          inLanguage: 'fa-IR',
          mainEntity: page.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : null;

  const howToSchema: Record<string, unknown> | null =
    topicMeta?.schemaType === 'HowTo'
      ? {
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          '@id': `${pageUrl}#howto`,
          name: page.title,
          description: page.metaDescription,
          inLanguage: 'fa-IR',
          step: page.sections.map((sec, idx) => ({
            '@type': 'HowToStep',
            position: idx + 1,
            name: sec.title,
            text: sec.paragraphs.join(' '),
            url: `${pageUrl}#${sec.id}`,
          })),
        }
      : null;

  return {
    mainEntitySchema,
    breadcrumbSchema,
    faqSchema,
    howToSchema,
    itemType:
      topicMeta?.schemaType === 'AboutPage'
        ? 'https://schema.org/AboutPage'
        : 'https://schema.org/Article',
  };
}

export interface PillarPageManagerProps {
  slug: string;
  onBackHome: () => void;
  onSelectPillar: (slug: string) => void;
  onSelectArticle: (slug: string) => void;
  onSelectTag: (tag: string) => void;
  onOpenTool: (tab: ToolkitTab) => void;
  onRequestConsult: (topic: string) => void;
}

export function PillarPageManager({
  slug,
  onBackHome,
  onSelectPillar,
  onSelectArticle,
  onSelectTag,
  onOpenTool,
  onRequestConsult,
}: PillarPageManagerProps) {
  const [loading, setLoading] = useState<boolean>(() => !cachedPages);
  const [page, setPage] = useState<PillarPage | null>(() =>
    cachedPages ? cachedPages.find((p) => p.slug === slug) ?? null : null
  );
  const [allPages, setAllPages] = useState<PillarPage[]>(() => cachedPages ?? []);

  // Dynamically load pillar data for the requested slug
  useEffect(() => {
    let cancelled = false;
    if (!cachedPages) setLoading(true);

    loadPillarPageBySlug(slug).then(({ page: found, allPages: list }) => {
      if (cancelled) return;
      setPage(found);
      setAllPages(list);
      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  const pageOrigin = useMemo(() => {
    if (typeof window === 'undefined') return 'https://greece-iran.ir';
    return window.location.origin;
  }, []);

  const currentUrl = useMemo(() => {
    const activeSlug = page?.slug ?? slug;
    return `${pageOrigin}${getPillarPath(activeSlug)}`;
  }, [page?.slug, slug, pageOrigin]);

  const schemas = useMemo(() => {
    if (!page) return null;
    return buildPillarSchemas(page, currentUrl, pageOrigin);
  }, [page, currentUrl, pageOrigin]);

  // Synchronize document <head> SEO metadata, OG/Twitter cards, Canonical URL & Schema.org JSON-LD (Article/HowTo + BreadcrumbList + FAQPage)
  useEffect(() => {
    if (!page || !schemas) return;

    const fullTitle = `${page.title} | ${SITE_NAME}`;
    const fullImage = page.heroImage.startsWith('http')
      ? page.heroImage
      : `${pageOrigin}${page.heroImage}`;

    document.title = fullTitle;
    upsertMetaTag('name', 'description', page.metaDescription);
    upsertMetaTag('name', 'keywords', page.tags.map((t) => t.replace(/_/g, ' ')).join('، '));
    upsertMetaTag('property', 'og:type', 'article');
    upsertMetaTag('property', 'og:locale', 'fa_IR');
    upsertMetaTag('property', 'og:site_name', SITE_NAME);
    upsertMetaTag('property', 'og:title', fullTitle);
    upsertMetaTag('property', 'og:description', page.metaDescription);
    upsertMetaTag('property', 'og:url', currentUrl);
    upsertMetaTag('property', 'og:image', fullImage);
    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', fullTitle);
    upsertMetaTag('name', 'twitter:description', page.metaDescription);
    upsertMetaTag('name', 'twitter:image', fullImage);
    upsertCanonical(currentUrl);

    upsertJsonLdScript('pillar-schema-article', schemas.mainEntitySchema);
    upsertJsonLdScript('pillar-schema-breadcrumb', schemas.breadcrumbSchema);
    upsertJsonLdScript('pillar-schema-faq', schemas.faqSchema);
    upsertJsonLdScript('pillar-schema-howto', schemas.howToSchema);

    return () => {
      upsertJsonLdScript('pillar-schema-article', null);
      upsertJsonLdScript('pillar-schema-breadcrumb', null);
      upsertJsonLdScript('pillar-schema-faq', null);
      upsertJsonLdScript('pillar-schema-howto', null);
      document.title = DEFAULT_TITLE;
      upsertMetaTag('name', 'description', DEFAULT_DESCRIPTION);
      upsertMetaTag('property', 'og:type', 'website');
      upsertMetaTag('property', 'og:title', DEFAULT_TITLE);
      upsertMetaTag('property', 'og:description', DEFAULT_DESCRIPTION);
      upsertMetaTag('property', 'og:url', `${pageOrigin}/`);
      upsertMetaTag('name', 'twitter:title', DEFAULT_TITLE);
      upsertMetaTag('name', 'twitter:description', DEFAULT_DESCRIPTION);
      upsertCanonical(`${pageOrigin}/`);
    };
  }, [page, schemas, currentUrl, pageOrigin]);

  if (loading) {
    return (
      <section
        aria-busy="true"
        aria-label="در حال بارگذاری صفحه تخصصی"
        className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-6 animate-pulse"
      >
        <div className="h-56 rounded-2xl bg-greek-light dark:bg-greek-darkCard" />
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-20 rounded-xl bg-greek-light/70 dark:bg-greek-darkCard" />
          ))}
        </div>
        <div className="h-96 rounded-2xl bg-slate-100 dark:bg-greek-darkCard" />
      </section>
    );
  }

  if (!page) {
    return (
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center space-y-6">
        <h1 className="text-2xl sm:text-3xl font-black text-greek-navy dark:text-white">
          صفحه تخصصی مورد نظر یافت نشد
        </h1>
        <p className="text-sm sm:text-base text-[#5A6B7B] dark:text-slate-300">
          می‌توانید یکی از ۸ صفحه جامع راهنمای مهاجرت، قوانین، هزینه‌ها و پاسپورت یونان را انتخاب کنید:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-right">
          {(allPages.length > 0 ? allPages : PILLAR_TOPICS).map((item) => {
            const itemTitle = 'title' in item ? item.title : item.label;
            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => onSelectPillar(item.slug)}
                className="p-4 rounded-xl border border-[#D6E4F0] dark:border-slate-700 bg-white dark:bg-greek-darkCard hover:border-greek-blue text-sm font-bold text-greek-navy dark:text-white transition-colors"
              >
                {itemTitle}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={onBackHome}
          className="px-6 py-3 rounded-xl bg-greek-blue text-white text-sm font-bold hover:bg-greek-navy transition-colors"
        >
          بازگشت به صفحه اصلی
        </button>
      </section>
    );
  }

  return (
    <div
      itemScope
      itemType={schemas?.itemType ?? 'https://schema.org/Article'}
      data-pillar-slug={page.slug}
    >
      <meta itemProp="headline" content={page.title} />
      <meta itemProp="description" content={page.metaDescription} />
      <meta itemProp="inLanguage" content="fa-IR" />
      <PillarPageView
        page={page}
        onBackHome={onBackHome}
        onSelectPillar={onSelectPillar}
        onSelectArticle={onSelectArticle}
        onSelectTag={onSelectTag}
        onOpenTool={onOpenTool}
        onRequestConsult={onRequestConsult}
      />
    </div>
  );
}

export default PillarPageManager;
