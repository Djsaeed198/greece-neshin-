export type StaticPageKey = 'cities' | 'contact' | 'articles';

export type ToolPageSlug =
  | 'eligibility'
  | 'cost-calculator'
  | 'checklist'
  | 'salary'
  | 'greek-letter'
  | 'route-comparator'
  | 'phrasebook';

export const STATIC_PAGE_PATHS: Record<StaticPageKey, string> = {
  cities: '/شهرها',
  articles: '/اخبار-و-مقالات',
  contact: '/تماس-با-ما',
};

export const PILLAR_PAGE_PATHS: Record<string, string> = {
  'immigration-to-greece': '/مهاجرت-به-یونان',
  'immigration-methods': '/روش-های-مهاجرت-به-یونان',
  'why-greece-iran': '/درباره-یونان-نشین',
  'immigration-steps': '/مراحل-مهاجرت-به-یونان',
  'immigration-requirements': '/شرایط-مهاجرت-به-یونان',
  'immigration-costs': '/هزینه-مهاجرت-به-یونان',
  'immigration-laws': '/قوانین-مهاجرت-به-یونان',
  'greece-passport': '/اخذ-پاسپورت-یونان',
};

export const TOOL_PAGE_PATHS: Record<ToolPageSlug, string> = {
  eligibility: '/ابزارها/ارزیابی-مسیر-اقامت',
  'cost-calculator': '/ابزارها/محاسبه-گر-هزینه-و-گلدن-ویزا',
  checklist: '/ابزارها/چک-لیست-۱۰۰-روز-اول',
  salary: '/ابزارها/محاسبه-حقوق-۱۴-ماهه-یونان',
  'greek-letter': '/ابزارها/نامه-نگار-اداری-یونانی',
  'route-comparator': '/ابزارها/مقایسه-مسیرهای-اقامت',
  phrasebook: '/ابزارها/واژه-نامه-اداری-یونانی',
};

export const ARTICLES_BASE_PATH = '/مقالات';

