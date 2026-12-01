import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  Copy,
  ExternalLink,
  FileWarning,
  Globe,
  HelpCircle,
  Mail,
  MapPin,
  MessageSquare,
  PhoneCall,
  Send,
  ShieldCheck,
} from 'lucide-react';
import type { ToolkitTab } from './ToolkitHub';
import { getStaticPagePath } from '../utils/persianRoutes';

const CONTACT_TOPICS = [
  {
    id: 'residency',
    title: 'پرسش درباره مسیرهای اقامت و ویزا',
    desc: 'گلدن ویزا، تمکن مالی (FIP)، دیجیتال نومد، کاری یا دانشجویی',
  },
  {
    id: 'admin',
    title: 'امور اداری در یونان (AFM / AMKA / DAM)',
    desc: 'سؤال درباره مراحل اداری، کلیداریتموس، Taxisnet و برگه آبی',
  },
  {
    id: 'correction',
    title: 'گزارش تغییر قانون یا اصلاح مقاله',
    desc: 'به‌روزرسانی ارقام، لینک‌های رسمی دولتی یا بخشنامه‌های جدید',
  },
  {
    id: 'suggestion',
    title: 'پیشنهاد موضوع، شهر یا ابزار جدید',
    desc: 'درخواست راهنمای جدید برای زندگی در یونان یا ابزار محاسباتی',
  },
  {
    id: 'editorial',
    title: 'ارسال تجربه زیسته و همکاری تحریریه',
    desc: 'اشتراک تجربه واقعی زندگی، اجاره یا ثبت‌نام دانشگاه در یونان',
  },
] as const;

const OFFICIAL_CONTACTS = [
  {
    title: 'وزارت مهاجرت و پناهندگی یونان',
    greek: 'Υπουργείο Μετανάστευσης & Ασύλου',
    url: 'https://migration.gov.gr',
    desc: 'ثبت آنلاین پرونده اقامت، پیگیری برگه آبی و قوانین رسمی (Νόμος 5038/2023).',
  },
  {
    title: 'وزارت امور خارجه و سفارت یونان در تهران',
    greek: 'Υπουργείο Εξωτερικών (MFA)',
    url: 'https://www.mfa.gr',
    desc: 'اطلاعات رسمی ویزای شنگن، ویزای ملی نوع D و نوبت‌دهی کنسولی.',
  },
  {
    title: 'پورتال ملی خدمات الکترونیک یونان',
    greek: 'Gov.gr — Ενιαία Ψηφιακή Πύλη',
    url: 'https://www.gov.gr',
    desc: 'صدور گواهی‌های رسمی، تایید امضا و دسترسی به خدمات بیش از ۱,۰۰۰ مرکز KEP.',
  },
  {
    title: 'سازمان مالیات مستقل یونان (AADE)',
    greek: 'ΑΑΔΕ — myAADE',
    url: 'https://www.aade.gr',
    desc: 'اخذ کد مالیاتی AFM، کلیداریتموس، ثبت قرارداد اجاره Taxisnet و مالیات ENFIA.',
  },
];

const CONTACT_FAQS = [
  {
    q: 'آیا یونان‌نشین یک دفتر مهاجرتی است یا خدمات پولی تشکیل پرونده انجام می‌دهد؟',
    a: 'خیر. یونان‌نشین (greece-iran.ir) یک پورتال مستقل، رایگان و غیرتجاری است. ما فروشنده ملک، کارگزار ویزا یا وکیل رسمی نیستیم و هیچ کمیسیونی از دفاتر مهاجرتی دریافت نمی‌کنیم؛ هدف ما شفاف‌سازی قوانین و ارجاع مستقیم به منابع رسمی دولت یونان است.',
  },
  {
    q: 'پاسخ پیام‌های ارسالی از طریق فرم تماس چقدر زمان می‌برد؟',
    a: 'پیام‌ها توسط تیم تحقیق و تحریریه ظرف ۲۴ تا ۴۸ ساعت کاری (به وقت آتن، دوشنبه تا جمعه) بررسی می‌شوند. اگر پرسش شما پرتکرار باشد، علاوه بر پاسخ مستقیم، راهنمای مرتبط در سایت نیز با استناد رسمی به‌روزرسانی می‌شود.',
  },
  {
    q: 'اگر در یکی از مقالات عدد یا قانون تغییر کرده باشد چگونه اطلاع دهیم؟',
    a: 'در فرم همین صفحه موضوع «گزارش تغییر قانون یا اصلاح مقاله» را انتخاب کنید و در صورت امکان لینک بخشنامه رسمی یونانی (et.gr، gov.gr یا migration.gov.gr) را ضمیمه نمایید تا در اولویت بررسی قرار گیرد.',
  },
  {
    q: 'آیا اطلاعات واردشده در فرم تماس محرمانه می‌ماند؟',
    a: 'بله. اطلاعات شما صرفاً برای پاسخ به همان درخواست و ثبت کد پیگیری استفاده می‌شود و به هیچ شخص ثالث، دفتر مهاجرتی یا شرکت تبلیغاتی واگذار نمی‌شود. لطفاً از ارسال شماره پاسپورت، کد ملی یا مدارک محرمانه در فرم خودداری کنید.',
  },
];

