import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Bookmark, BookOpen, Hash, Search, X } from 'lucide-react';
import { ARTICLE_CATEGORIES, Article } from '../data/articlesData';
import { FadeUp, SafeImage } from './MotionPrimitives';

type SortMode = 'newest' | 'popular' | 'shortest';

export function ArticlesSection({
  articles,
  onSelectArticle,
  onOpenSearch,
  selectedTag = null,
  onClearTag,
  onSelectTag,
  isBookmarked,
  onToggleBookmark,
}: {
  articles: Article[];
  onSelectArticle: (slug: string) => void;
  onOpenSearch: () => void;
  selectedTag?: string | null;
  onClearTag?: () => void;
  onSelectTag?: (tag: string) => void;
  isBookmarked?: (slug: string) => boolean;
  onToggleBookmark?: (slug: string) => void;
}) {
  const [activeCategory, setActiveCategory] = useState<string>('همه مقالات');
  const [sortBy, setSortBy] = useState<SortMode>('newest');
  const [page, setPage] = useState<number>(1);

  const perPage = 9;

  const filtered = useMemo(() => {
    let base =
      activeCategory === 'همه مقالات'
        ? articles
        : articles.filter((a) => a.category === activeCategory);

    if (selectedTag) {
      const normalized = selectedTag.replace(/^#+/, '').toLowerCase();
      const spaced = normalized.replace(/_/g, ' ');
      base = articles.filter(
        (a) =>
          a.tags.some((t) => t.toLowerCase().includes(normalized)) ||
          a.title.toLowerCase().includes(spaced) ||
          a.keyword.toLowerCase().includes(spaced) ||
          a.category.toLowerCase().includes(spaced)
      );
    }

    const copy = [...base];
    if (sortBy === 'popular') {
      copy.sort((a, b) => b.views - a.views);
    } else if (sortBy === 'shortest') {
      copy.sort((a, b) => a.wordCount - b.wordCount);
    } else {
      copy.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || b.id - a.id);
    }
    return copy;
  }, [articles, activeCategory, sortBy, selectedTag]);

  // Dynamic "پیشنهاد مطالعه" (Related / Recommended Posts) inside the articles section
  const recommendedReads = useMemo(() => {
    const pool =
      activeCategory === 'همه مقالات'
        ? articles
        : articles.filter((a) => a.category === activeCategory);
    return [...pool]
      .sort((a, b) => b.views - a.views)
      .slice(0, 3);
  }, [articles, activeCategory]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice((currentPage - 1) * perPage, currentPage * perPage);

  const handleCategoryChange = (cat: string) => {
    onClearTag?.();
    setActiveCategory(cat);
    setPage(1);
  };

  return (
    <section id="articles" className="max-w-7xl mx-auto px-4 sm:px-6 py-14 scroll-mt-20">
      <FadeUp>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7">
          <div>
            <p className="text-xs font-semibold text-greek-blue dark:text-greek-darkAccent mb-1.5">
              کتابخانه جامع اخبار و مقالات یونان ({articles.length.toLocaleString('fa-IR')} مطلب کامل بالای ۵۰۰ کلمه)
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-greek-navy dark:text-white">
              اخبار، مقالات تصویری تحصیل، اقامت، سرمایه‌گذاری و زندگی
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-greek-darkCard text-xs font-medium text-slate-600 dark:text-slate-300 hover:border-greek-blue transition-colors"
            >
              <Search className="w-3.5 h-3.5" />
              <span>جستجو در مقالات و اخبار</span>
            </button>

            <select
              aria-label="مرتب‌سازی مقالات"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortMode)}
              className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-greek-darkCard text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              <option value="newest">پیشنهادی و جدیدترین</option>
              <option value="popular">پربازدیدترین</option>
              <option value="shortest">کمترین زمان مطالعه</option>
            </select>
          </div>
        </div>

        {/* Category filter bar with animated active underline */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 border-b border-slate-200 dark:border-slate-800">
          {ARTICLE_CATEGORIES.map((cat) => {
            const isActive = !selectedTag && activeCategory === cat;
            const count =
              cat === 'همه مقالات'
                ? articles.length
                : articles.filter((a) => a.category === cat).length;

            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`relative px-3.5 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-greek-blue dark:text-greek-darkAccent'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span>{cat}</span>
                <span className="mr-1.5 text-[11px] opacity-70 tabular-nums">
                  ({count.toLocaleString('fa-IR')})
                </span>
                {isActive && (
                  <motion.span
                    layoutId="article-cat-underline"
                    className="absolute bottom-0 inset-x-2 h-0.5 bg-greek-blue dark:bg-greek-darkAccent rounded-full"
                    transition={{ duration: 0.25 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Tag Filter Banner */}
        {selectedTag && (
          <div className="mb-6 px-4 py-3 rounded-xl bg-greek-light dark:bg-greek-darkCard border border-greek-blue/25 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-greek-navy dark:text-white">
              <Hash className="w-4 h-4 text-greek-blue dark:text-greek-darkAccent" />
              <span>
                مطالب مرتبط با برچسب <span className="text-greek-blue dark:text-greek-darkAccent">#{selectedTag}</span> (
                {filtered.length.toLocaleString('fa-IR')} نتیجه)
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                onClearTag?.();
                setPage(1);
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white dark:bg-greek-darkBg border border-[#D6E4F0] dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-greek-blue"
            >
              <X className="w-3.5 h-3.5" />
              <span>نمایش همه مقالات</span>
            </button>
          </div>
        )}

        {/* Recommended / Related Posts Strip inside Articles Page (پیشنهاد مطالعه سردبیر) */}
        {!selectedTag && recommendedReads.length > 0 && (
          <div className="mb-8 p-5 rounded-2xl bg-greek-light/65 dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-greek-blue dark:text-greek-darkAccent" />
                <h3 className="text-sm sm:text-base font-extrabold text-greek-navy dark:text-white">
                  پیشنهاد مطالعه سردبیر {activeCategory !== 'همه مقالات' ? `در ${activeCategory}` : '(پرمخاطب‌ترین مطالب)'}
                </h3>
              </div>
              <span className="text-[11px] font-medium text-[#5A6B7B] dark:text-slate-400">
                انتخاب‌شده بر اساس بیشترین مطالعه کاربران
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {recommendedReads.map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => onSelectArticle(item.slug)}
                  className="group text-right bg-white dark:bg-greek-darkBg border border-[#D6E4F0] dark:border-slate-800 hover:border-greek-blue rounded-xl p-3.5 flex items-center gap-3.5 transition-colors"
                >
                  <div className="w-16 h-14 rounded-lg overflow-hidden shrink-0">
                    <SafeImage
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="block text-[11px] font-semibold text-greek-blue dark:text-greek-darkAccent">
                      {item.category} · {item.readingTime}
                    </span>
                    <span className="block text-xs sm:text-sm font-bold text-greek-navy dark:text-white line-clamp-2 mt-0.5 leading-5">
                      {item.title}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Articles Grid */}
        {paginated.length === 0 ? (
          <div className="py-12 text-center rounded-2xl border border-dashed border-[#D6E4F0] dark:border-slate-700">
            <p className="text-sm font-bold text-greek-navy dark:text-white">
              مقاله‌ای با این برچسب پیدا نشد.
            </p>
            <button
              type="button"
              onClick={() => onClearTag?.()}
              className="mt-3 px-4 py-2 rounded-xl bg-greek-blue text-white text-xs font-bold"
            >
              بازگشت به فهرست همه مقالات
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginated.map((article) => (
              <article
                key={article.slug}
                onClick={() => onSelectArticle(article.slug)}
                className="group cursor-pointer bg-white dark:bg-greek-darkCard border border-slate-200/90 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col hover:-translate-y-1.5 hover:shadow-lg hover:shadow-greek-navy/5 transition-all duration-300"
              >
                {/* 3:2 Thumbnail with hover overlay & bookmark toggle */}
                <div className="relative aspect-[3/2] overflow-hidden bg-greek-light dark:bg-greek-darkBg">
                  <SafeImage
                    src={article.image}
                    alt={article.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-greek-navy/75 via-greek-navy/15 to-transparent opacity-75 group-hover:opacity-90 transition-opacity" />
                  {onToggleBookmark && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleBookmark(article.slug);
                      }}
                      aria-label={
                        isBookmarked?.(article.slug)
                          ? `حذف ${article.title} از لیست مطالعه`
                          : `ذخیره ${article.title} در لیست مطالعه`
                      }
                      title={isBookmarked?.(article.slug) ? 'ذخیره‌شده در لیست مطالعه' : 'ذخیره برای بعد'}
                      className={`absolute top-3 left-3 w-8 h-8 rounded-lg backdrop-blur-sm flex items-center justify-center transition-colors ${
                        isBookmarked?.(article.slug)
                          ? 'bg-greek-blue text-white'
                          : 'bg-greek-navy/65 text-white hover:bg-greek-blue'
                      }`}
                    >
                      <Bookmark
                        className={`w-4 h-4 ${isBookmarked?.(article.slug) ? 'fill-current' : ''}`}
                      />
                    </button>
                  )}
                  <div className="absolute bottom-3 inset-x-4 flex items-center justify-between text-xs text-white">
                    <span className="font-semibold">{article.category}</span>
                    <span className="inline-flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 font-medium">
                      <span>{article.isNews ? 'مطالعه خبر' : 'مطالعه مقاله'}</span>
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2">
                      <span>{article.publishedAt}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readingTime}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{article.views.toLocaleString('fa-IR')} بازدید</span>
                    </div>

                    <h3 className="text-base sm:text-lg font-extrabold text-greek-navy dark:text-white leading-snug mb-2.5">
                      <span className="link-underline">{article.title}</span>
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-6 line-clamp-2">
                      {article.excerpt}
                    </p>

                    {/* Preview of top 2 clickable tags */}
                    {article.tags.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {article.tags.slice(0, 2).map((tag) => (
                          <button
                            key={tag}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectTag?.(tag);
                            }}
                            className="text-[11px] font-medium text-greek-blue dark:text-greek-darkAccent hover:underline"
                          >
                            #{tag}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-slate-500 dark:text-slate-400">
                      نویسنده: {article.author.name}
                    </span>
                    <span className="font-semibold text-greek-blue dark:text-greek-darkAccent">
                      ادامه ←
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-9 flex items-center justify-center gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => {
                  setPage(p);
                  document.getElementById('articles')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`w-10 h-10 rounded-xl text-sm font-bold tabular-nums transition-colors ${
                  p === currentPage
                    ? 'bg-greek-blue text-white'
                    : 'bg-white dark:bg-greek-darkCard border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-greek-blue'
                }`}
              >
                {p.toLocaleString('fa-IR')}
              </button>
            ))}
          </div>
        )}
      </FadeUp>
    </section>
  );
}
