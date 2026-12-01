import { FormEvent, useEffect, useMemo, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Hash,
  Lightbulb,
  MessageSquare,
  Plus,
  Share2,
  ShieldCheck,
} from 'lucide-react';
import { Article } from '../data/articlesData';
import {
  analyzeAndEnrichArticleContent,
  getNormalizedArticleTags,
  rankRelatedPostsByTagIntersection,
} from '../utils/articleContentAnalyzer';
import { getArticlePath, getStaticPagePath } from '../utils/persianRoutes';
import { ImageWithCaption, SafeImage } from './MotionPrimitives';

interface CommentItem {
  id: number;
  name: string;
  date: string;
  text: string;
}

export function PostLayoutView({
  article,
  allArticles,
  onBack,
  onSelectArticle,
  onRequestConsult,
  onSelectTag,
  isBookmarked = false,
  onToggleBookmark,
}: {
  article: Article;
  allArticles: Article[];
  onBack: () => void;
  onSelectArticle: (slug: string) => void;
  onRequestConsult: (topic: string) => void;
  onSelectTag?: (tag: string) => void;
  isBookmarked?: boolean;
  onToggleBookmark?: () => void;
}) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30 });

  const [activeId, setActiveId] = useState<string>(article.sections[0]?.id ?? '');
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);
  const [copiedTags, setCopiedTags] = useState(false);
  const [selectedRelatedTag, setSelectedRelatedTag] = useState<string | null>(null);

  // Interactive comments state
  const [comments, setComments] = useState<CommentItem[]>([
    {
      id: 1,
      name: 'مهسا شریفی',
      date: '۱۴۰۴/۰۱/۲۴',
      text: 'ممنون از جدول شفاف هزینه‌ها و توضیح دقیق سامانه Taxisnet. خیلی از ابهام‌های ما قبل از اقدام برطرف شد.',
    },
    {
      id: 2,
      name: 'پویا حسینی',
      date: '۱۴۰۴/۰۱/۲۲',
      text: 'برای کسانی که قصد مقایسه آتن و تسالونیکی را دارند، این راهنما و ماشین‌حساب سایت واقعاً کاربردی است.',
    },
  ]);
  const [commentName, setCommentName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [commentError, setCommentError] = useState('');
  const [commentSubmitted, setCommentSubmitted] = useState(false);

  // Automatic Content Analysis & Official Greek Context Enrichment (< 500 words -> auto-expand)
  const analyzedContent = useMemo(
    () => analyzeAndEnrichArticleContent(article, 500),
    [article]
  );
  const effectiveSections = analyzedContent.enrichedSections;

  // Guarantee 7 to 10 unique, relevant key tags for SEO & engagement
  const displayTags = useMemo(() => getNormalizedArticleTags(article, 7, 10), [article]);

  // Strict Tag-Intersection Ranking Algorithm (|A ∩ B| + Jaccard tie-breaker) for Related Posts
  const relatedScored = useMemo(
    () => rankRelatedPostsByTagIntersection(article, allArticles, displayTags),
    [article, allArticles, displayTags]
  );

  // Shared tags available for interactive Related Posts filtering
  const availableSharedTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of relatedScored) {
      for (const tag of item.sharedTags) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([tag, count]) => ({ tag, count }));
  }, [relatedScored]);

  const relatedArticles = useMemo(
    () => relatedScored.slice(0, 4).map((item) => item.article),
    [relatedScored]
  );

  const filteredRelatedCards = useMemo(() => {
    if (!selectedRelatedTag) return relatedScored.slice(0, 3);
    return relatedScored
      .filter((item) => item.sharedTags.includes(selectedRelatedTag))
      .slice(0, 3);
  }, [relatedScored, selectedRelatedTag]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveId(effectiveSections[0]?.id ?? '');
    setOpenFaq(0);
    setSelectedRelatedTag(null);
    let cancelled = false;
    fetch(`/api/comments/${encodeURIComponent(article.slug)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { comments?: CommentItem[] } | null) => {
        if (!cancelled && data?.comments?.length) {
          setComments((prev) => {
            const ids = new Set(data.comments!.map((c) => c.id));
            return [...data.comments!, ...prev.filter((c) => !ids.has(c.id))];
          });
        }
      })
      .catch(() => {
        // offline/static fallback
      });
    return () => {
      cancelled = true;
    };
  }, [article.slug, effectiveSections]);

  // Scroll Spy for TOC (covers enriched sections + official references + FAQ)
  useEffect(() => {
    const ids = [...effectiveSections.map((s) => s.id), 'article-official-sources', 'article-faq'];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '-100px 0px -65% 0px', threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [effectiveSections]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard blocked
    }
  };

  const handleCopyTags = async () => {
    try {
      const hashtags = displayTags.map((t) => `#${t}`).join(' ');
      await navigator.clipboard.writeText(hashtags);
      setCopiedTags(true);
      setTimeout(() => setCopiedTags(false), 2200);
    } catch {
      // clipboard blocked
    }
  };

  const handleCommentSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanName = commentName.trim();
    const cleanText = commentText.trim();
    if (cleanName.length < 2 || cleanText.length < 8) {
      setCommentError('لطفاً نام (حداقل ۲ حرف) و متن دیدگاه (حداقل ۸ حرف) را وارد کنید.');
      return;
    }
    setCommentError('');
    let newComment: CommentItem = {
      id: Date.now(),
      name: cleanName,
      date: 'هم‌اکنون',
      text: cleanText,
    };
    try {
      const res = await fetch(`/api/comments/${encodeURIComponent(article.slug)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: cleanName, text: cleanText }),
      });
      if (res.ok) {
        const data = (await res.json()) as { comment?: CommentItem };
        if (data.comment) newComment = data.comment;
      }
    } catch {
      // fallback to client state
    }
    setComments((prev) => [newComment, ...prev]);
    setCommentName('');
    setCommentText('');
    setCommentSubmitted(true);
    setTimeout(() => setCommentSubmitted(false), 3000);
  };

  // Dynamic Schema.org JSON-LD (Article + BreadcrumbList + FAQPage) & OG metadata for every article
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const origin = window.location.origin;
    const url = `${origin}${getArticlePath(article.slug, article.title)}`;
    const fullImage = article.image.startsWith('http') ? article.image : `${origin}${article.image}`;
    const fullTitle = `${article.title} | یونان‌نشین`;

    document.title = fullTitle;
    const setMeta = (attr: 'name' | 'property', key: string, value: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
    };
    setMeta('name', 'description', article.excerpt);
    setMeta('name', 'keywords', article.tags.map((t) => t.replace(/_/g, ' ')).join('، '));
    setMeta('property', 'og:type', 'article');
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', article.excerpt);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', fullImage);
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', article.excerpt);

    let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', url);

    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': article.isNews ? 'NewsArticle' : 'Article',
          headline: article.title,
          description: article.excerpt,
          image: fullImage,
          inLanguage: 'fa-IR',
          articleSection: article.category,
          wordCount: analyzedContent.finalWordCount,
          dateModified: analyzedContent.dateModifiedIso,
          keywords: displayTags.join(', '),
          citation: analyzedContent.officialReferences.map((r) => r.url),
          author: {
            '@type': 'Person',
            name: article.author.name,
            jobTitle: article.author.role,
          },
          publisher: {
            '@type': 'Organization',
            name: 'یونان‌نشین',
            url: `${origin}/`,
          },
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': url,
          },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'صفحه اصلی یونان‌نشین', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'اخبار و مقالات', item: `${origin}${getStaticPagePath('articles')}` },
            { '@type': 'ListItem', position: 3, name: article.title, item: url },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: article.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        },
      ],
    };

    const scriptId = 'article-schema-jsonld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(schema);

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, [article, analyzedContent, displayTags]);

  const inlineGallery = effectiveSections
    .filter((s) => s.image)
    .map((s) => s.image!);

  let galleryCounter = 0;

  return (
    <article className="bg-white dark:bg-greek-darkBg text-[#1A1A1A] dark:text-slate-100">
      {/* Top Reading Progress Bar */}
      <motion.div
        style={{ scaleX, transformOrigin: '100% 50%' }}
        className="fixed top-0 inset-x-0 h-1 bg-greek-blue dark:bg-greek-darkAccent z-50"
      />

      {/* Block 1: 16:9 Featured Hero */}
      <header className="relative w-full min-h-[340px] sm:min-h-[420px] max-h-[520px] flex items-end overflow-hidden bg-greek-navy">
        <SafeImage
          src={article.image}
          alt={article.imageAlt}
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover animate-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#083B6E]/96 via-[#083B6E]/65 to-[#083B6E]/25" />

        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-6 pt-12 pb-10 text-white">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-blue-200 hover:text-white mb-5 transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
            <span>بازگشت به پورتال یونان‌نشین</span>
          </button>

          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-blue-200 mb-3">
            <span className="font-semibold text-white">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span>زمان مطالعه: {article.readingTime}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{article.views.toLocaleString('fa-IR')} بازدید</span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-snug max-w-4xl">
            {article.title}
          </h1>
        </div>
      </header>

      {/* Main 3-column desktop reading grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Block 2: Sticky Author & Share Sidebar */}
        <aside className="lg:col-span-2 order-2 lg:order-1">
          <div className="lg:sticky lg:top-24 p-4 rounded-2xl bg-greek-light/60 dark:bg-greek-darkCard border border-slate-200/80 dark:border-slate-800 space-y-4">
            <div className="flex lg:flex-col items-center lg:items-start gap-3">
              <div className="w-11 h-11 rounded-full bg-greek-blue text-white font-bold text-sm flex items-center justify-center shrink-0">
                {article.author.initials}
              </div>
              <div>
                <p className="font-bold text-sm text-greek-navy dark:text-white">
                  {article.author.name}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                  {article.author.role}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200/80 dark:border-slate-700/70 space-y-2">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                <Share2 className="w-3.5 h-3.5" />
                اشتراک‌گذاری مقاله
              </span>
              <button
                type="button"
                onClick={handleCopyLink}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-white dark:bg-greek-darkBg border border-slate-200 dark:border-slate-700 hover:border-greek-blue transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>لینک کپی شد</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>کپی لینک صفحه</span>
                  </>
                )}
              </button>

              {onToggleBookmark && (
                <button
                  type="button"
                  onClick={onToggleBookmark}
                  className={`w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                    isBookmarked
                      ? 'bg-greek-blue text-white border-greek-blue'
                      : 'bg-white dark:bg-greek-darkBg border-slate-200 dark:border-slate-700 hover:border-greek-blue text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                  <span>{isBookmarked ? 'ذخیره‌شده در لیست مطالعه' : 'ذخیره در لیست مطالعه'}</span>
                </button>
              )}
            </div>
          </div>
        </aside>

        {/* Block 4: Article Body (720px optimal prose measure) */}
        <div className="lg:col-span-7 order-3 lg:order-2">
          <div className="max-w-[720px] mx-auto text-[16.5px] leading-[1.95] text-slate-800 dark:text-slate-200">
            {/* GEO 2026 BLUF Summary + Legal Scope & Review Date */}
            <div className="mb-7 p-5 rounded-2xl bg-greek-light/70 dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-greek-blue dark:text-greek-darkAccent">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>خلاصه پاسخ مستقیم (استاندارد استناد حقوقی یونان)</span>
                </span>
                <span className="text-[#5A6B7B] dark:text-slate-400 font-medium">
                  {analyzedContent.lastReviewedFa}
                </span>
              </div>
              <p className="text-sm sm:text-[15px] leading-7 text-greek-navy dark:text-slate-100">
                {analyzedContent.blufSummary}
              </p>
              <p className="text-xs leading-6 text-[#5A6B7B] dark:text-slate-400 pt-2 border-t border-[#D6E4F0]/80 dark:border-slate-700/80">
                <strong className="text-greek-navy dark:text-slate-200">محدوده اعتبار حقوقی: </strong>
                {analyzedContent.legalScope}
              </p>
            </div>

            {/* Intro */}
            <div className="space-y-4 pb-6 border-b border-slate-200 dark:border-slate-800">
              {article.intro.map((p, i) => (
                <p key={i} className="text-slate-700 dark:text-slate-200">
                  {p}
                </p>
              ))}
            </div>

            {/* Sections (Automatically enriched with official Greek context if < 500 words) */}
            <div className="space-y-10 mt-8">
              {effectiveSections.map((sec, secIdx) => {
                const currentImgIndex = sec.image ? galleryCounter++ : 0;
                return (
                  <section key={sec.id} id={sec.id} className="scroll-mt-24 space-y-4">
                    <h2 className="text-xl sm:text-2xl font-extrabold text-greek-navy dark:text-white leading-snug">
                      {sec.title}
                    </h2>

                    {sec.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}

                    {sec.bullets && (
                      <ul className="space-y-2.5 my-4">
                        {sec.bullets.map((b, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-[15.5px]">
                            <span className="mt-1.5 w-5 h-5 rounded-full bg-greek-light dark:bg-greek-blue/30 text-greek-blue dark:text-greek-darkAccent flex items-center justify-center shrink-0">
                              <Check className="w-3 h-3" />
                            </span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {sec.callout && (
                      <div className="my-6 p-5 rounded-2xl bg-greek-light/75 dark:bg-greek-darkCard border border-greek-blue/20">
                        <div className="flex items-center gap-2 font-bold text-sm text-greek-navy dark:text-greek-darkAccent mb-1.5">
                          <Lightbulb className="w-4 h-4 shrink-0" />
                          <span>{sec.callout.title}</span>
                        </div>
                        <p className="text-sm leading-7 text-slate-700 dark:text-slate-300">
                          {sec.callout.text}
                        </p>
                      </div>
                    )}

                    {sec.table && (
                      <div className="my-6 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
                        <div className="px-4 py-2.5 bg-greek-navy text-white text-xs font-bold">
                          {sec.table.title}
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-right text-xs sm:text-sm">
                            <thead className="bg-greek-blue text-white">
                              <tr>
                                {sec.table.headers.map((h) => (
                                  <th key={h} className="px-4 py-3 font-semibold whitespace-nowrap">
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {sec.table.rows.map((row, rIdx) => (
                                <tr
                                  key={rIdx}
                                  className={
                                    rIdx % 2 === 1
                                      ? 'bg-greek-light/55 dark:bg-greek-darkCard'
                                      : 'bg-white dark:bg-greek-darkBg'
                                  }
                                >
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className="px-4 py-3 border-t border-slate-200/70 dark:border-slate-800 tabular-nums"
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}

                    {sec.image && (
                      <ImageWithCaption
                        src={sec.image.src}
                        alt={sec.image.alt}
                        caption={sec.image.caption}
                        gallery={inlineGallery}
                        index={currentImgIndex}
                      />
                    )}

                    {sec.quote && (
                      <blockquote className="my-6 p-5 rounded-2xl bg-gradient-to-l from-greek-light/90 to-white dark:from-greek-darkCard dark:to-greek-darkBg border border-greek-blue/15">
                        <p className="text-sm sm:text-[15px] leading-8 text-slate-700 dark:text-slate-200 mb-3">
                          «{sec.quote.text}»
                        </p>
                        <footer className="text-xs font-semibold text-greek-navy dark:text-greek-darkAccent">
                          {sec.quote.author} · <span className="font-normal text-slate-500 dark:text-slate-400">{sec.quote.role}</span>
                        </footer>
                      </blockquote>
                    )}

                    {/* Inline Related Post #1 (پیشنهاد مطالعه در بطن مقاله) after Section 1 */}
                    {secIdx === 0 && relatedArticles[0] && (
                      <aside
                        aria-label="پیشنهاد مطالعه مرتبط"
                        className="my-7 p-4 sm:p-5 rounded-2xl bg-greek-light/70 dark:bg-greek-darkCard border border-greek-blue/20"
                      >
                        <div className="flex items-center gap-2 text-xs font-extrabold text-greek-blue dark:text-greek-darkAccent mb-3">
                          <BookOpen className="w-4 h-4 shrink-0" />
                          <span>پیشنهاد مطالعه در ادامه این بخش</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onSelectArticle(relatedArticles[0].slug)}
                          className="group w-full text-right flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-white dark:bg-greek-darkBg p-3 rounded-xl border border-[#D6E4F0] dark:border-slate-800 hover:border-greek-blue transition-colors"
                        >
                          <div className="w-full sm:w-28 aspect-[3/2] rounded-lg overflow-hidden shrink-0">
                            <SafeImage
                              src={relatedArticles[0].image}
                              alt={relatedArticles[0].title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <span className="text-[11px] font-semibold text-greek-blue dark:text-greek-darkAccent">
                              {relatedArticles[0].category} · {relatedArticles[0].readingTime}
                            </span>
                            <h3 className="text-sm sm:text-base font-extrabold text-greek-navy dark:text-white mt-0.5 leading-snug">
                              <span className="link-underline">{relatedArticles[0].title}</span>
                            </h3>
                            <p className="text-xs text-[#5A6B7B] dark:text-slate-400 mt-1 line-clamp-1">
                              {relatedArticles[0].excerpt}
                            </p>
                          </div>
                          <ArrowLeft className="hidden sm:block w-4 h-4 text-greek-blue dark:text-greek-darkAccent shrink-0 transition-transform group-hover:-translate-x-1" />
                        </button>
                      </aside>
                    )}

                    {/* Mid-article Consultation CTA after section 2 */}
                    {secIdx === 1 && (
                      <div className="my-8 p-6 rounded-2xl bg-greek-navy text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div>
                          <h3 className="text-base sm:text-lg font-extrabold">
                            نیاز به ارزیابی اختصاصی برای شرایط خودتان دارید؟
                          </h3>
                          <p className="text-xs sm:text-sm text-blue-100 mt-1">
                            بر اساس بودجه، مدرک تحصیلی و شهر مقصد، بهترین مسیر قانونی یونان را بررسی کنید.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRequestConsult(`درخواست بررسی درباره: ${article.title}`)}
                          className="px-5 py-2.5 rounded-xl bg-white text-greek-navy hover:bg-greek-light text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-colors"
                        >
                          مشاوره رایگان
                        </button>
                      </div>
                    )}

                    {/* Inline Related Posts #2 (پیشنهاد مطالعه بیشتر در بطن مقاله) after Section 3 */}
                    {secIdx === Math.min(2, effectiveSections.length - 1) &&
                      relatedArticles.length > 1 && (
                        <aside
                          aria-label="مطالب پیشنهادی مرتبط"
                          className="my-7 p-5 rounded-2xl bg-slate-50 dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800"
                        >
                          <div className="flex items-center gap-2 text-xs font-extrabold text-greek-navy dark:text-greek-darkAccent mb-3">
                            <BookOpen className="w-4 h-4 text-greek-blue dark:text-greek-darkAccent shrink-0" />
                            <span>پیشنهاد مطالعه مرتبط (همچنین بخوانید)</span>
                          </div>
                          <ul className="divide-y divide-[#D6E4F0]/70 dark:divide-slate-800">
                            {relatedArticles.slice(1, 3).map((rel) => (
                              <li key={rel.slug} className="py-2.5 first:pt-0 last:pb-0">
                                <button
                                  type="button"
                                  onClick={() => onSelectArticle(rel.slug)}
                                  className="group w-full text-right flex items-center justify-between gap-3"
                                >
                                  <div className="min-w-0">
                                    <span className="block text-sm font-bold text-greek-navy dark:text-white group-hover:text-greek-blue dark:group-hover:text-greek-darkAccent transition-colors">
                                      {rel.title}
                                    </span>
                                    <span className="text-[11px] text-[#5A6B7B] dark:text-slate-400">
                                      {rel.category} · {rel.readingTime}
                                    </span>
                                  </div>
                                  <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:text-greek-blue dark:group-hover:text-greek-darkAccent shrink-0 transition-transform group-hover:-translate-x-1" />
                                </button>
                              </li>
                            ))}
                          </ul>
                        </aside>
                      )}
                  </section>
                );
              })}
            </div>

            {/* E-E-A-T Official Greek Sources & Legal Framework (SEO & GEO 2026) */}
            <section
              id="article-official-sources"
              className="mt-12 p-5 sm:p-6 rounded-2xl bg-slate-50 dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800 scroll-mt-24 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base sm:text-lg font-extrabold text-greek-navy dark:text-white">
                  منابع رسمی و قوانین استنادشده یونان
                </h2>
                <span className="text-xs text-[#5A6B7B] dark:text-slate-400">
                  تفکیک متن قانون (Νόμος) از رویه اداری
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {analyzedContent.officialReferences.map((ref) => (
                  <a
                    key={ref.url}
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white dark:bg-greek-darkBg border border-[#D6E4F0] dark:border-slate-700 hover:border-greek-blue transition-colors text-xs"
                  >
                    <span className="font-bold text-greek-navy dark:text-white truncate">
                      {ref.name}
                    </span>
                    <span className="inline-flex items-center gap-1 text-greek-blue dark:text-greek-darkAccent font-mono shrink-0">
                      <span>{ref.domain}</span>
                      <ExternalLink className="w-3 h-3" />
                    </span>
                  </a>
                ))}
              </div>

              <div className="pt-3 border-t border-[#D6E4F0]/80 dark:border-slate-800 text-xs leading-6 text-[#5A6B7B] dark:text-slate-400 space-y-1">
                <p>
                  <strong className="text-greek-navy dark:text-slate-200">قوانین مرجع: </strong>
                  {analyzedContent.lawCitations.join(' · ')}
                </p>
                <p>
                  مبالغ، آستانه‌های مالی و زمان رسیدگی ممکن است در هر سال با اصلاحیه جدید در روزنامه رسمی یونان (ΦΕΚ) تغییر کنند؛ پیش از اقدام نهایی، آخرین نسخه را در مرجع رسمی مربوط بررسی کنید.
                </p>
              </div>
            </section>

            {/* Block 5: FAQ Accordion */}
            <section id="article-faq" className="mt-14 pt-8 border-t border-slate-200 dark:border-slate-800 scroll-mt-24">
              <h2 className="text-2xl font-extrabold text-greek-navy dark:text-white mb-5">
                سوالات متداول درباره {article.keyword}
              </h2>
              <div className="space-y-3">
                {article.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.question}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-greek-darkCard overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full px-5 py-4 flex items-center justify-between gap-4 text-right text-sm sm:text-base font-bold text-slate-900 dark:text-white"
                      >
                        <span>{faq.question}</span>
                        <Plus
                          className={`w-4 h-4 text-greek-blue dark:text-greek-darkAccent shrink-0 transition-transform duration-300 ${
                            isOpen ? 'rotate-45' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 text-sm leading-7 text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-800 pt-3">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Block 5B: 7-10 Viral / SEO Topic Tags at the end of every article */}
            {displayTags.length > 0 && (
              <section
                aria-label="تگ‌ها و هشتگ‌های مرتبط مقاله"
                className="mt-10 pt-7 border-t border-slate-200 dark:border-slate-800"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2">
                    <Hash className="w-4 h-4 text-greek-blue dark:text-greek-darkAccent" />
                    <h2 className="text-sm sm:text-base font-extrabold text-greek-navy dark:text-white">
                      تگ‌ها و هشتگ‌های مرتبط ({displayTags.length.toLocaleString('fa-IR')} تگ)
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyTags}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D6E4F0] dark:border-slate-700 text-xs font-semibold text-[#5A6B7B] dark:text-slate-300 hover:border-greek-blue hover:text-greek-blue dark:hover:text-greek-darkAccent transition-colors"
                  >
                    {copiedTags ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>هشتگ‌ها کپی شد</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>کپی همه هشتگ‌ها</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {displayTags.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => onSelectTag?.(tag)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-greek-light/85 dark:bg-greek-darkCard text-greek-navy dark:text-blue-200 border border-[#D6E4F0] dark:border-slate-700 hover:bg-greek-blue hover:text-white hover:border-greek-blue transition-colors"
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Block 6: Author Box */}
            <section className="mt-12 p-6 rounded-2xl bg-greek-light dark:bg-greek-darkCard border border-greek-blue/15 flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="w-16 h-16 rounded-full bg-greek-blue text-white text-lg font-extrabold flex items-center justify-center shrink-0">
                {article.author.initials}
              </div>
              <div>
                <p className="text-xs text-greek-blue dark:text-greek-darkAccent font-semibold">
                  درباره نویسنده راهنما
                </p>
                <h3 className="text-lg font-extrabold text-greek-navy dark:text-white mt-0.5">
                  {article.author.name}
                </h3>
                <p className="text-sm leading-7 text-slate-700 dark:text-slate-300 mt-1">
                  {article.author.bio}
                </p>
              </div>
            </section>

            {/* Block 8: Interactive Comments Section */}
            <section className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2 mb-5">
                <MessageSquare className="w-5 h-5 text-greek-blue dark:text-greek-darkAccent" />
                <h2 className="text-xl font-extrabold text-greek-navy dark:text-white">
                  دیدگاه‌ها و پرسش‌های کاربران ({comments.length.toLocaleString('fa-IR')})
                </h2>
              </div>

              <form
                onSubmit={handleCommentSubmit}
                className="p-5 rounded-2xl bg-slate-50 dark:bg-greek-darkCard border border-slate-200 dark:border-slate-800 space-y-3 mb-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={commentName}
                    onChange={(e) => setCommentName(e.target.value)}
                    placeholder="نام شما"
                    className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-greek-darkBg px-3.5 py-2.5 text-sm text-slate-900 dark:text-white"
                  />
                  <div className="flex items-center text-xs text-slate-500 dark:text-slate-400">
                    سوال شما درباره «{article.keyword}» بلافاصله ثبت می‌شود.
                  </div>
                </div>
                <textarea
                  rows={3}
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="پرسش یا تجربه خود درباره این موضوع را بنویسید..."
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-greek-darkBg px-3.5 py-2.5 text-sm text-slate-900 dark:text-white"
                />
                {commentError && (
                  <p className="text-xs font-medium text-red-600 dark:text-red-400">{commentError}</p>
                )}
                {commentSubmitted && (
                  <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    دیدگاه شما با موفقیت ثبت و به فهرست اضافه شد.
                  </p>
                )}
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-greek-blue hover:bg-greek-navy text-white text-sm font-semibold transition-colors"
                >
                  ارسال دیدگاه
                </button>
              </form>

              <div className="space-y-3">
                {comments.map((c) => (
                  <div
                    key={c.id}
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-greek-darkCard"
                  >
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="font-bold text-greek-navy dark:text-white">{c.name}</span>
                      <span className="text-slate-500 dark:text-slate-400">{c.date}</span>
                    </div>
                    <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{c.text}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Block 3: Sticky Table of Contents (TOC) with Scroll Spy */}
        <aside className="lg:col-span-3 order-1 lg:order-3">
          <div className="lg:sticky lg:top-24 rounded-2xl bg-greek-light/55 dark:bg-greek-darkCard border border-slate-200/80 dark:border-slate-800 overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileTocOpen((p) => !p)}
              className="w-full lg:pointer-events-none px-5 py-4 flex items-center justify-between text-sm font-bold text-greek-navy dark:text-white"
            >
              <span>فهرست مطالب مقاله</span>
              <ChevronDown
                className={`w-4 h-4 lg:hidden transition-transform ${
                  mobileTocOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <nav
              aria-label="فهرست مطالب"
              className={`${mobileTocOpen ? 'block' : 'hidden'} lg:block px-5 pb-5`}
            >
              <ul className="space-y-2 text-xs sm:text-sm border-r border-greek-blue/25 pr-3">
                {effectiveSections.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      onClick={() => setMobileTocOpen(false)}
                      className={`block py-1 transition-colors ${
                        activeId === sec.id
                          ? 'text-greek-blue dark:text-greek-darkAccent font-bold'
                          : 'text-slate-600 dark:text-slate-400 hover:text-greek-blue'
                      }`}
                    >
                      {sec.title}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#article-official-sources"
                    onClick={() => setMobileTocOpen(false)}
                    className={`block py-1 transition-colors ${
                      activeId === 'article-official-sources'
                        ? 'text-greek-blue dark:text-greek-darkAccent font-bold'
                        : 'text-slate-600 dark:text-slate-400 hover:text-greek-blue'
                    }`}
                  >
                    منابع رسمی یونان
                  </a>
                </li>
                <li>
                  <a
                    href="#article-faq"
                    onClick={() => setMobileTocOpen(false)}
                    className={`block py-1 transition-colors ${
                      activeId === 'article-faq'
                        ? 'text-greek-blue dark:text-greek-darkAccent font-bold'
                        : 'text-slate-600 dark:text-slate-400 hover:text-greek-blue'
                    }`}
                  >
                    سوالات متداول
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </aside>
      </div>

      {/* Block 7: Related Posts (پیشنهادهای مرتبط بر اساس فیلتر تگ‌های مشترک) */}
      <section
        aria-label="پیشنهادهای مرتبط"
        className="max-w-7xl mx-auto px-4 sm:px-6 py-12 border-t border-slate-200 dark:border-slate-800"
      >
        <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
          <div>
            <p className="text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-1">
              ادامه مسیر مطالعه در یونان‌نشین
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-greek-navy dark:text-white">
              پیشنهادهای مرتبط (Related Posts)
            </h2>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            فیلترشده بر اساس بیشترین تگ‌های کلیدی مشترک با این مقاله
          </span>
        </div>

        {/* Interactive shared-tag filter tabs */}
        {availableSharedTags.length > 0 && (
          <div
            role="tablist"
            aria-label="فیلتر پیشنهادهای مرتبط بر اساس تگ مشترک"
            className="flex flex-wrap items-center gap-2 mb-6"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedRelatedTag === null}
              onClick={() => setSelectedRelatedTag(null)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                selectedRelatedTag === null
                  ? 'bg-greek-blue text-white border-greek-blue'
                  : 'bg-white dark:bg-greek-darkCard text-slate-700 dark:text-slate-300 border-[#D6E4F0] dark:border-slate-700 hover:border-greek-blue'
              }`}
            >
              همه پیشنهادها
            </button>
            {availableSharedTags.map(({ tag, count }) => {
              const isActive = selectedRelatedTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedRelatedTag(isActive ? null : tag)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                    isActive
                      ? 'bg-greek-blue text-white border-greek-blue'
                      : 'bg-greek-light/70 dark:bg-greek-darkCard text-greek-navy dark:text-blue-200 border-[#D6E4F0] dark:border-slate-700 hover:border-greek-blue'
                  }`}
                >
                  #{tag}{' '}
                  <span className="opacity-75 tabular-nums">({count.toLocaleString('fa-IR')})</span>
                </button>
              );
            })}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredRelatedCards.map(({ article: post, sharedTags }) => (
            <button
              key={post.slug}
              type="button"
              onClick={() => onSelectArticle(post.slug)}
              className="group text-right rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-greek-darkCard hover:border-greek-blue/60 hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="aspect-[3/2] overflow-hidden w-full">
                <SafeImage
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4 flex flex-col flex-1 justify-between">
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mb-1.5">
                    <span className="text-greek-blue dark:text-greek-darkAccent font-semibold">
                      {post.category}
                    </span>{' '}
                    · {post.readingTime}
                  </div>
                  <h3 className="font-bold text-sm sm:text-base text-greek-navy dark:text-white line-clamp-2 leading-snug">
                    <span className="link-underline">{post.title}</span>
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 line-clamp-2 leading-5">
                    {post.excerpt}
                  </p>

                  {sharedTags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {sharedTags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded bg-greek-light/80 dark:bg-slate-800 text-[11px] font-medium text-greek-navy dark:text-blue-200"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-greek-blue dark:text-greek-darkAccent">
                  <span>
                    {sharedTags.length > 0
                      ? `${sharedTags.length.toLocaleString('fa-IR')} تگ مشترک · مطالعه مطلب`
                      : 'مطالعه مطلب'}
                  </span>
                  <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Block 9: Animated Wave Final CTA */}
      <section className="relative bg-gradient-to-l from-greek-navy via-greek-blue to-greek-cyan bg-[length:200%_200%] animate-gradient text-white pt-20 pb-16">
        <svg
          viewBox="0 0 1440 80"
          className="absolute top-0 inset-x-0 w-full h-11 text-white dark:text-greek-darkBg fill-current"
          preserveAspectRatio="none"
        >
          <path d="M0,28 C360,84 1080,-12 1440,42 L1440,0 L0,0 Z" />
        </svg>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">
            آماده شروع مسیر یونان هستید؟
          </h2>
          <p className="text-sm sm:text-base text-blue-100 mb-7">
            از ابزارهای محاسبه رایگان استفاده کنید یا سوال پرونده خود را برای کارشناسان بفرستید.
          </p>
          <div className="flex flex-wrap justify-center gap-3.5">
            <button
              type="button"
              onClick={() => onRequestConsult(`مقاله: ${article.title}`)}
              className="px-6 py-3 rounded-xl bg-white text-greek-navy font-bold text-sm hover:bg-greek-light transition-colors"
            >
              درخواست مشاوره رایگان
            </button>
            <button
              type="button"
              onClick={onBack}
              className="px-6 py-3 rounded-xl border border-white/60 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
            >
              بازگشت به ابزارها و مقالات
            </button>
          </div>
        </div>
      </section>
    </article>
  );
}