export const ARTICLE_PERSIAN_SLUGS: Record<string, string> = {
  'news-greece-minimum-wage-2025-2026-update': 'افزایش-حداقل-دستمزد-یونان-۲۰۲۵-۲۰۲۶',
  'news-golden-visa-law-5100-conversion-surge': 'رشد-پرونده-های-۲۵۰-هزار-یورویی-گلدن-ویزا',
  'news-thessaloniki-metro-operation-impact': 'راه-اندازی-متروی-تسالونیکی-و-اجاره-مسکن',
  'news-greece-tax-5c-digital-nomad-benefits-2025': 'معافیت-مالیاتی-۵۰-درصدی-ماده-۵سی-یونان',
  'news-greek-citizenship-pegp-exam-dates-2025': 'تقویم-آزمون-تابعیت-و-پاسپورت-یونان',
  'news-greece-english-medical-programs-2025-2026': 'رشته-های-انگلیسی-پزشکی-و-مهندسی-یونان',
  'study-in-greece-2025': 'تحصیل-در-یونان-راهنمای-کامل',
  'best-universities-in-greece': 'بهترین-دانشگاه-های-یونان',
  'student-living-cost-greece': 'هزینه-تحصیل-و-زندگی-دانشجویی-در-یونان',
  'greece-university-admission-documents': 'شرایط-پذیرش-و-مدارک-دانشگاه-های-یونان',
  'scholarships-in-greece-iranian-students': 'بورسیه-های-تحصیلی-یونان-برای-ایرانیان',
  'greece-student-visa-guide': 'ویزای-دانشجویی-یونان-صفر-تا-صد',
  'work-in-greece-for-iranians': 'کار-در-یونان-برای-ایرانیان',
  'highest-paying-jobs-greece-2025': 'پردرآمدترین-مشاغل-بازار-کار-یونان',
  'greece-work-visa-guide': 'ویزای-کاری-یونان-شرایط-و-مراحل',
  'entrepreneurship-business-greece': 'کارآفرینی-و-ثبت-شرکت-در-یونان',
  'in-demand-jobs-foreigners-greece': 'مشاغل-مورد-نیاز-یونان-برای-خارجی-ها',
  'greece-golden-visa-property': 'اقامت-گلدن-ویزای-یونان-با-خرید-ملک',
  'types-of-greece-residency': 'انواع-اقامت-یونان-و-شرایط-هرکدام',
  'immigration-to-greece-step-by-step-2025': 'مهاجرت-به-یونان-راهنمای-گام-به-گام',
  'greece-citizenship-requirements': 'اخذ-تابعیت-یونان-شرایط-و-زمان',
  'family-reunification-greece': 'اقامت-خانواده-و-الحاق-اعضا-در-یونان',
  'greece-tourist-visa-iranians': 'ویزای-توریستی-یونان-برای-ایرانیان',
  'real-estate-investment-greece-iranian-guide': 'سرمایه-گذاری-در-املاک-یونان',
  'buying-property-in-athens-areas-prices': 'خرید-ملک-در-آتن-مناطق-و-قیمت-ها',
  'startup-investment-greece': 'سرمایه-گذاری-در-استارتاپ-های-یونان',
  'property-tax-laws-foreigners-greece': 'مالیات-و-قوانین-ملکی-یونان',
  'cost-of-living-greece-2025': 'هزینه-زندگی-در-یونان-جدول-کامل',
  'best-cities-greece-iranians': 'بهترین-شهرهای-یونان-برای-زندگی-ایرانیان',
  'greece-healthcare-system': 'سیستم-بهداشت-و-درمان-یونان',
  'international-schools-greece': 'مدارس-بین-المللی-در-یونان',
  'culture-lifestyle-greece': 'فرهنگ-و-آداب-زندگی-در-یونان',
  'public-transport-greece-guide': 'حمل-و-نقل-عمومی-در-یونان',
  'required-documents-immigration-greece': 'مدارک-لازم-برای-مهاجرت-به-یونان',
  'document-translation-legalization-greece': 'ترجمه-و-تایید-مدارک-برای-یونان',
  'greek-embassy-tehran-guide': 'سفارت-یونان-در-تهران-راهنمای-مراجعه',
};

const PERSIAN_TO_STATIC: Record<string, StaticPageKey> = Object.fromEntries(
  (Object.entries(STATIC_PAGE_PATHS) as Array<[StaticPageKey, string]>).map(([k, v]) => [
    v.replace(/^\/+|\/+$/g, ''),
    k,
  ])
) as Record<string, StaticPageKey>;

const PERSIAN_TO_PILLAR: Record<string, string> = Object.fromEntries(
  Object.entries(PILLAR_PAGE_PATHS).map(([k, v]) => [v.replace(/^\/+|\/+$/g, ''), k])
);

const PERSIAN_TO_TOOL: Record<string, ToolPageSlug> = Object.fromEntries(
  (Object.entries(TOOL_PAGE_PATHS) as Array<[ToolPageSlug, string]>).map(([k, v]) => [
    v.replace(/^\/+|\/+$/g, ''),
    k,
  ])
) as Record<string, ToolPageSlug>;

const PERSIAN_TO_ARTICLE: Record<string, string> = Object.fromEntries(
  Object.entries(ARTICLE_PERSIAN_SLUGS).map(([k, v]) => [v, k])
);

export function safeDecodePath(pathname: string): string {
  try {
    return decodeURIComponent(pathname).normalize('NFC');
  } catch {
    return pathname;
  }
}

export function normalizeCleanPath(pathname: string): string {
  return safeDecodePath(pathname).replace(/^\/+|\/+$/g, '');
}

