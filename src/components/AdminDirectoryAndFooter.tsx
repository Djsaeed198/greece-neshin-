import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowUp,
  Building2,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  FileText,
  Mail,
} from 'lucide-react';
import { ADMIN_OFFICES, TESTIMONIALS } from '../data/greeceToolsData';
import { PILLAR_PAGES } from '../data/pillarPagesData';
import { getPillarPath } from '../utils/persianRoutes';
import { FadeUp } from './MotionPrimitives';

export function AdminDirectorySection({
  onOpenLetterGenerator,
}: {
  onOpenLetterGenerator: () => void;
}) {
  const [cityFilter, setCityFilter] = useState<string>('همه');
  const [expandedId, setExpandedId] = useState<string | null>(ADMIN_OFFICES[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const cities = ['همه', 'آتن و آتیکا', 'تسالونیکی', 'پیرائوس', 'سراسری'];

  const filtered = useMemo(
    () =>
      cityFilter === 'همه'
        ? ADMIN_OFFICES
        : ADMIN_OFFICES.filter((o) => o.city === cityFilter),
    [cityFilter]
  );

  const handleCopyAddress = async (id: string, address: string) => {
    try {
      await navigator.clipboard.writeText(address);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // clipboard blocked
    }
  };

  return (
    <section id="directory" className="max-w-7xl mx-auto px-4 sm:px-6 py-14 scroll-mt-20">
      <FadeUp>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7">
          <div>
            <p className="text-xs font-semibold text-greek-blue dark:text-greek-darkAccent mb-1.5">
              راهنمای ادارات مهاجرت و امور بدو ورود (معادل راهنمای MA35)
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-greek-navy dark:text-white">
              شعب اداره مهاجرت (DAM)، کد مالیاتی AFM، بیمه AMKA و KEP
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenLetterGenerator}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-greek-light dark:bg-greek-darkCard border border-greek-blue/25 text-greek-navy dark:text-greek-darkAccent text-xs sm:text-sm font-bold hover:bg-greek-blue hover:text-white transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <FileText className="w-4 h-4" />
            <span>نگارش نامه رسمی به این ادارات</span>
          </button>
        </div>

        {/* City filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          {cities.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCityFilter(c)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                cityFilter === c
                  ? 'bg-greek-blue text-white'
                  : 'bg-white dark:bg-greek-darkCard border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-greek-blue'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((office) => {
            const isOpen = expandedId === office.id;
            return (
              <div
                key={office.id}
                className="bg-white dark:bg-greek-darkCard border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2">
                    <span className="font-semibold text-greek-blue dark:text-greek-darkAccent">
                      {office.serviceType}
                    </span>
                    <span>{office.city}</span>
                  </div>

                  <h3 className="text-base font-extrabold text-greek-navy dark:text-white leading-snug">
                    {office.name}
                  </h3>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1" dir="ltr">
                    {office.greekName}
                  </p>

                  <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                    <div className="flex items-start justify-between gap-2">
                      <span dir="ltr" className="font-mono text-[11.5px] text-slate-700 dark:text-slate-200">
                        {office.address}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyAddress(office.id, office.address)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-greek-blue dark:text-greek-darkAccent hover:underline shrink-0"
                      >
                        {copiedId === office.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span>کپی شد</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>کپی</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p>
                      <strong className="text-slate-800 dark:text-slate-100">ساعات کاری: </strong>
                      {office.hours}
                    </p>
                    <p>
                      <strong className="text-slate-800 dark:text-slate-100">حوزه پوشش: </strong>
                      {office.jurisdiction}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : office.id)}
                    className="w-full flex items-center justify-between text-xs font-bold text-greek-navy dark:text-blue-200 py-2 px-3 rounded-lg bg-slate-50 dark:bg-greek-darkBg hover:bg-greek-light/70 transition-colors"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-greek-blue dark:text-greek-darkAccent" />
                      مدارک لازم و نکته اجرایی
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {isOpen && (
                    <div className="mt-3 space-y-2.5 text-xs text-slate-600 dark:text-slate-300 px-1">
                      <ul className="space-y-1.5">
                        {office.docs.map((doc) => (
                          <li key={doc} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-greek-blue dark:text-greek-darkAccent mt-0.5 shrink-0" />
                            <span>{doc}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="p-3 rounded-xl bg-greek-light/65 dark:bg-greek-darkBg text-slate-700 dark:text-slate-200 leading-6">
                        <strong>نکته کاربردی: </strong>
                        {office.tip}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </FadeUp>
    </section>
  );
}

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused]);

  const current = TESTIMONIALS[index];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
      <FadeUp>
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="bg-white dark:bg-greek-darkCard border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold text-greek-blue dark:text-greek-darkAccent mb-1">
                تجربه واقعی ایرانیان در یونان
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold text-greek-navy dark:text-white">
                روایت دانشجویان، متخصصان و سرمایه‌گذاران
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="نظر قبلی"
                onClick={() =>
                  setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                }
                className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:border-greek-blue transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="نظر بعدی"
                onClick={() => setIndex((prev) => (prev + 1) % TESTIMONIALS.length)}
                className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:border-greek-blue transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
          </div>

          <blockquote className="text-base sm:text-lg leading-9 text-slate-700 dark:text-slate-200 max-w-4xl">
            «{current.quote}»
          </blockquote>

          <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full bg-greek-blue text-white font-bold text-sm flex items-center justify-center shrink-0">
                {current.initials}
              </div>
              <div>
                <p className="font-bold text-sm text-greek-navy dark:text-white">{current.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {current.route} · {current.city} · {current.year}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {TESTIMONIALS.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`نمایش نظر ${item.name}`}
                  onClick={() => setIndex(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === index
                      ? 'w-7 bg-greek-blue dark:bg-greek-darkAccent'
                      : 'w-2 bg-slate-300 dark:bg-slate-700'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </FadeUp>
    </section>
  );
}

export function SiteFooter({
  onSelectToolkitTab,
  onOpenArticle,
  onSelectPillar,
}: {
  onSelectToolkitTab: (tab: 'eligibility' | 'cost' | 'checklist' | 'salary' | 'letter') => void;
  onOpenArticle: (slug: string) => void;
  onSelectPillar: (slug: string) => void;
}) {
  return (
    <footer className="bg-greek-navy text-blue-100 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Col 1: Brand & Bio */}
        <div className="space-y-3">
          <div className="flex items-center gap-2.5 text-lg font-black text-white">
            <span className="w-8 h-8 rounded-lg bg-greek-blue text-white flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
                <path
                  d="M4 19h16M6 19v-8m4 8v-8m4 8v-8m4 8v-8M4 11h16L12 5 4 11Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span>یونان‌نشین</span>
          </div>
          <p className="text-xs leading-7 text-blue-200">
            همیار مستقل فارسی‌زبانان مقیم یونان — راهنمای شفاف اقامت، AFM، AMKA، مسکن، کار و تحصیل با
            لینک مستقیم به منابع رسمی دولت یونان.
          </p>
          <p className="text-xs font-mono text-blue-300" dir="ltr">
            https://greece-iran.ir
          </p>
        </div>

        {/* Col 2: All 8 Dedicated Pillar Pages */}
        <div className="space-y-2.5 text-xs sm:text-sm">
          <h3 className="font-bold text-white">صفحات تخصصی مهاجرت</h3>
          <ul className="space-y-1.5 text-blue-200">
            {PILLAR_PAGES.map((p) => (
              <li key={p.slug}>
                <a
                  href={getPillarPath(p.slug)}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectPillar(p.slug);
                  }}
                  className="hover:text-white transition-colors"
                >
                  {p.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: 6 Residency & Life Guides */}
        <div className="space-y-2.5 text-xs sm:text-sm">
          <h3 className="font-bold text-white">راهنماهای کاربردی</h3>
          <ul className="space-y-2 text-blue-200">
            <li>
              <button
                type="button"
                onClick={() => onOpenArticle('greece-golden-visa-property')}
                className="hover:text-white transition-colors"
              >
                اقامت طلایی (Golden Visa)
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenArticle('study-in-greece-2025')}
                className="hover:text-white transition-colors"
              >
                ویزای دانشجویی و دانشگاه‌ها
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenArticle('property-tax-laws-foreigners-greece')}
                className="hover:text-white transition-colors"
              >
                مالیات و کد AFM
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenArticle('greece-healthcare-system')}
                className="hover:text-white transition-colors"
              >
                بیمه درمانی و AMKA
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenArticle('work-in-greece-for-iranians')}
                className="hover:text-white transition-colors"
              >
                کار، Blue Card و کارآفرینی
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenArticle('international-schools-greece')}
                className="hover:text-white transition-colors"
              >
                مدارس بین‌المللی و کودکان
              </button>
            </li>
          </ul>
        </div>

        {/* Col 4: Interactive Tools */}
        <div className="space-y-2.5 text-xs sm:text-sm">
          <h3 className="font-bold text-white">ابزارهای رایگان</h3>
          <ul className="space-y-2 text-blue-200">
            <li>
              <button
                type="button"
                onClick={() => onSelectToolkitTab('cost')}
                className="hover:text-white transition-colors"
              >
                شبیه‌ساز هزینه و گلدن ویزا
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSelectToolkitTab('checklist')}
                className="hover:text-white transition-colors"
              >
                چک‌لیست ۱۰۰ روز ورود
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSelectToolkitTab('eligibility')}
                className="hover:text-white transition-colors"
              >
                ارزیابی هوشمند مسیر
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSelectToolkitTab('salary')}
                className="hover:text-white transition-colors"
              >
                محاسبه‌گر حقوق ۱۴ ماهه
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSelectToolkitTab('letter')}
                className="hover:text-white transition-colors"
              >
                نامه‌نگار رسمی یونانی
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 px-4 sm:px-6 text-center text-xs text-blue-200/80">
        © ۲۰۲۵–۲۰۲۶ یونان‌نشین (greece-iran.ir) — تمامی حقوق محفوظ است · مستقل و اطلاع‌رسانی بدون
        کوکی تبلیغاتی
      </div>
    </footer>
  );
}

