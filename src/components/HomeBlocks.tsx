import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Briefcase,
  Calculator,
  Calendar,
  Check,
  Download,
  ExternalLink,
  Eye,
  FileCheck2,
  GraduationCap,
  HeartPulse,
  Home,
  MapPin,
  Plus,
  ReceiptText,
  Scale,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import {
  ANONYMIZED_VISA_CASES,
  COMMON_MISTAKES,
  GREEK_DEADLINES,
  HOME_FAQS,
  KNOWLEDGE_CARDS,
  QUICK_GUIDES,
  WHY_FEATURES,
  WhyFeature,
  QuickGuideItem,
} from '../data/homeData';
import { FadeUp, SafeImage } from './MotionPrimitives';

const WHY_ICON_MAP: Record<WhyFeature['icon'], typeof ShieldCheck> = {
  shield: ShieldCheck,
  calculator: Calculator,
  smartphone: Smartphone,
  scale: Scale,
  eye: Eye,
  map: MapPin,
};

const GUIDE_ICON_MAP: Record<QuickGuideItem['icon'], typeof FileCheck2> = {
  passport: FileCheck2,
  receipt: ReceiptText,
  heart: HeartPulse,
  home: Home,
  briefcase: Briefcase,
  graduation: GraduationCap,
};

/* -------------------------------------------------------------------------- */
/* Block 4: «چرا یونان‌نشین؟» (6 Cards on greek-light)                        */
/* -------------------------------------------------------------------------- */
export function WhyGreeceIranSection() {
  return (
    <section className="bg-greek-light dark:bg-greek-darkCard/50 py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <FadeUp>
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-2">
              استاندارد محتوایی یونان‌نشین
            </p>
            <h2 className="text-2xl sm:text-[32px] font-bold text-greek-navy dark:text-white tracking-[-0.02em]">
              چرا یونان‌نشین؟
            </h2>
            <p className="text-sm sm:text-base text-[#5A6B7B] dark:text-slate-300 mt-2">
              اطلاعات روشن، ابزار کاربردی، مسیر اداری ساده‌شده — بدون واسطه و تبلیغ.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_FEATURES.map((item, idx) => {
              const Icon = WHY_ICON_MAP[item.icon];
              return (
                <FadeUp key={item.id} delay={idx * 0.06}>
                  <div className="group h-full bg-white dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800 rounded-2xl p-6 shadow-[0_4px_20px_rgba(13,94,175,0.06)] hover:shadow-[0_12px_32px_rgba(13,94,175,0.13)] hover:-translate-y-1 transition-all duration-200">
                    <div className="w-11 h-11 rounded-xl bg-greek-light dark:bg-greek-darkBg text-greek-blue dark:text-greek-darkAccent flex items-center justify-center mb-4 transition-transform duration-200 group-hover:rotate-6">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-greek-navy dark:text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-7 text-[#5A6B7B] dark:text-slate-300">
                      {item.description}
                    </p>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Block 6: «راهنماها» (6 Practical Guides with Official Greek Gov Links)     */
/* -------------------------------------------------------------------------- */
export function QuickGuidesSection({
  onOpenArticle,
  onOpenChecklist,
}: {
  onOpenArticle: (slug: string) => void;
  onOpenChecklist: () => void;
}) {
  return (
    <section id="guides" className="bg-greek-light dark:bg-greek-darkCard/50 py-14 sm:py-20 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <FadeUp>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-2">
                راهنماهای کاربردی زندگی در یونان
              </p>
              <h2 className="text-2xl sm:text-[32px] font-bold text-greek-navy dark:text-white tracking-[-0.02em]">
                راهنماها
              </h2>
              <p className="text-sm sm:text-base text-[#5A6B7B] dark:text-slate-300 mt-2 leading-7">
                تازه‌ترین راهنماهای زندگی در یونان — اقامت، مالیات، بیمه، مسکن، کار، مدرسه و زبان —
                هر کدام صفحهٔ مستقل با فهرست مطالب و لینک منبع رسمی.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenChecklist}
              className="text-sm font-bold text-greek-blue dark:text-greek-darkAccent hover:underline whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              باز کردن چک‌لیست ۱۰۰ روز اول ←
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {QUICK_GUIDES.map((guide) => {
              const Icon = GUIDE_ICON_MAP[guide.icon];
              return (
                <div
                  key={guide.id}
                  className="group bg-white dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between transition-all duration-200 hover:border-b-greek-blue hover:-translate-y-1 shadow-[0_4px_20px_rgba(13,94,175,0.06)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-greek-light dark:bg-greek-darkBg text-greek-blue dark:text-greek-darkAccent flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
                        <Icon className="w-5 h-5" />
                      </div>
                      <a
                        href={guide.officialLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        dir="ltr"
                        className="inline-flex items-center gap-1 text-[11px] font-mono text-[#5A6B7B] dark:text-slate-400 hover:text-greek-blue dark:hover:text-greek-darkAccent transition-colors"
                      >
                        <span>{guide.officialLabel}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>

                    <h3 className="text-lg font-bold text-greek-navy dark:text-white mb-2">
                      {guide.title}
                    </h3>
                    <p className="text-sm leading-7 text-[#5A6B7B] dark:text-slate-300">
                      {guide.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenArticle(guide.articleSlug)}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-greek-blue dark:text-greek-darkAccent group-hover:gap-2.5 transition-all"
                  >
                    <span>مطالعه راهنمای کامل</span>
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Block 7: «مرکز دانش» (4 Photo Cards + Interactive Modals & .ics Export)    */
/* -------------------------------------------------------------------------- */
export function KnowledgeCenterSection({
  onScrollToArticles,
}: {
  onScrollToArticles: () => void;
}) {
  const [activeModal, setActiveModal] = useState<'visas' | 'deadlines' | 'mistakes' | null>(null);

  const downloadIcsCalendar = () => {
    const events = GREEK_DEADLINES.map(
      (d) => `BEGIN:VEVENT
DTSTART;VALUE=DATE:${d.isoDate}
SUMMARY:${d.title} (یونان‌نشین)
DESCRIPTION:${d.detail} - ${d.shamsiDate}
END:VEVENT`
    ).join('\n');

    const ics = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//greece-iran.ir//Deadlines//FA
${events}
END:VCALENDAR`;

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'greece-iran-deadlines-2026.ics';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCardClick = (id: 'articles' | 'visas' | 'deadlines' | 'mistakes') => {
    if (id === 'articles') {
      onScrollToArticles();
    } else {
      setActiveModal(id);
    }
  };

  return (
    <section id="knowledge" className="bg-white dark:bg-greek-darkBg py-14 sm:py-20 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <FadeUp>
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-2">
              مقالات تخصصی، آمار واقعی و تقویم اجرایی
            </p>
            <h2 className="text-2xl sm:text-[32px] font-bold text-greek-navy dark:text-white tracking-[-0.02em]">
              مرکز دانش
            </h2>
            <p className="text-sm sm:text-base text-[#5A6B7B] dark:text-slate-300 mt-2">
              منابع عملی برای جلوگیری از اشتباه‌های پرهزینه در مسیر اقامت و زندگی در یونان.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {KNOWLEDGE_CARDS.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => handleCardClick(card.id)}
                className="group text-right bg-white dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800 rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(13,94,175,0.07)] hover:shadow-[0_12px_32px_rgba(13,94,175,0.14)] hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-video overflow-hidden w-full">
                  <SafeImage
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-greek-navy/80 via-greek-navy/25 to-transparent group-hover:from-greek-navy/90 transition-colors" />
                  <div className="absolute bottom-3.5 inset-x-5 flex items-center justify-between text-xs text-white">
                    <span className="font-semibold">{card.badge}</span>
                    <span className="inline-flex items-center gap-1 font-bold">
                      <span>{card.ctaLabel}</span>
                      <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1">
                  <h3 className="text-lg font-bold text-greek-navy dark:text-white mb-2">
                    <span className="link-underline">{card.title}</span>
                  </h3>
                  <p className="text-sm leading-7 text-[#5A6B7B] dark:text-slate-300">
                    {card.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </FadeUp>
      </div>

      {/* Knowledge Center Interactive Modal */}
      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveModal(null)}
          className="fixed inset-0 z-50 bg-greek-navy/65 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[85vh] overflow-y-auto bg-white dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-700 rounded-2xl shadow-2xl"
          >
            <div className="sticky top-0 z-10 bg-white/95 dark:bg-greek-darkCard/95 backdrop-blur px-6 py-4 border-b border-[#D6E4F0] dark:border-slate-800 flex items-center justify-between gap-4">
              <h3 className="text-lg font-extrabold text-greek-navy dark:text-white">
                {activeModal === 'visas' && 'ویزاها و اقامت‌های اخذشده (نمونه‌های ناشناس)'}
                {activeModal === 'deadlines' && 'تقویم مهلت‌های اداری و مالیاتی یونان'}
                {activeModal === 'mistakes' && '۱۵ اشتباه رایج تازه‌واردان در یونان و راه‌حل آن‌ها'}
              </h3>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="بستن پنجره"
                className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:border-greek-blue"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6">
              {activeModal === 'visas' && (
                <div className="space-y-4">
                  <p className="text-sm text-[#5A6B7B] dark:text-slate-300 leading-7">
                    گزارش‌های ناشناس ثبت‌شده توسط متقاضیان ایرانی برای درک واقعی زمان بررسی پرونده و
                    علل رایج نقص مدارک در سفارت و ادارات DAM:
                  </p>
                  <div className="space-y-3">
                    {ANONYMIZED_VISA_CASES.map((item) => (
                      <div
                        key={item.id}
                        className="p-4 rounded-xl border border-[#D6E4F0] dark:border-slate-800 bg-slate-50/70 dark:bg-greek-darkBg"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                          <span className="font-bold text-sm text-greek-navy dark:text-white">
                            {item.route}
                          </span>
                          <span
                            className={`text-xs font-bold ${
                              item.outcome === 'تایید شده'
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : item.outcome === 'رد شده'
                                  ? 'text-red-600 dark:text-red-400'
                                  : 'text-amber-700 dark:text-amber-400'
                            }`}
                          >
                            {item.outcome} · {item.year}
                          </span>
                        </div>
                        <div className="text-xs text-[#5A6B7B] dark:text-slate-400 mb-2">
                          {item.city} · زمان بررسی: {item.durationWeeks}
                        </div>
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-6">
                          {item.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeModal === 'deadlines' && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm text-[#5A6B7B] dark:text-slate-300">
                      مهم‌ترین تاریخ‌های مالیاتی، تحصیلی و اقامتی سال در یونان (شمسی و میلادی):
                    </p>
                    <button
                      type="button"
                      onClick={downloadIcsCalendar}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-greek-blue hover:bg-greek-navy text-white text-xs font-bold transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      <span>خروجی تقویم گوشی (.ics)</span>
                    </button>
                  </div>

                  <div className="space-y-3">
                    {GREEK_DEADLINES.map((d) => (
                      <div
                        key={d.id}
                        className="p-4 rounded-xl border border-[#D6E4F0] dark:border-slate-800 bg-slate-50/70 dark:bg-greek-darkBg"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                          <h4 className="font-bold text-sm text-greek-navy dark:text-white flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-greek-blue dark:text-greek-darkAccent shrink-0" />
                            <span>{d.title}</span>
                          </h4>
                          <span className="text-xs font-semibold text-greek-blue dark:text-greek-darkAccent">
                            {d.category}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A6B7B] dark:text-slate-400 my-1.5">
                          <span>شمسی: {d.shamsiDate}</span>
                          <span aria-hidden="true">·</span>
                          <span dir="ltr" className="font-mono">
                            {d.gregorianDate}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-6">
                          {d.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeModal === 'mistakes' && (
                <div className="space-y-3">
                  <p className="text-sm text-[#5A6B7B] dark:text-slate-300 mb-3 leading-7">
                    مرور این ۱۵ اشتباه پرتکرار پیش از امضای قرارداد، ترجمه مدارک یا مراجعه به ادارات
                    یونان، جلوی ماه‌ها تاخیر و هزینه اضافی را می‌گیرد:
                  </p>
                  {COMMON_MISTAKES.map((m) => (
                    <div
                      key={m.num}
                      className="p-4 rounded-xl border border-[#D6E4F0] dark:border-slate-800 bg-slate-50/70 dark:bg-greek-darkBg"
                    >
                      <div className="flex items-start gap-3">
                        <span className="font-mono text-xs font-bold text-greek-blue dark:text-greek-darkAccent mt-0.5 shrink-0">
                          {m.num}.
                        </span>
                        <div className="space-y-1">
                          <h4 className="text-sm font-bold text-greek-navy dark:text-white flex items-center gap-1.5">
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                            <span>{m.title}</span>
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-6">
                            <strong className="text-emerald-700 dark:text-emerald-400">راه‌حل: </strong>
                            {m.solution}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Block 8: Homepage FAQ Accordion (5 Questions)                              */
/* -------------------------------------------------------------------------- */
export function HomeFaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-greek-light dark:bg-greek-darkCard/50 py-14 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <FadeUp>
          <div className="text-center mb-10">
            <p className="text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-2">
              پاسخ کوتاه به سؤال‌های پرتکرار
            </p>
            <h2 className="text-2xl sm:text-[32px] font-bold text-greek-navy dark:text-white tracking-[-0.02em]">
              پرسش‌های متداول
            </h2>
          </div>

          <div className="space-y-3">
            {HOME_FAQS.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={faq.question}
                  className="bg-white dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800 rounded-2xl overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full px-5 sm:px-6 py-4.5 flex items-center justify-between gap-4 text-right text-sm sm:text-base font-bold text-greek-navy dark:text-white"
                  >
                    <span>{faq.question}</span>
                    <Plus
                      className={`w-5 h-5 text-greek-blue dark:text-greek-darkAccent shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-1 text-sm leading-8 text-[#5A6B7B] dark:text-slate-300 border-t border-[#D6E4F0]/60 dark:border-slate-800">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Privacy / LocalStorage Notice Banner (Dismissible)                         */
/* -------------------------------------------------------------------------- */
export function PrivacyNoticeBanner() {
  const [dismissed, setDismissed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('younan_privacy_ack') === '1';
    } catch {
      return false;
    }
  });

  if (dismissed) return null;

  const handleClose = () => {
    setDismissed(true);
    try {
      localStorage.setItem('younan_privacy_ack', '1');
    } catch {
      // ignore
    }
  };

  return (
    <div className="fixed bottom-4 right-4 left-16 sm:left-auto sm:max-w-md z-40 bg-greek-navy text-white border border-white/15 rounded-2xl p-4 shadow-xl flex items-start gap-3">
      <Check className="w-4 h-4 text-blue-300 mt-1 shrink-0" />
      <p className="text-xs leading-6 text-blue-100 flex-1">
        این سایت کوکی تبلیغاتی ندارد. فقط برای یادآوری تنظیمات خودتان (چک‌لیست ۱۰۰ روز و ماشین‌حساب)
        از حافظهٔ مرورگر استفاده می‌شود.
      </p>
      <button
        type="button"
        onClick={handleClose}
        aria-label="بستن اعلان حریم خصوصی"
        className="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-bold shrink-0 transition-colors"
      >
        متوجه شدم
      </button>
    </div>
  );
}
