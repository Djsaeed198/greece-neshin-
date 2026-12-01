import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Clock,
  Newspaper,
  Pause,
  Play,
  Trash2,
  X,
} from 'lucide-react';
import type { Article } from '../data/articlesData';
import { getArticlePath } from '../utils/persianRoutes';

type TrackerFilter = 'all' | 'news' | 'articles';

const BOOKMARKS_STORAGE_KEY = 'younan_bookmarks_v1';

/* -------------------------------------------------------------------------- */
/* Persistent Reading List / Bookmarks Hook                                   */
/* -------------------------------------------------------------------------- */
export function useBookmarks() {
  const [savedSlugs, setSavedSlugs] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem(BOOKMARKS_STORAGE_KEY);
      const parsed = raw ? (JSON.parse(raw) as unknown) : [];
      return Array.isArray(parsed) ? parsed.filter((s): s is string => typeof s === 'string') : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(savedSlugs));
    } catch {
      // ignore storage errors
    }
  }, [savedSlugs]);

  const toggleBookmark = useCallback((slug: string) => {
    setSavedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [slug, ...prev]
    );
  }, []);

  const isBookmarked = useCallback((slug: string) => savedSlugs.includes(slug), [savedSlugs]);

  const clearBookmarks = useCallback(() => setSavedSlugs([]), []);

  return { savedSlugs, toggleBookmark, isBookmarked, clearBookmarks };
}

