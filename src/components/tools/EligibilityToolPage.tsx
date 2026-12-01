import {
  ArrowLeft,
  Briefcase,
  Building2,
  Compass,
  GraduationCap,
  Laptop,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { EligibilityWizard } from '../ToolkitHub';
import {
  TOOL_PAGES,
  ToolOfficialFooterSection,
  ToolPageBreadcrumb,
  ToolPageCommonProps,
  useToolPageSeo,
} from './toolPageShared';

const LEGAL_THRESHOLDS = [
  {
    route: 'گلدن ویزا (تغییر کاربری / تاریخی)',
    threshold: '۲۵۰٬۰۰۰ €',
    note: 'کارت ۵ ساله بدون الزام حضور سالانه',
  },
  {
    route: 'گلدن ویزا (مسکونی عادی / آتیکا)',
    threshold: '۴۰۰ تا ۸۰۰ هزار €',
    note: 'حداقل ۱۲۰ متر طبق قانون ۵۱۰۰/۲۰۲۴',
  },
  {
    route: 'دیجیتال نومد و تمکن مالی (FIP)',
    threshold: '۳٬۵۰۰ € / ماه',
    note: '+۲۰٪ همسر و +۱۵٪ هر فرزند',
  },
  {
    route: 'کارت آبی اروپا (EU Blue Card)',
    threshold: '~۳۲٬۰۰۰ € / سال',
    note: 'اجازه کار کامل + اجازه کار همسر',
  },
];

const PERSONA_PROFILES = [
  {
    icon: Building2,
    title: 'سرمایه‌گذار ملکی و خانواده',
    criteria: 'بودجه بالای ۲۵۰ هزار یورو بدون نیاز به اقامت دائمی در سال‌های اول',
    recommended: 'اقامت سرمایه‌گذاری ملکی (Golden Visa)',
    articleSlug: 'greece-golden-visa-property',
  },
  {
    icon: Laptop,
    title: 'برنامه‌نویس، فریلنسر یا بازنشسته',
    criteria: 'درآمد ارزی پایدار از خارج یونان بدون نیاز به خرید ملک',
    recommended: 'ویزای دیجیتال نومد یا تمکن مالی (FIP)',
    articleSlug: 'types-of-greece-residency',
  },
  {
    icon: Briefcase,
    title: 'متخصص فنی، مهندس و مدیر پروژه',
    criteria: 'رزومه قوی و امکان دریافت جاب‌آفر از شرکت‌های آتن و تسالونیکی',
    recommended: 'ویزای کار (Metaklisi) یا بلوکارت اتحادیه اروپا',
    articleSlug: 'greece-work-visa-guide',
  },
  {
    icon: GraduationCap,
    title: 'متقاضی تحصیل و ورود کم‌هزینه',
    criteria: 'دیپلم یا کارشناسی با بودجه ۱۰ تا ۱۵ هزار یورو برای سال اول',
    recommended: 'ویزای دانشجویی نوع D در دانشگاه‌های دولتی یونان',
    articleSlug: 'study-in-greece-2025',
  },
];

export function EligibilityToolPage({
  onSelectTool,
  onBackHome,
  onOpenArticle,
  onOpenPillar,
  onRequestConsult,
}: ToolPageCommonProps) {
  const meta = TOOL_PAGES.eligibility;
  useToolPageSeo(meta);

  return (
    <div className="bg-white dark:bg-greek-darkBg min-h-screen">
      {/* Bespoke Split Aegean-Navy Hero for Eligibility Assessment */}
      <section className="bg-greek-navy text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-14">
          <ToolPageBreadcrumb
            currentLabel={meta.shortTitle}
            onBackHome={onBackHome}
            inverted
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-sky-300 mb-3">
                <Compass className="w-4 h-4 shrink-0" />
                <span>آزمون ۵ مرحله‌ای انتخاب مسیر اقامت</span>
                <span aria-hidden="true">·</span>
                <span className="text-blue-200 font-medium">{meta.legalRef}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-[38px] font-black leading-[1.35] mb-4">
                {meta.h1}
              </h1>

              <p className="text-sm sm:text-base text-blue-100 leading-8 max-w-2xl">
                {meta.bluf}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onSelectTool('route-comparator')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-greek-navy hover:bg-greek-light text-xs font-extrabold transition-colors"
                >
                  <Scale className="w-4 h-4 text-greek-blue" />
                  <span>مقایسه جدولی ۶ مسیر اقامت</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectTool('cost-calculator')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-bold transition-colors"
                >
                  <span>محاسبه بودجه موردنیاز هر مسیر</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white/8 border border-white/15 rounded-2xl p-5 sm:p-6">
              <div className="flex items-center gap-2 text-xs font-bold text-sky-300 mb-4">
                <ShieldCheck className="w-4 h-4" />
                <span>آستانه‌های قانونی مبنای ارزیابی (۲۰۲۵–۲۰۲۶)</span>
              </div>
              <div className="divide-y divide-white/10">
                {LEGAL_THRESHOLDS.map((item) => (
                  <div
                    key={item.route}
                    className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3"
                  >
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-white">{item.route}</p>
                      <p className="text-[11px] text-blue-200 mt-0.5">{item.note}</p>
                    </div>
                    <span
                      dir="ltr"
                      className="text-xs sm:text-sm font-extrabold text-sky-300 tabular-nums whitespace-nowrap shrink-0"
                    >
                      {item.threshold}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Eligibility Wizard Workspace */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-14">
        <div className="bg-white dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800 rounded-2xl p-6 sm:p-10 shadow-[0_6px_28px_rgba(13,94,175,0.08)]">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-1.5">
              محاسبه ۱۰۰٪ محلی و بدون نیاز به شماره تماس
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-greek-navy dark:text-white">
              به ۵ پرسش زیر پاسخ دهید تا مسیر منطبق با شرایط شما مشخص شود
            </h2>
          </div>
          <EligibilityWizard
            onOpenArticle={onOpenArticle}
            onRequestConsult={onRequestConsult}
          />
        </div>
      </section>

      {/* Bespoke Section: 4 Quick Profile Matching Archetypes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
        <div className="mb-6">
          <p className="text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-1">
            تطبیق سریع پروفایل‌های رایج ایرانیان
          </p>
          <h2 className="text-xl sm:text-2xl font-extrabold text-greek-navy dark:text-white">
            کدام الگو بیشترین شباهت را به وضعیت فعلی شما دارد؟
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {PERSONA_PROFILES.map((p) => {
            const PIcon = p.icon;
            return (
              <div
                key={p.title}
                className="p-5 rounded-2xl border border-[#D6E4F0] dark:border-slate-800 bg-[#F8FBFE] dark:bg-greek-darkCard flex flex-col justify-between gap-4"
              >
                <div>
                  <span className="w-10 h-10 rounded-xl bg-greek-blue/10 text-greek-blue dark:text-greek-darkAccent flex items-center justify-center mb-3">
                    <PIcon className="w-5 h-5" />
                  </span>
                  <h3 className="text-sm font-extrabold text-greek-navy dark:text-white">
                    {p.title}
                  </h3>
                  <p className="text-xs text-[#5A6B7B] dark:text-slate-400 leading-6 mt-1.5">
                    {p.criteria}
                  </p>
                  <p className="text-xs font-bold text-greek-blue dark:text-greek-darkAccent mt-3 pt-3 border-t border-[#D6E4F0] dark:border-slate-800">
                    مسیر پیشنهادی: {p.recommended}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenArticle(p.articleSlug)}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-greek-navy dark:text-white hover:text-greek-blue dark:hover:text-greek-darkAccent transition-colors"
                >
                  <span>مطالعه جزئیات این مسیر</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      <ToolOfficialFooterSection
        meta={meta}
        onOpenPillar={onOpenPillar}
        onSelectTool={onSelectTool}
      />
    </div>
  );
}
