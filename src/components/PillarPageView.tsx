import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Hash,
  Info,
  Plus,
} from 'lucide-react';
import { ARTICLES } from '../data/articlesData';
import { PILLAR_PAGES, PillarPage } from '../data/pillarPagesData';
import type { ToolkitTab } from './ToolkitHub';
import { SafeImage } from './MotionPrimitives';

export function PillarPageView({
  page,
  onBackHome,
  onSelectPillar,
  onSelectArticle,
  onSelectTag,
  onOpenTool,
  onRequestConsult,
}: {
  page: PillarPage;
  onBackHome: () => void;
  onSelectPillar: (slug: string) => void;
  onSelectArticle?: (slug: string) => void;
  onSelectTag?: (tag: string) => void;
  onOpenTool: (tab: ToolkitTab) => void;
  onRequestConsult: (topic: string) => void;
}) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30 });

  const [activeSecId, setActiveSecId] = useState<string>(page.sections[0]?.id ?? '');
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copiedTags, setCopiedTags] = useState(false);

  const relatedArticles = page.relatedArticleSlugs
    .map((slug) => ARTICLES.find((a) => a.slug === slug))
    .filter((a): a is (typeof ARTICLES)[number] => Boolean(a));

  const handleCopyTags = async () => {
    try {
      await navigator.clipboard.writeText(page.tags.map((t) => `#${t}`).join(' '));
      setCopiedTags(true);
      setTimeout(() => setCopiedTags(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSecId(page.sections[0]?.id ?? '');
    setOpenFaq(0);
    setMobileTocOpen(false);
  }, [page.slug, page.sections]);

  useEffect(() => {
    const ids = [...page.sections.map((s) => s.id), 'pillar-sources', 'pillar-faq'];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit?.target.id) setActiveSecId(hit.target.id);
      },
      { rootMargin: '-100px 0px -65% 0px', threshold: 0.1 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [page.sections]);

  const currentIdx = PILLAR_PAGES.findIndex((p) => p.slug === page.slug);
  const prevPage = currentIdx > 0 ? PILLAR_PAGES[currentIdx - 1] : null;
  const nextPage = currentIdx < PILLAR_PAGES.length - 1 ? PILLAR_PAGES[currentIdx + 1] : null;

  return (
    <article className="bg-white dark:bg-greek-darkBg text-[#1A1A1A] dark:text-slate-100">
      {/* Reading Progress Bar */}
      <motion.div
        style={{ scaleX, transformOrigin: '100% 50%' }}
        className="fixed top-0 inset-x-0 h-[3px] bg-greek-blue dark:bg-greek-darkAccent z-50"
      />

      {/* Pillar Hero Banner */}
      <header className="relative overflow-hidden bg-greek-navy text-white">
        <SafeImage
          src={page.heroImage}
          alt={page.title}
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover opacity-30 animate-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-[#083B6E]/96 via-[#083B6E]/88 to-[#0D5EAF]/75" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-14">
          {/* Breadcrumb */}
          <nav
            aria-label="مسیر صفحه"
            className="flex flex-wrap items-center gap-2 text-xs text-blue-200 mb-6"
          >
            <button
              type="button"
              onClick={onBackHome}
              className="hover:text-white transition-colors"
            >
              صفحه اصلی یونان‌نشین
            </button>
            <span aria-hidden="true">/</span>
            <span>راهنمای جامع مهاجرت به یونان</span>
            <span aria-hidden="true">/</span>
            <span className="text-white font-semibold">{page.shortTitle}</span>
          </nav>

          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-blue-200 mb-3">
              <span className="font-mono font-bold text-white">فصل {page.number}</span>
              <span aria-hidden="true">·</span>
              <span>{page.updatedAt}</span>
              <span aria-hidden="true">·</span>
              <span>زمان مطالعه: {page.readingTime}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black leading-[1.35] mb-4">
              {page.title}
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-blue-100 leading-8 max-w-3xl mb-7">
              {page.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenTool(page.relatedTool.tab)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-greek-navy hover:bg-greek-light text-sm font-bold transition-colors"
              >
                <Calculator className="w-4 h-4" />
                <span>{page.relatedTool.label}</span>
              </button>
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl border border-white/50 text-white hover:bg-white/10 text-sm font-semibold transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
                <span>بازگشت به صفحه اصلی</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 4-Column Quick Facts Strip */}
      <section className="bg-greek-light dark:bg-greek-darkCard border-b border-[#D6E4F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {page.quickFacts.map((fact) => (
              <div
                key={fact.label}
                className="bg-white dark:bg-greek-darkBg border border-[#D6E4F0] dark:border-slate-800 rounded-xl px-4 py-3.5"
              >
                <span className="block text-[11px] font-medium text-[#5A6B7B] dark:text-slate-400">
                  {fact.label}
                </span>
                <span className="block text-sm font-extrabold text-greek-navy dark:text-white mt-1 tabular-nums">
                  {fact.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Right Sticky Sidebar: Page TOC + All 8 Dedicated Pages Switcher */}
        <aside className="lg:col-span-4 xl:col-span-3 space-y-5 order-1">
          {/* TOC Box */}
          <div className="lg:sticky lg:top-20 space-y-5">
            <div className="rounded-2xl bg-greek-light/65 dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800 overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileTocOpen((p) => !p)}
                className="w-full lg:pointer-events-none px-5 py-4 flex items-center justify-between text-sm font-bold text-greek-navy dark:text-white"
              >
                <span>فهرست مطالب این صفحه</span>
                <ChevronDown
                  className={`w-4 h-4 lg:hidden transition-transform ${
                    mobileTocOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <nav
                aria-label="فهرست مطالب صفحه"
                className={`${mobileTocOpen ? 'block' : 'hidden'} lg:block px-5 pb-5`}
              >
                <ul className="space-y-2 text-xs sm:text-sm border-r border-greek-blue/25 pr-3">
                  {page.sections.map((sec) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        onClick={() => setMobileTocOpen(false)}
                        className={`block py-1 transition-colors ${
                          activeSecId === sec.id
                            ? 'text-greek-blue dark:text-greek-darkAccent font-bold'
                            : 'text-[#5A6B7B] dark:text-slate-400 hover:text-greek-blue'
                        }`}
                      >
                        {sec.title}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href="#pillar-sources"
                      onClick={() => setMobileTocOpen(false)}
                      className={`block py-1 transition-colors ${
                        activeSecId === 'pillar-sources'
                          ? 'text-greek-blue dark:text-greek-darkAccent font-bold'
                          : 'text-[#5A6B7B] dark:text-slate-400 hover:text-greek-blue'
                      }`}
                    >
                      منابع رسمی دولت یونان
                    </a>
                  </li>
                  <li>
                    <a
                      href="#pillar-faq"
                      onClick={() => setMobileTocOpen(false)}
                      className={`block py-1 transition-colors ${
                        activeSecId === 'pillar-faq'
                          ? 'text-greek-blue dark:text-greek-darkAccent font-bold'
                          : 'text-[#5A6B7B] dark:text-slate-400 hover:text-greek-blue'
                      }`}
                    >
                      پرسش‌های متداول
                    </a>
                  </li>
                </ul>
              </nav>
            </div>

            {/* All 8 Dedicated Pillar Pages Directory */}
            <div className="rounded-2xl bg-white dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800 p-4">
              <p className="text-xs font-extrabold text-greek-navy dark:text-white mb-3 px-1">
                ۸ صفحه تخصصی راهنمای یونان
              </p>
              <ul className="space-y-1">
                {PILLAR_PAGES.map((item) => {
                  const isCurrent = item.slug === page.slug;
                  return (
                    <li key={item.slug}>
                      <button
                        type="button"
                        onClick={() => onSelectPillar(item.slug)}
                        className={`w-full text-right px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between gap-2 transition-colors ${
                          isCurrent
                            ? 'bg-greek-blue text-white'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-greek-light dark:hover:bg-greek-darkBg'
                        }`}
                      >
                        <span className="truncate">
                          {item.number}. {item.title}
                        </span>
                        {!isCurrent && <ArrowLeft className="w-3.5 h-3.5 opacity-60 shrink-0" />}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </aside>

        {/* Main Rich Prose Column */}
        <div className="lg:col-span-8 xl:col-span-9 order-2">
          <div className="max-w-3xl text-[16px] sm:text-[17px] leading-[1.95] text-slate-800 dark:text-slate-200">
            {/* Intro */}
            <div className="space-y-4 pb-7 border-b border-[#D6E4F0] dark:border-slate-800">
              {page.intro.map((p, i) => (
                <p key={i} className="text-slate-700 dark:text-slate-200">
                  {p}
                </p>
              ))}
            </div>

            {/* Content Sections */}
            <div className="space-y-11 mt-9">
              {page.sections.map((sec, secIdx) => (
                <section key={sec.id} id={sec.id} className="scroll-mt-24 space-y-4">
                  <h2 className="text-xl sm:text-2xl font-extrabold text-greek-navy dark:text-white leading-snug">
                    {sec.title}
                  </h2>

                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}

                  {sec.bullets && (
                    <ul className="space-y-3 my-4">
                      {sec.bullets.map((b, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-[15.5px]">
                          <span className="mt-1.5 w-5 h-5 rounded-full bg-greek-light dark:bg-greek-blue/30 text-greek-blue dark:text-greek-darkAccent flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3" />
                          </span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.table && (
                    <div className="my-6 overflow-hidden rounded-xl border border-[#D6E4F0] dark:border-slate-700">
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
                                    ? 'bg-greek-light/60 dark:bg-greek-darkCard'
                                    : 'bg-white dark:bg-greek-darkBg'
                                }
                              >
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className="px-4 py-3 border-t border-[#D6E4F0]/70 dark:border-slate-800 tabular-nums"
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

                  {sec.callout && (
                    <div
                      className={`my-6 p-5 rounded-2xl border ${
                        sec.callout.type === 'warning'
                          ? 'bg-amber-50/70 dark:bg-amber-950/25 border-amber-300/60 dark:border-amber-800/60'
                          : 'bg-greek-light/75 dark:bg-greek-darkCard border-greek-blue/20'
                      }`}
                    >
                      <div
                        className={`flex items-center gap-2 font-bold text-sm mb-1.5 ${
                          sec.callout.type === 'warning'
                            ? 'text-amber-800 dark:text-amber-300'
                            : 'text-greek-navy dark:text-greek-darkAccent'
                        }`}
                      >
                        {sec.callout.type === 'warning' ? (
                          <AlertTriangle className="w-4 h-4 shrink-0" />
                        ) : (
                          <Info className="w-4 h-4 shrink-0" />
                        )}
                        <span>{sec.callout.title}</span>
                      </div>
                      <p className="text-sm leading-7 text-slate-700 dark:text-slate-300">
                        {sec.callout.text}
                      </p>
                    </div>
                  )}

                  {/* Inline Related Posts (پیشنهاد مطالعه در بطن صفحه) after Section 2 */}
                  {secIdx === 1 && relatedArticles.length > 0 && onSelectArticle && (
                    <aside
                      aria-label="پیشنهاد مطالعه مرتبط"
                      className="my-7 p-5 rounded-2xl bg-greek-light/70 dark:bg-greek-darkCard border border-greek-blue/20"
                    >
                      <div className="flex items-center gap-2 text-xs font-extrabold text-greek-blue dark:text-greek-darkAccent mb-3">
                        <BookOpen className="w-4 h-4 shrink-0" />
                        <span>پیشنهاد مطالعه مرتبط در یونان‌نشین</span>
                      </div>
                      <ul className="divide-y divide-[#D6E4F0]/80 dark:divide-slate-800">
                        {relatedArticles.map((art) => (
                          <li key={art.slug} className="py-2.5 first:pt-0 last:pb-0">
                            <button
                              type="button"
                              onClick={() => onSelectArticle(art.slug)}
                              className="group w-full text-right flex items-center justify-between gap-3"
                            >
                              <div className="min-w-0">
                                <span className="block text-sm font-bold text-greek-navy dark:text-white group-hover:text-greek-blue dark:group-hover:text-greek-darkAccent transition-colors">
                                  {art.title}
                                </span>
                                <span className="text-[11px] text-[#5A6B7B] dark:text-slate-400">
                                  {art.category} · {art.readingTime}
                                </span>
                              </div>
                              <ArrowLeft className="w-4 h-4 text-greek-blue dark:text-greek-darkAccent shrink-0 transition-transform group-hover:-translate-x-1" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </aside>
                  )}
                </section>
              ))}
            </div>

            {/* Official Greek Government Sources */}
            <section
              id="pillar-sources"
              className="mt-12 pt-8 border-t border-[#D6E4F0] dark:border-slate-800 scroll-mt-24"
            >
              <h2 className="text-xl font-extrabold text-greek-navy dark:text-white mb-4">
                منابع رسمی دولت یونان برای این صفحه
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {page.officialSources.map((src) => (
                  <a
                    key={src.url}
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-xl bg-greek-light/60 dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800 hover:border-greek-blue transition-colors block"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-bold text-sm text-greek-navy dark:text-white">
                        {src.label}
                      </span>
                      <ExternalLink className="w-4 h-4 text-greek-blue dark:text-greek-darkAccent shrink-0" />
                    </div>
                    <span dir="ltr" className="block text-xs font-mono text-greek-blue dark:text-greek-darkAccent mb-1.5">
                      {src.domain}
                    </span>
                    <p className="text-xs text-[#5A6B7B] dark:text-slate-400 leading-6">
                      {src.description}
                    </p>
                  </a>
                ))}
              </div>
            </section>

            {/* Page-specific FAQ */}
            <section
              id="pillar-faq"
              className="mt-12 pt-8 border-t border-[#D6E4F0] dark:border-slate-800 scroll-mt-24"
            >
              <h2 className="text-2xl font-extrabold text-greek-navy dark:text-white mb-5">
                پرسش‌های متداول درباره «{page.shortTitle}»
              </h2>
              <div className="space-y-3">
                {page.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.question}
                      className="rounded-2xl border border-[#D6E4F0] dark:border-slate-800 bg-white dark:bg-greek-darkCard overflow-hidden"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full px-5 py-4 flex items-center justify-between gap-4 text-right text-sm sm:text-base font-bold text-greek-navy dark:text-white"
                      >
                        <span>{faq.question}</span>
                        <Plus
                          className={`w-4 h-4 text-greek-blue dark:text-greek-darkAccent shrink-0 transition-transform duration-300 ${
                            isOpen ? 'rotate-45' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 pt-2 text-sm leading-7 text-[#5A6B7B] dark:text-slate-300 border-t border-[#D6E4F0]/60 dark:border-slate-800">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 8-9 Viral Topic Tags at the end of the Pillar Page */}
            {page.tags.length > 0 && (
              <section
                aria-label="برچسب‌ها و هشتگ‌های مرتبط"
                className="mt-10 pt-7 border-t border-[#D6E4F0] dark:border-slate-800"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2">
                    <Hash className="w-4 h-4 text-greek-blue dark:text-greek-darkAccent" />
                    <h2 className="text-sm sm:text-base font-extrabold text-greek-navy dark:text-white">
                      برچسب‌ها و هشتگ‌های مرتبط ({page.tags.length.toLocaleString('fa-IR')} تگ)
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
                  {page.tags.map((tag) => (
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

            {/* Direct CTA Box */}
            <div className="mt-12 p-6 sm:p-7 rounded-2xl bg-greek-navy text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div>
                <h3 className="text-lg font-extrabold">
                  می‌خواهید وضعیت خود را در «{page.shortTitle}» بسنجید؟
                </h3>
                <p className="text-xs sm:text-sm text-blue-100 mt-1.5 leading-6">
                  از ابزارهای محاسباتی رایگان سایت استفاده کنید یا پرسش خود را برای بررسی بفرستید.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenTool(page.relatedTool.tab)}
                  className="px-4 py-2.5 rounded-xl bg-white text-greek-navy hover:bg-greek-light text-xs sm:text-sm font-bold transition-colors"
                >
                  {page.relatedTool.label}
                </button>
                <button
                  type="button"
                  onClick={() => onRequestConsult(`پرسش از صفحه: ${page.title}`)}
                  className="px-4 py-2.5 rounded-xl border border-white/50 text-white hover:bg-white/10 text-xs sm:text-sm font-semibold transition-colors"
                >
                  ارسال پرسش
                </button>
              </div>
            </div>

            {/* Previous / Next Pillar Navigation */}
            <div className="mt-10 pt-6 border-t border-[#D6E4F0] dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {prevPage ? (
                <button
                  type="button"
                  onClick={() => onSelectPillar(prevPage.slug)}
                  className="text-right p-4 rounded-xl border border-[#D6E4F0] dark:border-slate-800 hover:border-greek-blue bg-slate-50/70 dark:bg-greek-darkCard transition-colors"
                >
                  <span className="inline-flex items-center gap-1 text-xs text-[#5A6B7B] dark:text-slate-400 mb-1">
                    <ChevronRight className="w-3.5 h-3.5" />
                    صفحه قبلی
                  </span>
                  <span className="block text-sm font-bold text-greek-navy dark:text-white">
                    {prevPage.number}. {prevPage.title}
                  </span>
                </button>
              ) : (
                <div />
              )}

              {nextPage && (
                <button
                  type="button"
                  onClick={() => onSelectPillar(nextPage.slug)}
                  className="text-left p-4 rounded-xl border border-[#D6E4F0] dark:border-slate-800 hover:border-greek-blue bg-slate-50/70 dark:bg-greek-darkCard transition-colors"
                >
                  <span className="inline-flex items-center gap-1 text-xs text-[#5A6B7B] dark:text-slate-400 mb-1">
                    صفحه بعدی
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </span>
                  <span className="block text-sm font-bold text-greek-navy dark:text-white">
                    {nextPage.number}. {nextPage.title}
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