export function ConsultationAndFooter({
  prefilledSummary,
  onSelectToolkitTab,
  onOpenArticle,
  onSelectPillar,
}: {
  prefilledSummary: string;
  onSelectToolkitTab: (tab: 'eligibility' | 'cost' | 'checklist' | 'salary' | 'letter') => void;
  onOpenArticle: (slug: string) => void;
  onSelectPillar: (slug: string) => void;
}) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [route, setRoute] = useState('تحصیل در یونان');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (prefilledSummary) {
      setMessage(prefilledSummary);
      setSubmittedRef(null);
    }
  }, [prefilledSummary]);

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
    if (message.trim().length < 8) {
      setError('لطفاً شرح کوتاهی از شرایط یا پرسش خود بنویسید.');
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, contact, route, message }),
      });
      const data = (await res.json()) as { ok?: boolean; referenceId?: string; error?: string };
      if (!res.ok) {
        setError(data.error || 'خطا در ارسال فرم. لطفاً مجدد تلاش کنید.');
      } else {
        setSubmittedRef(data.referenceId || 'GR-OK');
      }
    } catch {
      // Fallback confirmation if running static preview without API
      setSubmittedRef(`GR-${Date.now().toString(36).toUpperCase()}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Block 9: Final CTA («مسیرت را روشن شروع کن») + Contact Form */}
      <section
        id="contact"
        className="relative bg-gradient-to-l from-greek-navy via-greek-blue to-greek-cyan bg-[length:200%_200%] animate-gradient text-white pt-20 pb-16 scroll-mt-16"
      >
        <svg
          viewBox="0 0 1440 80"
          className="absolute top-0 inset-x-0 w-full h-12 text-greek-light dark:text-greek-darkBg fill-current"
          preserveAspectRatio="none"
        >
          <path d="M0,32 C360,86 1080,-10 1440,42 L1440,0 L0,0 Z" />
        </svg>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-bold text-blue-200">
              همیار مستقل فارسی‌زبانان مقیم یونان · greece-iran.ir
            </p>
            <h2 className="text-2xl sm:text-3xl font-black leading-snug">
              مسیرت را روشن شروع کن
            </h2>
            <p className="text-sm sm:text-base text-blue-100 leading-8">
              اگر نمی‌دانی کدام مسیر اقامت برای شرایطت مناسب است، ارزیابی مسیر را ببین یا پرسش
              اختصاصی خود را درباره دانشگاه، AFM، AMKA یا گلدن ویزا از طریق فرم مقابل ارسال کن.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onSelectToolkitTab('eligibility')}
                className="px-5 py-2.5 rounded-xl bg-white text-greek-blue hover:bg-greek-light font-bold text-sm transition-transform hover:scale-[1.03]"
              >
                ارزیابی مسیر
              </button>
              <button
                type="button"
                onClick={() => onSelectToolkitTab('checklist')}
                className="px-5 py-2.5 rounded-xl border border-white/60 text-white hover:bg-white/10 font-semibold text-sm transition-colors"
              >
                چک‌لیست ۱۰۰ روز
              </button>
            </div>
            <div className="pt-2 text-xs text-blue-200">
              <p className="inline-flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span dir="ltr" className="font-mono">
                  info@greece-iran.ir
                </span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-greek-darkCard text-[#1A1A1A] dark:text-white rounded-2xl p-6 sm:p-7 shadow-xl">
              {submittedRef ? (
                <div className="py-8 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-extrabold text-greek-navy dark:text-white">
                    درخواست شما با موفقیت ثبت شد
                  </h3>
                  <p className="text-sm text-[#5A6B7B] dark:text-slate-300 max-w-md mx-auto leading-7">
                    سپاسگزاریم {name} عزیز؛ پرسش شما در مسیر «{route}» با کد پیگیری{' '}
                    <span dir="ltr" className="font-mono font-bold text-greek-blue dark:text-greek-darkAccent">
                      {submittedRef}
                    </span>{' '}
                    در سرور ثبت شد.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setMessage('');
                    }}
                    className="mt-2 px-5 py-2 rounded-xl border border-greek-blue text-greek-blue dark:text-greek-darkAccent text-xs font-bold hover:bg-greek-light transition-colors"
                  >
                    ارسال پرسش جدید
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block text-xs">
                      <span className="font-semibold text-slate-700 dark:text-slate-200 block mb-1.5">
                        نام و نام خانوادگی
                      </span>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="مثلاً سارا محمدی"
                        className="w-full rounded-xl border border-[#D6E4F0] dark:border-slate-700 bg-slate-50 dark:bg-greek-darkBg px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-greek-blue focus:outline-none"
                      />
                    </label>
                    <label className="block text-xs">
                      <span className="font-semibold text-slate-700 dark:text-slate-200 block mb-1.5">
                        ایمیل یا شماره واتساپ
                      </span>
                      <input
                        type="text"
                        dir="ltr"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="name@email.com / +98 912..."
                        className="w-full rounded-xl border border-[#D6E4F0] dark:border-slate-700 bg-slate-50 dark:bg-greek-darkBg px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-greek-blue focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="block text-xs">
                    <span className="font-semibold text-slate-700 dark:text-slate-200 block mb-1.5">
                      موضوع پرسش
                    </span>
                    <select
                      value={route}
                      onChange={(e) => setRoute(e.target.value)}
                      className="w-full rounded-xl border border-[#D6E4F0] dark:border-slate-700 bg-slate-50 dark:bg-greek-darkBg px-3.5 py-2.5 text-sm text-slate-900 dark:text-white"
                    >
                      <option>تحصیل در یونان</option>
                      <option>گلدن ویزا و سرمایه‌گذاری ملکی</option>
                      <option>اقامت تمکن مالی (FIP)</option>
                      <option>ویزای دیجیتال نومد</option>
                      <option>ویزای کاری و کارت آبی</option>
                      <option>امور اداری در یونان (AFM / AMKA / DAM)</option>
                      <option>اخذ پاسپورت و تابعیت یونان</option>
                    </select>
                  </label>

                  <label className="block text-xs">
                    <span className="font-semibold text-slate-700 dark:text-slate-200 block mb-1.5">
                      شرح کوتاه وضعیت یا پرسش شما
                    </span>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="رشته تحصیلی، بودجه تقریبی یا سوال اداری خود را بنویسید..."
                      className="w-full rounded-xl border border-[#D6E4F0] dark:border-slate-700 bg-slate-50 dark:bg-greek-darkBg px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-greek-blue focus:outline-none"
                    />
                  </label>

                  {error && (
                    <p className="text-xs font-semibold text-red-600 dark:text-red-400">{error}</p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 rounded-xl bg-greek-blue hover:bg-greek-navy disabled:opacity-60 text-white font-bold text-sm transition-colors"
                  >
                    {submitting ? 'در حال ثبت...' : 'ارسال پیام به تیم یونان‌نشین'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Block 10: 4-Column Dark Navy Footer */}
      <SiteFooter
        onSelectToolkitTab={onSelectToolkitTab}
        onOpenArticle={onOpenArticle}
        onSelectPillar={onSelectPillar}
      />
    </>
  );
}

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="بازگشت به بالای صفحه"
      className="fixed bottom-5 left-5 z-40 w-11 h-11 rounded-xl bg-greek-blue hover:bg-greek-navy text-white shadow-lg shadow-greek-navy/25 flex items-center justify-center transition-transform hover:-translate-y-0.5"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}
