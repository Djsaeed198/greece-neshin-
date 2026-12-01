import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, BookOpen, Search, X } from 'lucide-react';
import { Article } from '../data/articlesData';
import { PillarPage } from '../data/pillarPagesData';
import { SafeImage } from './MotionPrimitives';

function HighlightText({ text, query }: { text: string; query: string }) {
  if (!query.trim()) return <>{text}</>;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === query.toLowerCase() ? (
          <mark
            key={i}
            className="bg-greek-light text-greek-blue dark:bg-greek-blue/40 dark:text-white px-0.5 rounded"
          >
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

export function LiveSearchModal({
  open,
  onClose,
  articles,
  pillarPages = [],
  onSelectArticle,
  onSelectPillar,
}: {
  open: boolean;
  onClose: () => void;
  articles: Article[];
  pillarPages?: PillarPage[];
  onSelectArticle: (slug: string) => void;
  onSelectPillar?: (slug: string) => void;
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const quickTopics = [
    'مهاجرت به یونان',
    'اخذ پاسپورت یونان',
    'هزینه مهاجرت',
    'قوانین مهاجرت',
    'تحصیل در یونان',
    'گلدن ویزا',
  ];

  const pillarResults = useMemo(() => {
    const q = query.trim().replace(/^#+/, '').toLowerCase();
    if (q.length < 2) return [];
    const qSpace = q.replace(/_/g, ' ');
    return pillarPages.filter(
      (p) =>
        p.title.toLowerCase().includes(qSpace) ||
        p.shortTitle.toLowerCase().includes(qSpace) ||
        p.subtitle.toLowerCase().includes(qSpace) ||
        p.metaDescription.toLowerCase().includes(qSpace) ||
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        p.sections.some((s) => s.title.toLowerCase().includes(qSpace))
    );
  }, [pillarPages, query]);

  const articleResults = useMemo(() => {
    const q = query.trim().replace(/^#+/, '').toLowerCase();
    if (q.length < 2) return [];
    const qSpace = q.replace(/_/g, ' ');
    return articles
      .filter(
        (a) =>
          a.title.toLowerCase().includes(qSpace) ||
          a.category.toLowerCase().includes(qSpace) ||
          a.keyword.toLowerCase().includes(qSpace) ||
          a.excerpt.toLowerCase().includes(qSpace) ||
          a.tags.some((t) => t.toLowerCase().includes(q))
      )
      .slice(0, 6);
  }, [articles, query]);

  if (!open) return null;

  const hasResults = pillarResults.length > 0 || articleResults.length > 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="جستجوی زنده در صفحات و مقالات یونان‌نشین"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-greek-navy/60 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl rounded-2xl bg-white dark:bg-greek-darkCard border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden"
      >
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <Search className="w-5 h-5 text-greek-blue dark:text-greek-darkAccent shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجو در ۸ صفحه تخصصی و ۳۰ مقاله (مثلاً: پاسپورت، قوانین، هزینه، گلدن ویزا...)"
            className="w-full bg-transparent text-sm sm:text-base text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن جستجو"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[460px] overflow-y-auto p-3">
          {query.trim().length < 2 ? (
            <div className="p-3 space-y-5">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-2.5">
                  عبارات پرتکرار برای جستجوی سریع:
                </p>
                <div className="flex flex-wrap gap-2">
                  {quickTopics.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setQuery(topic)}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-greek-light dark:bg-greek-darkBg text-greek-navy dark:text-blue-200 hover:bg-greek-blue hover:text-white transition-colors"
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>

              {pillarPages.length > 0 && onSelectPillar && (
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                  <p className="text-xs font-bold text-greek-navy dark:text-slate-200 mb-2">
                    دسترسی مستقیم به ۸ صفحه تخصصی
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {pillarPages.map((p) => (
                      <button
                        key={p.slug}
                        type="button"
                        onClick={() => {
                          onSelectPillar(p.slug);
                          onClose();
                        }}
                        className="text-right px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-greek-light dark:hover:bg-greek-darkBg flex items-center justify-between gap-2 transition-colors"
                      >
                        <span className="truncate">
                          <span className="font-mono text-greek-blue dark:text-greek-darkAccent ml-1">
                            {p.number}.
                          </span>
                          {p.title}
                        </span>
                        <ArrowLeft className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : !hasResults ? (
            <div className="p-8 text-center">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                نتیجه‌ای برای «{query}» پیدا نشد.
              </p>
              <p className="text-xs text-slate-500 mt-1">
                عبارت دیگری مانند «پاسپورت»، «قوانین»، «شرایط»، «هزینه» یا «تحصیل» را امتحان کنید.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {pillarResults.length > 0 && onSelectPillar && (
                <div>
                  <p className="px-2.5 pb-1 text-[11px] font-bold text-greek-blue dark:text-greek-darkAccent">
                    صفحات تخصصی راهنمای یونان
                  </p>
                  <ul className="space-y-1">
                    {pillarResults.map((page) => (
                      <li key={page.slug}>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectPillar(page.slug);
                            onClose();
                          }}
                          className="w-full text-right flex items-center gap-3.5 p-2.5 rounded-xl bg-greek-light/40 dark:bg-greek-darkBg/60 hover:bg-greek-light dark:hover:bg-greek-darkBg transition-colors group"
                        >
                          <div className="w-10 h-10 rounded-lg bg-greek-blue text-white flex items-center justify-center shrink-0">
                            <BookOpen className="w-4 h-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-bold text-greek-navy dark:text-white truncate">
                              <HighlightText text={page.title} query={query} />
                            </p>
                            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                              <span className="text-greek-blue dark:text-greek-darkAccent font-medium">
                                صفحه تخصصی {page.number}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{page.readingTime}</span>
                            </div>
                          </div>
                          <ArrowLeft className="w-4 h-4 text-greek-blue dark:text-greek-darkAccent shrink-0 transition-transform group-hover:-translate-x-1" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {articleResults.length > 0 && (
                <div>
                  <p className="px-2.5 pb-1 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                    مقالات و راهنماهای جزئی
                  </p>
                  <ul className="space-y-1">
                    {articleResults.map((post) => (
                      <li key={post.slug}>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectArticle(post.slug);
                            onClose();
                          }}
                          className="w-full text-right flex items-center gap-3.5 p-2.5 rounded-xl hover:bg-greek-light/70 dark:hover:bg-greek-darkBg transition-colors group"
                        >
                          <div className="w-16 h-11 rounded-lg overflow-hidden shrink-0 border border-slate-200 dark:border-slate-700">
                            <SafeImage
                              src={post.image}
                              alt={post.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                              <HighlightText text={post.title} query={query} />
                            </p>
                            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                              <span className="text-greek-blue dark:text-greek-darkAccent font-medium">
                                <HighlightText text={post.category} query={query} />
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{post.readingTime}</span>
                            </div>
                          </div>
                          <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:text-greek-blue dark:group-hover:text-greek-darkAccent shrink-0 transition-transform group-hover:-translate-x-1" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