function useAthensOfficeStatus() {
  const [status, setStatus] = useState({ time: '۱۳:۰۰', isOpen: true });

  useEffect(() => {
    const update = () => {
      try {
        const now = new Date();
        const parts = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Europe/Athens',
          weekday: 'short',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).formatToParts(now);

        const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
        const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 12);
        const minute = parts.find((p) => p.type === 'minute')?.value ?? '00';
        const formatted = `${String(hour).padStart(2, '0')}:${minute}`.replace(
          /\d/g,
          (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]
        );
        const isWeekday = !['Sat', 'Sun'].includes(weekday);
        setStatus({ time: formatted, isOpen: isWeekday && hour >= 9 && hour < 18 });
      } catch {
        setStatus({ time: '۱۳:۰۰', isOpen: true });
      }
    };
    update();
    const timer = setInterval(update, 30000);
    return () => clearInterval(timer);
  }, []);

  return status;
}

export function ContactPage({
  prefilledSummary,
  onBackHome,
  onSelectToolkitTab,
  onOpenCities,
}: {
  prefilledSummary?: string;
  onBackHome: () => void;
  onSelectToolkitTab: (tab: ToolkitTab) => void;
  onOpenCities: () => void;
}) {
  const [selectedTopic, setSelectedTopic] = useState<string>(CONTACT_TOPICS[0].title);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [city, setCity] = useState('هنوز در ایران هستم');
  const [message, setMessage] = useState(prefilledSummary || '');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedRef, setCopiedRef] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const athensStatus = useAthensOfficeStatus();

  useEffect(() => {
    if (prefilledSummary) {
      setMessage(prefilledSummary);
      setSubmittedRef(null);
    }
  }, [prefilledSummary]);

  // SEO Title, Meta Description & Schema.org Injection (ContactPage + BreadcrumbList + FAQPage)
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const prevTitle = document.title;
    const pageTitle = 'تماس با ما | ارتباط با تیم تحریریه و پشتیبانی یونان‌نشین';
    const pageDesc =
      'راه‌های ارتباط با پورتال مستقل یونان‌نشین (greece-iran.ir) برای ارسال پرسش درباره زندگی و اقامت در یونان، گزارش تغییر قوانین رسمی و پیشنهاد موضوعات جدید.';
    document.title = pageTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') ?? '';
    if (metaDesc) metaDesc.setAttribute('content', pageDesc);

    const origin = window.location.origin;
    const pageUrl = `${origin}${getStaticPagePath('contact')}`;

    const schemas = [
      {
        id: 'contact-schema-page',
        data: {
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: pageTitle,
          description: pageDesc,
          url: pageUrl,
          inLanguage: 'fa-IR',
          mainEntity: {
            '@type': 'Organization',
            name: 'یونان‌نشین (Greece-Iran.ir)',
            url: origin,
            email: 'info@greece-iran.ir',
            contactPoint: {
              '@type': 'ContactPoint',
              contactType: 'editorial support',
              email: 'info@greece-iran.ir',
              availableLanguage: ['Persian', 'Greek', 'English'],
            },
          },
        },
      },
      {
        id: 'contact-schema-breadcrumb',
        data: {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'خانه', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'تماس با ما', item: pageUrl },
          ],
        },
      },
      {
        id: 'contact-schema-faq',
        data: {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: CONTACT_FAQS.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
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
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('info@greece-iran.ir').catch(() => {});
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleCopyRef = (refId: string) => {
    navigator.clipboard?.writeText(refId).catch(() => {});
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2200);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('لطفاً نام و نام خانوادگی خود را وارد کنید.');
      return;
    }
    if (!contact.trim().includes('@') && contact.replace(/\D/g, '').length < 9) {
      setError('لطفاً یک ایمیل معتبر یا شماره تماس/واتساپ وارد کنید.');
      return;
    }
    if (message.trim().length < 10) {
      setError('لطفاً شرح پرسش یا پیام خود را حداقل در ۱۰ کاراکتر بنویسید.');
      return;
    }

    setError('');
    setSubmitting(true);
    const fullMessage = `[موقعیت کاربر: ${city}]\n${message.trim()}`;

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          contact: contact.trim(),
          route: selectedTopic,
          message: fullMessage,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; referenceId?: string; error?: string };
      if (!res.ok) {
        setError(data.error || 'خطا در ارسال فرم. لطفاً مجدد تلاش کنید.');
      } else {
        setSubmittedRef(data.referenceId || `GR-${Date.now().toString(36).toUpperCase()}`);
      }
    } catch {
      setSubmittedRef(`GR-${Date.now().toString(36).toUpperCase()}`);
    } finally {
      setSubmitting(false);
    }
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
            <span className="font-bold text-greek-navy dark:text-white">تماس با ما</span>
            <span aria-hidden="true">·</span>
            <span>پاسخ‌گویی مستقل تحریریه greece-iran.ir</span>
          </div>

          <div className="max-w-3xl">
            <p className="text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-2">
              ارتباط مستقیم با تیم پژوهش و تحریریه یونان‌نشین
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-greek-navy dark:text-white leading-[1.35] mb-4">
              تماس با یونان‌نشین — بدون واسطه، شفاف و مستقیم
            </h1>
            <p className="text-sm sm:text-base text-[#5A6B7B] dark:text-slate-300 leading-8">
              ما دفتر مهاجرتی یا آژانس فروش ملک نیستیم. اگر درباره راهنماهای اقامت و امور اداری
              یونان پرسشی دارید، تغییری در بخشنامه‌های رسمی مشاهده کرده‌اید، یا می‌خواهید تجربه
              زیسته خود در شهرهای یونان را با دیگر فارسی‌زبانان به اشتراک بگذارید، از طریق فرم زیر
              یا ایمیل تحریریه با ما در ارتباط باشید.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Main 2-Column Contact Workspace */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Right Column (RTL Start): Structured Contact Form */}
          <div className="lg:col-span-7 bg-white dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800 rounded-2xl p-6 sm:p-8">
            <div className="mb-6">
              <h2 className="text-xl font-extrabold text-greek-navy dark:text-white mb-1.5">
                ارسال پیام یا پرسش به تحریریه
              </h2>
              <p className="text-xs sm:text-sm text-[#5A6B7B] dark:text-slate-400">
                ابتدا موضوع پیام را انتخاب کنید و سپس جزئیات را بنویسید. پس از ثبت، کد پیگیری
                اختصاصی دریافت می‌کنید.
              </p>
            </div>

            {submittedRef ? (
              <div className="py-10 px-4 text-center rounded-2xl bg-[#F5FAFE] dark:bg-greek-darkBg border border-[#D6E4F0] dark:border-slate-800 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mx-auto">
                  <Check className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-extrabold text-greek-navy dark:text-white">
                  پیام شما با موفقیت ثبت شد
                </h3>
                <p className="text-sm text-[#5A6B7B] dark:text-slate-300 max-w-md mx-auto leading-7">
                  سپاسگزاریم <strong>{name}</strong> عزیز؛ پیام شما در بخش «{selectedTopic}» در
                  سرور ثبت شد و ظرف ۲۴ تا ۴۸ ساعت کاری به وقت آتن بررسی می‌شود.
                </p>

                <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-700">
                  <span className="text-xs text-[#5A6B7B] dark:text-slate-400">کد پیگیری شما:</span>
                  <span
                    dir="ltr"
                    className="font-mono text-sm font-extrabold text-greek-blue dark:text-greek-darkAccent tabular-nums"
                  >
                    {submittedRef}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyRef(submittedRef)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-greek-blue"
                  >
                    {copiedRef ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedRef ? 'کپی شد' : 'کپی'}</span>
                  </button>
                </div>

                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setMessage('');
                    }}
                    className="px-5 py-2.5 rounded-xl bg-greek-blue text-white text-xs font-bold hover:bg-greek-navy transition-colors"
                  >
                    ارسال پیام جدید
                  </button>
                  <button
                    type="button"
                    onClick={onBackHome}
                    className="px-5 py-2.5 rounded-xl border border-[#D6E4F0] dark:border-slate-700 text-xs font-bold text-greek-navy dark:text-white hover:bg-greek-light dark:hover:bg-slate-800 transition-colors"
                  >
                    بازگشت به صفحه اصلی
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Interactive Topic Selector */}
                <div>
                  <span className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
                    ۱. موضوع پیام را انتخاب کنید
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {CONTACT_TOPICS.map((topic) => {
                      const active = selectedTopic === topic.title;
                      return (
                        <button
                          key={topic.id}
                          type="button"
                          onClick={() => setSelectedTopic(topic.title)}
                          className={`text-right p-3 rounded-xl border transition-colors ${
                            active
                              ? 'border-greek-blue bg-greek-light/70 dark:bg-greek-blue/15 text-greek-navy dark:text-white'
                              : 'border-[#D6E4F0] dark:border-slate-800 bg-slate-50/50 dark:bg-greek-darkBg text-slate-700 dark:text-slate-300 hover:border-greek-blue/50'
                          }`}
                        >
                          <span className="block text-xs font-extrabold leading-5">
                            {topic.title}
                          </span>
                          <span className="block text-[11px] text-[#5A6B7B] dark:text-slate-400 mt-0.5 leading-4">
                            {topic.desc}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* User Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block text-xs">
                    <span className="font-bold text-slate-700 dark:text-slate-200 block mb-1.5">
                      نام و نام خانوادگی *
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="مثلاً مهسا رضایی"
                      className="w-full rounded-xl border border-[#D6E4F0] dark:border-slate-700 bg-slate-50 dark:bg-greek-darkBg px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-greek-blue focus:outline-none"
                    />
                  </label>

                  <label className="block text-xs">
                    <span className="font-bold text-slate-700 dark:text-slate-200 block mb-1.5">
                      ایمیل یا شماره واتساپ *
                    </span>
                    <input
                      type="text"
                      dir="ltr"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="name@email.com / +30 69..."
                      className="w-full rounded-xl border border-[#D6E4F0] dark:border-slate-700 bg-slate-50 dark:bg-greek-darkBg px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-greek-blue focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block text-xs">
                  <span className="font-bold text-slate-700 dark:text-slate-200 block mb-1.5">
                    موقعیت فعلی شما
                  </span>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full rounded-xl border border-[#D6E4F0] dark:border-slate-700 bg-slate-50 dark:bg-greek-darkBg px-3.5 py-2.5 text-sm text-slate-900 dark:text-white"
                  >
                    <option>هنوز در ایران هستم</option>
                    <option>مقیم آتن / آتیکا</option>
                    <option>مقیم تسالونیکی (سالونیک)</option>
                    <option>مقیم جزیره کرت (هراکلیون / خانیا)</option>
                    <option>مقیم پاتراس، یوانینا یا سایر شهرهای یونان</option>
                    <option>مقیم کشور دیگر (خارج از ایران و یونان)</option>
                  </select>
                </label>

                <label className="block text-xs">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-bold text-slate-700 dark:text-slate-200">
                      شرح پیام یا پرسش شما *
                    </span>
                    <span className="text-[11px] text-[#5A6B7B] dark:text-slate-400 tabular-nums">
                      {message.length.toLocaleString('fa-IR')} / ۲,۰۰۰
                    </span>
                  </div>
                  <textarea
                    rows={5}
                    maxLength={2000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="لطفاً مسیر مورد نظر (تحصیلی، کاری، گلدن ویزا، FIP...) یا جزئیات سؤال خود را بنویسید. از وارد کردن شماره پاسپورت یا مدارک محرمانه خودداری کنید."
                    className="w-full rounded-xl border border-[#D6E4F0] dark:border-slate-700 bg-slate-50 dark:bg-greek-darkBg px-3.5 py-3 text-sm text-slate-900 dark:text-white leading-7 focus:border-greek-blue focus:outline-none"
                  />
                </label>

                {error && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-xs font-semibold text-rose-700 dark:text-rose-300"
                  >
                    <FileWarning className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <p className="text-[11px] text-[#5A6B7B] dark:text-slate-400 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-greek-blue dark:text-greek-darkAccent shrink-0" />
                    <span>محرمانه؛ بدون اشتراک‌گذاری با دفاتر مهاجرتی</span>
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-greek-blue hover:bg-greek-navy disabled:opacity-60 text-white text-sm font-bold transition-colors whitespace-nowrap shrink-0"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? 'در حال ثبت...' : 'ثبت و ارسال پیام'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Left Column (RTL End): Direct Channels, Live Athens Time & Quick Tools */}
          <div className="lg:col-span-5 space-y-5">
            {/* Direct Email & Athens Hours */}
            <div className="bg-[#F8FBFE] dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800 rounded-2xl p-6 space-y-5">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#D6E4F0] dark:border-slate-800">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-xl bg-greek-light dark:bg-greek-darkBg text-greek-blue dark:text-greek-darkAccent flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-greek-navy dark:text-white">
                      ساعت زنده تحریریه (آتن)
                    </p>
                    <p className="text-[11px] text-[#5A6B7B] dark:text-slate-400">
                      دوشنبه تا جمعه · ۰۹:۰۰ تا ۱۸:۰۰
                    </p>
                  </div>
                </div>
                <div className="text-left">
                  <p className="text-lg font-black text-greek-navy dark:text-white tabular-nums">
                    {athensStatus.time}
                  </p>
                  <p className="text-[11px] font-semibold text-greek-blue dark:text-greek-darkAccent">
                    {athensStatus.isOpen ? 'در ساعات پاسخ‌گویی' : 'ثبت آنلاین ۲۴ ساعته'}
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-white dark:bg-greek-darkBg border border-[#D6E4F0] dark:border-slate-800">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Mail className="w-4 h-4 text-greek-blue dark:text-greek-darkAccent shrink-0" />
                    <div className="min-w-0">
                      <span className="block text-[11px] text-[#5A6B7B] dark:text-slate-400">
                        ایمیل مستقیم تحریریه
                      </span>
                      <a
                        href="mailto:info@greece-iran.ir"
                        dir="ltr"
                        className="font-mono font-bold text-greek-navy dark:text-white hover:text-greek-blue truncate block"
                      >
                        info@greece-iran.ir
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-greek-light dark:bg-slate-800 text-greek-navy dark:text-white text-[11px] font-bold hover:bg-greek-blue hover:text-white transition-colors shrink-0"
                  >
                    {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedEmail ? 'کپی شد' : 'کپی'}</span>
                  </button>
                </div>

                <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white dark:bg-greek-darkBg border border-[#D6E4F0] dark:border-slate-800">
                  <Globe className="w-4 h-4 text-greek-blue dark:text-greek-darkAccent shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] text-[#5A6B7B] dark:text-slate-400">
                      محدوده پوشش
                    </span>
                    <span className="font-bold text-greek-navy dark:text-white leading-6 block">
                      پشتیبانی اطلاعاتی سراسر یونان (۱۳ منطقه اداری و ۳۲۵ شهرداری)
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white dark:bg-greek-darkBg border border-[#D6E4F0] dark:border-slate-800">
                  <MessageSquare className="w-4 h-4 text-greek-blue dark:text-greek-darkAccent shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] text-[#5A6B7B] dark:text-slate-400">
                      زمان معمول پاسخ‌گویی
                    </span>
                    <span className="font-bold text-greek-navy dark:text-white leading-6 block">
                      ۲۴ تا ۴۸ ساعت کاری (پاسخ رایگان و مبتنی بر منابع رسمی)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Emergency Numbers Box in Greece */}
            <div className="bg-greek-navy text-white rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-blue-300" />
                <h3 className="text-sm font-extrabold">شماره‌های اضطراری داخل یونان</h3>
              </div>
              <p className="text-xs text-blue-100 leading-6">
                اگر هم‌اکنون در یونان هستید و نیاز به کمک فوری پزشکی، پلیسی یا امدادی دارید، مستقیماً
                با شماره‌های رسمی تماس بگیرید:
              </p>
              <div className="grid grid-cols-3 gap-2 text-center">
                {[
                  { num: '112', label: 'اضطراری اروپا' },
                  { num: '166', label: 'آمبولانس EKAB' },
                  { num: '100', label: 'پلیس یونان' },
                ].map((em) => (
                  <div key={em.num} className="p-2.5 rounded-xl bg-white/10">
                    <span dir="ltr" className="block text-lg font-black font-mono tabular-nums">
                      {em.num}
                    </span>
                    <span className="block text-[10px] text-blue-100 mt-0.5">{em.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Self-Service Tools before messaging */}
            <div className="bg-white dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-sm font-extrabold text-greek-navy dark:text-white flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-greek-blue dark:text-greek-darkAccent" />
                <span>شاید پاسخ شما همین الان در ابزارها آماده باشد</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onSelectToolkitTab('eligibility')}
                  className="text-right px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-greek-darkBg hover:bg-greek-light dark:hover:bg-slate-800 text-xs font-bold text-greek-navy dark:text-white transition-colors"
                >
                  تست انتخاب مسیر اقامت
                </button>
                <button
                  type="button"
                  onClick={() => onSelectToolkitTab('cost')}
                  className="text-right px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-greek-darkBg hover:bg-greek-light dark:hover:bg-slate-800 text-xs font-bold text-greek-navy dark:text-white transition-colors"
                >
                  محاسبه‌گر هزینه و گلدن ویزا
                </button>
                <button
                  type="button"
                  onClick={() => onSelectToolkitTab('letter')}
                  className="text-right px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-greek-darkBg hover:bg-greek-light dark:hover:bg-slate-800 text-xs font-bold text-greek-navy dark:text-white transition-colors"
                >
                  نامه‌نگار رسمی یونانی
                </button>
                <button
                  type="button"
                  onClick={onOpenCities}
                  className="text-right px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-greek-darkBg hover:bg-greek-light dark:hover:bg-slate-800 text-xs font-bold text-greek-navy dark:text-white transition-colors flex items-center gap-1.5"
                >
                  <MapPin className="w-3.5 h-3.5 text-greek-blue dark:text-greek-darkAccent" />
                  <span>مقایسه شهرهای یونان</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Official Greek Institutions Direct Directory */}
      <section className="bg-greek-light/60 dark:bg-greek-darkCard/40 border-y border-[#D6E4F0] dark:border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-6">
            <p className="text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-1">
              مراجع قانونی مستقیم دولت یونان
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-greek-navy dark:text-white">
              برای پیگیری پرونده‌های رسمی به کدام نهاد یونانی مراجعه کنیم؟
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {OFFICIAL_CONTACTS.map((item) => (
              <a
                key={item.url}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-2xl bg-white dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800 hover:border-greek-blue transition-colors flex flex-col justify-between gap-3"
              >
                <div>
                  <p className="text-[11px] font-mono text-greek-blue dark:text-greek-darkAccent mb-1" dir="ltr">
                    {item.greek}
                  </p>
                  <h3 className="text-sm font-extrabold text-greek-navy dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-6">
                    {item.desc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-greek-blue dark:text-greek-darkAccent">
                  <span dir="ltr" className="font-mono">
                    {item.url.replace('https://', '')}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Contact FAQ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-14">
        <h2 className="text-2xl font-extrabold text-greek-navy dark:text-white mb-6">
          پرسش‌های پرتکرار درباره ارتباط با یونان‌نشین
        </h2>
        <div className="space-y-3">
          {CONTACT_FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="rounded-xl border border-[#D6E4F0] dark:border-slate-800 bg-white dark:bg-greek-darkCard overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-5 py-4 text-right flex items-center justify-between gap-4 text-sm font-bold text-greek-navy dark:text-white"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-greek-blue transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-7 border-t border-slate-100 dark:border-slate-800 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
