import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Clock,
  Eye,
  Newspaper,
  Search,
  Tag,
  X,
} from 'lucide-react';
import { ARTICLE_CATEGORIES, Article } from '../data/articlesData';
import { getNormalizedArticleTags } from '../utils/articleContentAnalyzer';
import { getArticlePath, getStaticPagePath } from '../utils/persianRoutes';
import { SafeImage } from './MotionPrimitives';

type ContentKind = 'all' | 'news' | 'guides';
type SortMode = 'latest' | 'views' | 'quickest';

function parseReadingMinutes(readingTime: string): number {
  const english = readingTime.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)));
  const match = english.match(/\d+/);
  return match ? Number(match[0]) : 8;
}

export function ArticlesArchivePage({
  articles,
  selectedTag,
  onClearTag,
  onSelectTag,
  onSelectArticle,
  onBackHome,
  onOpenCities,
  onOpenContact,
  isBookmarked,
  onToggleBookmark,
}: {
  articles: Article[];
  selectedTag: string | null;
  onClearTag: () => void;
  onSelectTag: (tag: string) => void;
  onSelectArticle: (slug: string) => void;
  onBackHome: () => void;
  onOpenCities: () => void;
  onOpenContact: () => void;
  isBookmarked?: (slug: string) => boolean;
  onToggleBookmark?: (slug: string) => void;
}) {
  const [kind, setKind] = useState<ContentKind>('all');
  const [activeCategory, setActiveCategory] = useState<string>('همه');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortMode>('latest');

  // SEO Title, Meta Description & Schema.org Injection (CollectionPage/Blog + BreadcrumbList)
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const prevTitle = document.title;
    const pageTitle = selectedTag
      ? `مطالب با برچسب «${selectedTag}» | اخبار و مقالات یونان‌نشین`
      : 'اخبار و مقالات تخصصی مهاجرت و زندگی در یونان | آرشیو کامل — یونان‌نشین';
    const pageDesc =
      'آرشیو کامل اخبار رسمی قوانین مهاجرتی یونان و مقالات تخصصی درباره گلدن ویزا، اقامت تمکن مالی (FIP)، دیجیتال نومد، تحصیل، کار، مالیات و زندگی روزمره در یونان.';
    document.title = pageTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') ?? '';
    if (metaDesc) metaDesc.setAttribute('content', pageDesc);

    const origin = window.location.origin;
    const pageUrl = `${origin}${getStaticPagePath('articles')}`;

    const schemas = [
      {
        id: 'articles-archive-schema-blog',
        data: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: pageTitle,
          description: pageDesc,
          url: pageUrl,
          inLanguage: 'fa-IR',
          dateModified: '2026-04-01',
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: articles.length,
            itemListElement: articles.slice(0, 20).map((a, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: a.title,
              url: `${origin}${getArticlePath(a.slug, a.title)}`,
            })),
          },
        },
      },
      {
        id: 'articles-archive-schema-breadcrumb',
        data: {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'خانه', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'اخبار و مقالات', item: pageUrl },
          ],
        },
      },
    ];

    schemas.forEach(({ id, data }) => {
      let el = document.getElementById(id) as HTMLScriptElement | null;
      if (!el) {
        el = document.createElement('script');
        el.id = id;
        el.type = 'application/ld+json';
        document.head.appendChild(el);
      }
      el.textContent = JSON.stringify(data);
    });

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
      schemas.forEach(({ id }) => document.getElementById(id)?.remove());
    };
  }, [articles, selectedTag]);

  const newsCount = useMemo(
    () => articles.filter((a) => a.isNews || a.category === 'اخبار یونان').length,
    [articles]
  );
  const guidesCount = articles.length - newsCount;

  const topTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const article of articles) {
      for (const tag of getNormalizedArticleTags(article, 7, 10)) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 12)
      .map(([tag]) => tag);
  }, [articles]);

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = articles.filter((a) => {
      const isNewsItem = Boolean(a.isNews || a.category === 'اخبار یونان');
      if (kind === 'news' && !isNewsItem) return false;
      if (kind === 'guides' && isNewsItem) return false;
      if (activeCategory !== 'همه' && a.category !== activeCategory) return false;

      if (selectedTag) {
        const tags = getNormalizedArticleTags(a, 7, 10);
        const matchesTag =
          tags.includes(selectedTag) ||
          a.tags.includes(selectedTag) ||
          a.title.includes(selectedTag) ||
          a.keyword.includes(selectedTag);
        if (!matchesTag) return false;
      }

      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.keyword.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q))
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'views') return b.views - a.views;
      if (sortBy === 'quickest') {
        return parseReadingMinutes(a.readingTime) - parseReadingMinutes(b.readingTime);
      }
      return b.id - a.id;
    });
  }, [articles, kind, activeCategory, selectedTag, query, sortBy]);

  const showLeadStory =
    kind === 'all' &&
    activeCategory === 'همه' &&
    !selectedTag &&
    !query.trim() &&
    filteredArticles.length > 0;
  const leadArticle = showLeadStory ? filteredArticles.find((a) => a.featured) ?? filteredArticles[0] : null;
  const gridArticles = leadArticle
    ? filteredArticles.filter((a) => a.slug !== leadArticle.slug)
    : filteredArticles;

  const resetFilters = () => {
    setKind('all');
    setActiveCategory('همه');
    setQuery('');
    setSortBy('latest');
    onClearTag();
  };

  return (
    <div className="bg-white dark:bg-greek-darkBg min-h-screen">
      {/* 1. Editorial Page Header */}
      <section className="bg-gradient-to-b from-[#F5FAFE] to-white dark:from-[#0B1B2B] dark:to-greek-darkBg border-b border-[#D6E4F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-14">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A6B7B] dark:text-slate-400 mb-5">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1 hover:text-greek-blue dark:hover:text-greek-darkAccent transition-colors font-semibold"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>خانه</span>
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-greek-navy dark:text-white">اخبار و مقالات</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{articles.length.toLocaleString('fa-IR')} عنوان منتشرشده</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-2">
                مجله تخصصی و اتاق خبر یونان‌نشین · استاندارد تحریریه ۱۴۰۵ / ۲۰۲۶
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-greek-navy dark:text-white leading-[1.35] mb-4">
                اخبار رسمی قوانین و مقالات جامع زندگی در یونان
              </h1>
              <p className="text-sm sm:text-base text-[#5A6B7B] dark:text-slate-300 leading-8">
                جدیدترین مصوبات وزارت مهاجرت یونان، تحلیل قوانین گلدن ویزا و مالیات، و راهنماهای
                عملی برای تحصیل، کار، اجاره خانه و امور اداری — همگی مستند به پورتال‌های رسمی دولت
                یونان.
              </p>
            </div>

            {/* Compact Editorial Counts */}
            <div className="flex items-center gap-6 shrink-0 border-t lg:border-t-0 lg:border-r border-[#D6E4F0] dark:border-slate-800 pt-4 lg:pt-0 lg:pr-6">
              <div>
                <p className="text-2xl font-black text-greek-navy dark:text-white tabular-nums">
                  {newsCount.toLocaleString('fa-IR')}
                </p>
                <p className="text-xs text-[#5A6B7B] dark:text-slate-400 mt-0.5">خبر رسمی یونان</p>
              </div>
              <div>
                <p className="text-2xl font-black text-greek-blue dark:text-greek-darkAccent tabular-nums">
                  {guidesCount.toLocaleString('fa-IR')}
                </p>
                <p className="text-xs text-[#5A6B7B] dark:text-slate-400 mt-0.5">راهنمای تخصصی</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sticky Filter Toolbar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#D6E4F0] dark:border-slate-800">
          {/* Kind Segmented Switch */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-slate-100 dark:bg-greek-darkCard w-fit">
            {[
              { id: 'all' as ContentKind, label: `همه مطالب (${articles.length.toLocaleString('fa-IR')})`, icon: BookOpen },
              { id: 'news' as ContentKind, label: `فقط اخبار (${newsCount.toLocaleString('fa-IR')})`, icon: Newspaper },
              { id: 'guides' as ContentKind, label: `مقالات راهنما (${guidesCount.toLocaleString('fa-IR')})`, icon: BookOpen },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setKind(tab.id);
                    if (tab.id !== 'all') setActiveCategory('همه');
                  }}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                    kind === tab.id
                      ? 'bg-greek-blue text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-greek-navy dark:hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:flex-initial">
              <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="جستجو در عنوان، کلیدواژه یا برچسب..."
                className="w-full sm:w-64 rounded-xl border border-[#D6E4F0] dark:border-slate-700 bg-slate-50 dark:bg-greek-darkCard pr-9 pl-3 py-2 text-xs text-slate-900 dark:text-white focus:border-greek-blue focus:outline-none"
              />
            </div>

            <select
              aria-label="مرتب‌سازی مقالات"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortMode)}
              className="rounded-xl border border-[#D6E4F0] dark:border-slate-700 bg-slate-50 dark:bg-greek-darkCard px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100"
            >
              <option value="latest">مرتب‌سازی: جدیدترین‌ها</option>
              <option value="views">مرتب‌سازی: پربازدیدترین‌ها</option>
              <option value="quickest">مرتب‌سازی: سریع‌ترین مطالعه</option>
            </select>
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap items-center gap-2 pt-4">
          {ARTICLE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCategory(cat);
                if (cat === 'اخبار یونان') setKind('all');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeCategory === cat
                  ? 'bg-greek-navy text-white dark:bg-greek-blue'
                  : 'bg-slate-50 dark:bg-greek-darkCard text-slate-700 dark:text-slate-300 border border-[#D6E4F0] dark:border-slate-800 hover:border-greek-blue'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Popular Topic Tags Row */}
        <div className="flex flex-wrap items-center gap-2 pt-4 text-xs">
          <span className="inline-flex items-center gap-1 font-bold text-[#5A6B7B] dark:text-slate-400">
            <Tag className="w-3.5 h-3.5 text-greek-blue dark:text-greek-darkAccent" />
            موضوعات پرتکرار:
          </span>
          {topTags.map((tag) => {
            const isTagActive = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => (isTagActive ? onClearTag() : onSelectTag(tag))}
                className={`px-2.5 py-1 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  isTagActive
                    ? 'bg-greek-blue text-white font-bold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-greek-blue dark:hover:text-greek-darkAccent hover:bg-greek-light dark:hover:bg-greek-darkCard'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

        {/* Active Tag Filter Notice */}
        {selectedTag && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-greek-light/80 dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-700 text-xs">
            <span className="font-bold text-greek-navy dark:text-white">
              نمایش مطالب مرتبط با برچسب: «{selectedTag}» ({filteredArticles.length.toLocaleString('fa-IR')} نتیجه)
            </span>
            <button
              type="button"
              onClick={onClearTag}
              className="inline-flex items-center gap-1 font-bold text-greek-blue dark:text-greek-darkAccent hover:underline"
            >
              <X className="w-3.5 h-3.5" />
              <span>حذف فیلتر برچسب</span>
            </button>
          </div>
        )}
      </section>

      {/* 3. Featured Lead Editorial Story */}
      {leadArticle && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-8">
          <article className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-[#D6E4F0] dark:border-slate-800 bg-[#F8FBFE] dark:bg-greek-darkCard items-stretch">
            <div className="lg:col-span-6 relative min-h-[240px] lg:min-h-[340px]">
              <SafeImage
                src={leadArticle.image}
                alt={leadArticle.imageAlt}
                loading="eager"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-greek-navy/45 via-transparent to-transparent" />
            </div>

            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A6B7B] dark:text-slate-400 mb-3">
                  <span className="font-bold text-greek-blue dark:text-greek-darkAccent">
                    مطلب برگزیده
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{leadArticle.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadArticle.publishedAt}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadArticle.readingTime}</span>
                </div>

                <h2 className="text-xl sm:text-2xl font-black text-greek-navy dark:text-white leading-snug mb-3">
                  <button
                    type="button"
                    onClick={() => onSelectArticle(leadArticle.slug)}
                    className="text-right hover:text-greek-blue dark:hover:text-greek-darkAccent transition-colors"
                  >
                    {leadArticle.title}
                  </button>
                </h2>

                <p className="text-sm text-[#5A6B7B] dark:text-slate-300 leading-8 mb-4">
                  {leadArticle.excerpt}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#D6E4F0] dark:border-slate-800">
                <div className="flex items-center gap-3 text-xs text-[#5A6B7B] dark:text-slate-400">
                  <span className="font-bold text-greek-navy dark:text-white">
                    {leadArticle.author.name}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Eye className="w-3.5 h-3.5" />
                    {leadArticle.views.toLocaleString('fa-IR')} بازدید
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {onToggleBookmark && (
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(leadArticle.slug)}
                      aria-label="ذخیره در لیست مطالعه"
                      className={`p-2 rounded-xl border transition-colors ${
                        isBookmarked?.(leadArticle.slug)
                          ? 'bg-greek-blue text-white border-greek-blue'
                          : 'border-[#D6E4F0] dark:border-slate-700 text-[#5A6B7B] dark:text-slate-300 hover:border-greek-blue'
                      }`}
                    >
                      <Bookmark className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onSelectArticle(leadArticle.slug)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-greek-blue hover:bg-greek-navy text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>مطالعه کامل مقاله</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        </section>
      )}

      {/* 4. Full Articles & News Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="flex items-center justify-between text-xs text-[#5A6B7B] dark:text-slate-400 mb-5">
          <span className="tabular-nums">
            نمایش <strong className="text-greek-navy dark:text-white">{filteredArticles.length.toLocaleString('fa-IR')}</strong> مطلب از{' '}
            {articles.length.toLocaleString('fa-IR')}
          </span>
          {(kind !== 'all' || activeCategory !== 'همه' || query || selectedTag) && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-bold text-greek-blue dark:text-greek-darkAccent hover:underline"
            >
              پاک کردن همه فیلترها
            </button>
          )}
        </div>

        {filteredArticles.length === 0 ? (
          <div className="rounded-2xl border border-[#D6E4F0] dark:border-slate-800 p-12 text-center space-y-3">
            <p className="text-base font-extrabold text-greek-navy dark:text-white">
              مقاله یا خبری با این معیار پیدا نشد
            </p>
            <p className="text-xs text-[#5A6B7B] dark:text-slate-400">
              عبارت جستجو را تغییر دهید یا همه دسته‌بندی‌ها را نمایش دهید.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 rounded-xl bg-greek-blue text-white text-xs font-bold"
            >
              نمایش همه اخبار و مقالات
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gridArticles.map((article) => {
              const saved = isBookmarked?.(article.slug) ?? false;
              const tags = getNormalizedArticleTags(article, 7, 10).slice(0, 3);
              return (
                <article
                  key={article.slug}
                  className="group rounded-2xl border border-[#D6E4F0] dark:border-slate-800 bg-white dark:bg-greek-darkCard overflow-hidden flex flex-col justify-between hover:border-greek-blue/60 transition-all"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-900">
                      <SafeImage
                        src={article.image}
                        alt={article.imageAlt}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      {onToggleBookmark && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleBookmark(article.slug);
                          }}
                          aria-label={saved ? 'حذف از لیست مطالعه' : 'ذخیره در لیست مطالعه'}
                          className={`absolute top-3 left-3 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm transition-colors ${
                            saved
                              ? 'bg-greek-blue text-white'
                              : 'bg-white/90 dark:bg-greek-darkBg/90 text-slate-700 dark:text-slate-200 hover:bg-greek-blue hover:text-white'
                          }`}
                        >
                          <Bookmark className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    <div className="p-5">
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#5A6B7B] dark:text-slate-400 mb-2">
                        <span className="font-bold text-greek-blue dark:text-greek-darkAccent">
                          {article.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{article.publishedAt}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {article.readingTime}
                        </span>
                      </div>

                      <h3 className="text-base font-extrabold text-greek-navy dark:text-white leading-snug mb-2.5">
                        <button
                          type="button"
                          onClick={() => onSelectArticle(article.slug)}
                          className="text-right hover:text-greek-blue dark:hover:text-greek-darkAccent transition-colors"
                        >
                          {article.title}
                        </button>
                      </h3>

                      <p className="text-xs text-[#5A6B7B] dark:text-slate-300 leading-6 line-clamp-3 mb-4">
                        {article.excerpt}
                      </p>

                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-[#5A6B7B] dark:text-slate-400">
                        {tags.map((tag) => (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => onSelectTag(tag)}
                            className="hover:text-greek-blue dark:hover:text-greek-darkAccent transition-colors"
                          >
                            #{tag.replace(/\s+/g, '_')}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-[#5A6B7B] dark:text-slate-400 inline-flex items-center gap-1 tabular-nums">
                      <Eye className="w-3.5 h-3.5" />
                      {article.views.toLocaleString('fa-IR')}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectArticle(article.slug)}
                      className="inline-flex items-center gap-1 font-bold text-greek-blue dark:text-greek-darkAccent group-hover:gap-2 transition-all"
                    >
                      <span>ادامه مطلب</span>
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Bottom Editorial Cross-Link Bar */}
        <div className="mt-12 rounded-2xl bg-[#F5FAFE] dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <h3 className="text-lg font-extrabold text-greek-navy dark:text-white mb-1">
              موضوع خاصی مد نظرتان است که هنوز در آرشیو نیست؟
            </h3>
            <p className="text-xs sm:text-sm text-[#5A6B7B] dark:text-slate-300 leading-7">
              پیشنهاد مقاله یا پرسش تخصصی خود را برای تحریریه بفرستید یا شهرهای یونان را با هم
              مقایسه کنید.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenCities}
              className="px-4 py-2.5 rounded-xl border border-greek-blue text-greek-blue dark:text-greek-darkAccent dark:border-greek-darkAccent text-xs font-bold hover:bg-greek-blue hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              مقایسه شهرهای یونان
            </button>
            <button
              type="button"
              onClick={onOpenContact}
              className="px-4 py-2.5 rounded-xl bg-greek-blue text-white hover:bg-greek-navy text-xs font-bold transition-colors whitespace-nowrap shrink-0"
            >
              پیشنهاد موضوع به تحریریه
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