export function slugifyPersian(text: string): string {
  return text
    .trim()
    .replace(/[\u200c\u200f]+/g, '-')
    .replace(/[^\u0600-\u06FF0-9a-zA-Z\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function getStaticPagePath(key: StaticPageKey): string {
  return STATIC_PAGE_PATHS[key];
}

export function getPillarPath(slug: string): string {
  return PILLAR_PAGE_PATHS[slug] ?? `/${slugifyPersian(slug)}`;
}

export function getToolPath(slug: ToolPageSlug): string {
  return TOOL_PAGE_PATHS[slug];
}

export function getArticlePath(slug: string, fallbackTitle?: string): string {
  const persianSlug =
    ARTICLE_PERSIAN_SLUGS[slug] ?? (fallbackTitle ? slugifyPersian(fallbackTitle) : slug);
  return `${ARTICLES_BASE_PATH}/${persianSlug}`;
}

export function resolveStaticPageFromPath(pathname: string): StaticPageKey | null {
  const clean = normalizeCleanPath(pathname);
  if (clean in PERSIAN_TO_STATIC) return PERSIAN_TO_STATIC[clean];
  // Legacy English URL compatibility
  if (clean === 'cities' || clean === 'contact' || clean === 'articles') return clean;
  return null;
}

export function resolvePillarSlugFromPath(pathname: string): string | null {
  const clean = normalizeCleanPath(pathname);
  if (clean in PERSIAN_TO_PILLAR) return PERSIAN_TO_PILLAR[clean];
  // Also accept alternative Persian slug for "چرا یونان‌نشین"
  if (clean === 'چرا-یونان-نشین') return 'why-greece-iran';
  // Legacy English URL compatibility
  if (clean in PILLAR_PAGE_PATHS) return clean;
  return null;
}

export function resolveToolSlugFromPath(pathname: string): ToolPageSlug | null {
  const clean = normalizeCleanPath(pathname);
  if (clean === 'ابزارها' || clean === 'tools') return 'eligibility';
  if (clean in PERSIAN_TO_TOOL) return PERSIAN_TO_TOOL[clean];
  // Legacy English URL compatibility
  if (clean.startsWith('tools/')) {
    const slug = clean.slice('tools/'.length) as ToolPageSlug;
    if (slug in TOOL_PAGE_PATHS) return slug;
  }
  return null;
}

export function resolveArticleSlugFromPath(
  pathname: string,
  validSlugs?: Set<string>
): string | null {
  const clean = normalizeCleanPath(pathname);
  const persianPrefix = `${ARTICLES_BASE_PATH.replace(/^\//, '')}/`;
  if (clean.startsWith(persianPrefix)) {
    const seg = clean.slice(persianPrefix.length);
    if (seg in PERSIAN_TO_ARTICLE) return PERSIAN_TO_ARTICLE[seg];
    if (validSlugs?.has(seg)) return seg;
  }
  // Legacy /blog/<slug> compatibility
  if (clean.startsWith('blog/')) {
    const seg = clean.slice('blog/'.length);
    if (seg in ARTICLE_PERSIAN_SLUGS || validSlugs?.has(seg)) return seg;
  }
  return null;
}

export function getAllPersianSitemapEntries(): Array<{
  path: string;
  priority: string;
  changefreq: string;
}> {
  return [
    { path: '/', priority: '1.0', changefreq: 'daily' },
    ...Object.values(STATIC_PAGE_PATHS).map((p) => ({
      path: p,
      priority: '0.9',
      changefreq: 'weekly',
    })),
    ...Object.values(PILLAR_PAGE_PATHS).map((p) => ({
      path: p,
      priority: '0.9',
      changefreq: 'weekly',
    })),
    ...Object.values(TOOL_PAGE_PATHS).map((p) => ({
      path: p,
      priority: '0.85',
      changefreq: 'weekly',
    })),
    ...Object.values(ARTICLE_PERSIAN_SLUGS).map((slug) => ({
      path: `${ARTICLES_BASE_PATH}/${slug}`,
      priority: '0.8',
      changefreq: 'weekly',
    })),
  ];
}