/* -------------------------------------------------------------------------- */
/* Live Athens Time Hook (Compact for Top Tracker Bar)                        */
/* -------------------------------------------------------------------------- */
function useCompactAthensClock() {
  const [time, setTime] = useState('۱۳:۰۰');

  useEffect(() => {
    const update = () => {
      try {
        const parts = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Europe/Athens',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).formatToParts(new Date());
        const h = parts.find((p) => p.type === 'hour')?.value ?? '12';
        const m = parts.find((p) => p.type === 'minute')?.value ?? '00';
        setTime(`${h}:${m}`.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]));
      } catch {
        setTime('۱۳:۰۰');
      }
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return time;
}

/* -------------------------------------------------------------------------- */
/* News & Articles Slider Tracker Bar (Positioned Above Main Menu)            */
/* -------------------------------------------------------------------------- */
export function NewsTrackerBar({
  articles,
  onSelectArticle,
  onViewAllNews,
}: {
  articles: Article[];
  onSelectArticle: (slug: string) => void;
  onViewAllNews: () => void;
}) {
  const shouldReduce = useReducedMotion();
  const athensTime = useCompactAthensClock();
  const [filter, setFilter] = useState<TrackerFilter>('all');
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [direction, setDirection] = useState<1 | -1>(1);

  // Build ordered feed: published Greek news first, then latest featured guides
  const feedItems = useMemo(() => {
    const newsItems = articles.filter((a) => a.isNews || a.category === 'اخبار یونان');
    const guideItems = articles
      .filter((a) => !a.isNews && a.category !== 'اخبار یونان')
      .sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || b.id - a.id);

    if (filter === 'news') return newsItems;
    if (filter === 'articles') return guideItems.slice(0, 12);
    return [...newsItems, ...guideItems.slice(0, 8)];
  }, [articles, filter]);

  const safeIndex = feedItems.length > 0 ? index % feedItems.length : 0;
  const activeItem = feedItems[safeIndex] ?? null;

  useEffect(() => {
    setIndex(0);
  }, [filter]);

  const handleNext = useCallback(() => {
    if (feedItems.length <= 1) return;
    setDirection(1);
    setIndex((prev) => (prev + 1) % feedItems.length);
  }, [feedItems.length]);

  const handlePrev = useCallback(() => {
    if (feedItems.length <= 1) return;
    setDirection(-1);
    setIndex((prev) => (prev - 1 + feedItems.length) % feedItems.length);
  }, [feedItems.length]);

  // Auto-slide every 5 seconds unless paused or hovered
  useEffect(() => {
    if (paused || hovered || feedItems.length <= 1) return;
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % feedItems.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused, hovered, feedItems.length]);

  if (!activeItem) return null;

  return (
    <div
      role="region"
      aria-label="نوار خبر و تازه‌ترین مقالات منتشرشده یونان‌نشین"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="bg-greek-navy text-white border-b border-white/12 text-xs"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 min-h-[42px] py-1.5 flex items-center justify-between gap-3">
        {/* Right side (RTL start): Label + compact segmented filter */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onViewAllNews}
            className="inline-flex items-center gap-1.5 font-extrabold text-white hover:text-blue-200 transition-colors whitespace-nowrap"
          >
            <Newspaper className="w-3.5 h-3.5 text-sky-300 shrink-0" />
            <span>تازه‌های یونان‌نشین</span>
          </button>

          <div
            role="tablist"
            aria-label="فیلتر نوار خبر"
            className="hidden md:inline-flex items-center rounded-md bg-white/10 p-0.5"
          >
            {(
              [
                { id: 'all', label: 'همه' },
                { id: 'news', label: 'اخبار' },
                { id: 'articles', label: 'مقالات' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-colors whitespace-nowrap ${
                  filter === tab.id
                    ? 'bg-white text-greek-navy'
                    : 'text-blue-100 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <span className="hidden sm:inline text-white/25" aria-hidden="true">
            |
          </span>
        </div>

        {/* Center: Smooth Animated Headline Slider with Direct Article Link */}
        <div className="flex-1 min-w-0 overflow-hidden h-6 flex items-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.a
              key={`${filter}-${activeItem.slug}`}
              href={getArticlePath(activeItem.slug, activeItem.title)}
              onClick={(e) => {
                e.preventDefault();
                onSelectArticle(activeItem.slug);
              }}
              initial={
                shouldReduce
                  ? { opacity: 0 }
                  : { opacity: 0, y: direction > 0 ? 12 : -12 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                shouldReduce
                  ? { opacity: 0 }
                  : { opacity: 0, y: direction > 0 ? -12 : 12 }
              }
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="group flex items-center gap-2 min-w-0 w-full text-blue-50 hover:text-white transition-colors"
            >
              <span className="text-[11px] font-bold text-sky-300 whitespace-nowrap shrink-0">
                {activeItem.isNews || activeItem.category === 'اخبار یونان' ? 'خبر' : activeItem.category}
              </span>
              <span className="text-white/35 shrink-0" aria-hidden="true">
                ·
              </span>
              <span className="truncate font-semibold text-xs sm:text-[13px] group-hover:underline underline-offset-4">
                {activeItem.title}
              </span>
              <span className="hidden lg:inline text-[11px] text-blue-200/80 whitespace-nowrap shrink-0">
                ({activeItem.publishedAt})
              </span>
              <ArrowLeft className="w-3.5 h-3.5 text-sky-300 shrink-0 opacity-75 group-hover:-translate-x-0.5 transition-transform hidden sm:inline" />
            </motion.a>
          </AnimatePresence>
        </div>

        {/* Left side (RTL end): Slider Controls + Counter + Compact Athens Clock */}
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="hidden sm:inline text-[11px] text-blue-200/85 tabular-nums ml-1">
            {(safeIndex + 1).toLocaleString('fa-IR')} / {feedItems.length.toLocaleString('fa-IR')}
          </span>

          <button
            type="button"
            onClick={handlePrev}
            aria-label="خبر یا مقاله قبلی"
            className="w-6 h-6 rounded hover:bg-white/15 flex items-center justify-center text-blue-100 hover:text-white transition-colors"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'ادامه حرکت خودکار نوار خبر' : 'توقف موقت نوار خبر'}
            className="w-6 h-6 rounded hover:bg-white/15 flex items-center justify-center text-blue-100 hover:text-white transition-colors"
          >
            {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="خبر یا مقاله بعدی"
            className="w-6 h-6 rounded hover:bg-white/15 flex items-center justify-center text-blue-100 hover:text-white transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>

          <span className="hidden xl:inline text-white/20 mx-1" aria-hidden="true">
            |
          </span>

          <div className="hidden xl:flex items-center gap-1.5 text-[11px] text-blue-100 whitespace-nowrap tabular-nums">
            <Clock className="w-3.5 h-3.5 text-sky-300 shrink-0" />
            <span>آتن {athensTime}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Saved Reading List (Bookmarks) Slide-Over Drawer                           */
/* -------------------------------------------------------------------------- */
export function BookmarksDrawer({
  open,
  onClose,
  savedSlugs,
  articles,
  onSelectArticle,
  onRemoveBookmark,
  onClearAll,
}: {
  open: boolean;
  onClose: () => void;
  savedSlugs: string[];
  articles: Article[];
  onSelectArticle: (slug: string) => void;
  onRemoveBookmark: (slug: string) => void;
  onClearAll: () => void;
}) {
  const savedArticles = useMemo(
    () =>
      savedSlugs
        .map((slug) => articles.find((a) => a.slug === slug))
        .filter((a): a is Article => Boolean(a)),
    [savedSlugs, articles]
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="لیست مطالعه و مقالات نشان‌شده"
          className="fixed inset-0 z-50 flex justify-end bg-greek-navy/45 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white dark:bg-greek-darkBg h-full shadow-2xl border-r border-[#D6E4F0] dark:border-slate-800 flex flex-col"
          >
            <div className="px-5 py-4 border-b border-[#D6E4F0] dark:border-slate-800 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Bookmark className="w-4 h-4 text-greek-blue dark:text-greek-darkAccent" />
                <h2 className="text-base font-extrabold text-greek-navy dark:text-white">
                  لیست مطالعه من ({savedArticles.length.toLocaleString('fa-IR')})
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="بستن لیست مطالعه"
                className="w-8 h-8 rounded-lg hover:bg-greek-light dark:hover:bg-greek-darkCard flex items-center justify-center text-slate-600 dark:text-slate-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {savedArticles.length === 0 ? (
                <div className="py-12 text-center space-y-3">
                  <div className="w-12 h-12 mx-auto rounded-xl bg-greek-light dark:bg-greek-darkCard text-greek-blue dark:text-greek-darkAccent flex items-center justify-center">
                    <Bookmark className="w-5 h-5" />
                  </div>
                  <p className="text-sm font-bold text-greek-navy dark:text-white">
                    هنوز مقاله‌ای را نشان نکرده‌اید
                  </p>
                  <p className="text-xs text-[#5A6B7B] dark:text-slate-400 leading-6 max-w-xs mx-auto">
                    روی آیکون نشان‌کردن در کارت مقالات یا صفحه هر راهنما کلیک کنید تا برای مطالعه بعدی اینجا ذخیره شود.
                  </p>
                </div>
              ) : (
                savedArticles.map((art) => (
                  <div
                    key={art.slug}
                    className="p-3.5 rounded-xl border border-[#D6E4F0] dark:border-slate-800 bg-white dark:bg-greek-darkCard hover:border-greek-blue transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectArticle(art.slug);
                          onClose();
                        }}
                        className="text-right flex-1 min-w-0"
                      >
                        <span className="text-[11px] font-semibold text-greek-blue dark:text-greek-darkAccent">
                          {art.category} · {art.readingTime}
                        </span>
                        <h3 className="text-sm font-bold text-greek-navy dark:text-white mt-0.5 leading-snug hover:text-greek-blue dark:hover:text-greek-darkAccent transition-colors">
                          {art.title}
                        </h3>
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveBookmark(art.slug)}
                        aria-label={`حذف ${art.title} از لیست مطالعه`}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {savedArticles.length > 0 && (
              <div className="px-5 py-3.5 border-t border-[#D6E4F0] dark:border-slate-800 flex items-center justify-between">
                <span className="text-[11px] text-[#5A6B7B] dark:text-slate-400">
                  ذخیره‌شده در مرورگر شما
                </span>
                <button
                  type="button"
                  onClick={onClearAll}
                  className="text-xs font-semibold text-red-600 dark:text-red-400 hover:underline"
                >
                  پاک کردن همه
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
