import {
  ArrowLeft,
  Briefcase,
  Calculator,
  Compass,
  Globe2,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { GreecePracticalUpgrades } from '../GreecePracticalUpgrades';
import {
  TOOL_PAGES,
  ToolOfficialFooterSection,
  ToolPageBreadcrumb,
  ToolPageCommonProps,
  useToolPageSeo,
} from './toolPageShared';

const DECISION_LENSES = [
  {
    icon: Globe2,
    title: 'مسیر بدون الزام حضور سالانه',
    winner: 'گلدن ویزای یونان (خرید ملک)',
    detail:
      'تنها مسیر اقامت یونان که برای تمدید کارت ۵ ساله آن نیاز به سکونت پیوسته ندارید. مناسب خانواده‌هایی که به رفت‌وآمد آزاد در منطقه شنگن نیاز دارند.',
    caveat: 'توجه: دریافت پاسپورت یونان در این مسیر نیز مستلزم ۷ سال اقامت فیزیکی واقعی و قبولی در آزمون زبان است.',
  },
  {
    icon: Briefcase,
    title: 'اجازه کار کامل برای شما و همسر',
    winner: 'کارت آبی اروپا (EU Blue Card) و اقامت کاری',
    detail:
      'با دریافت قرارداد کاری معتبر و بیمه e-EFKA، نه‌تنها اجازه اشتغال کامل دارید بلکه در مسیر بلوکارت همسر شما نیز بلافاصله اجازه کار در بازار یونان را کسب می‌کند.',
    caveat: 'برای محاسبه حقوق خالص ۱۴ ماهه پس از کسر بیمه و مالیات، از محاسبه‌گر حقوق استفاده کنید.',
  },
  {
    icon: ShieldCheck,
    title: 'مهاجرت بدون خرید ملک و بدون جاب‌آفر یونانی',
    winner: 'دیجیتال نومد و تمکن مالی (FIP)',
    detail:
      'اگر درآمد ارزی پایدار از خارج یونان دارید (حداقل ۳٬۵۰۰ یورو ماهانه برای متقاضی اصلی)، بدون قفل‌کردن سرمایه در ملک می‌توانید اقامت ۲ تا ۳ ساله قابل تمدید دریافت کنید.',
    caveat: 'تفاوت کلیدی: در دیجیتال نومد درآمد از کار دورکاری فعال است اما در FIP درآمد باید غیرفعال باشد.',
  },
];

export function RouteComparatorToolPage({
  onSelectTool,
  onBackHome,
  onOpenArticle,
  onOpenPillar,
}: ToolPageCommonProps) {
  const meta = TOOL_PAGES['route-comparator'];
  useToolPageSeo(meta);

  return (
    <div className="bg-white dark:bg-greek-darkBg min-h-screen">
      {/* Bespoke Strategic Comparison Hero */}
      <section className="bg-gradient-to-b from-[#EDF5FC] to-white dark:from-[#0B1C2D] dark:to-greek-darkBg border-b border-[#D6E4F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-12">
          <ToolPageBreadcrumb currentLabel={meta.shortTitle} onBackHome={onBackHome} />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-2.5">
                <Scale className="w-4 h-4 shrink-0" />
                <span>جدول مقایسه حقوقی ۶ مسیر قانونی اقامت</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#5A6B7B] dark:text-slate-400 font-medium">{meta.legalRef}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-[38px] font-black text-greek-navy dark:text-white leading-[1.35] mb-4">
                {meta.h1}
              </h1>

              <p className="text-sm sm:text-base text-[#5A6B7B] dark:text-slate-300 leading-8">
                {meta.bluf}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onSelectTool('eligibility')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-greek-blue hover:bg-greek-navy text-white text-xs font-extrabold transition-colors"
              >
                <Compass className="w-4 h-4" />
                <span>تست ارزیابی هوشمند مسیر</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectTool('cost-calculator')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-700 hover:border-greek-blue text-greek-navy dark:text-white text-xs font-bold transition-colors"
              >
                <Calculator className="w-4 h-4 text-greek-blue dark:text-greek-darkAccent" />
                <span>محاسبه هزینه مسیرها</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Route Comparator Workspace */}
      <div className="py-2">
        <GreecePracticalUpgrades onOpenArticle={onOpenArticle} mode="comparator" />
      </div>

      {/* Bespoke Section: 3 Decision Lenses Summary */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
        <div className="mb-6">
          <p className="text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-1">
            جمع‌بندی شفاف برای تصمیم‌گیری سریع
          </p>
          <h2 className="text-xl sm:text-2xl font-extrabold text-greek-navy dark:text-white">
            کدام مسیر اقامت یونان با اولویت اصلی شما سازگارتر است؟
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {DECISION_LENSES.map((lens) => {
            const LensIcon = lens.icon;
            return (
              <div
                key={lens.title}
                className="p-6 rounded-2xl border border-[#D6E4F0] dark:border-slate-800 bg-[#F8FBFE] dark:bg-greek-darkCard flex flex-col justify-between gap-4"
              >
                <div>
                  <span className="w-10 h-10 rounded-xl bg-greek-blue/10 text-greek-blue dark:text-greek-darkAccent flex items-center justify-center mb-3.5">
                    <LensIcon className="w-5 h-5" />
                  </span>
                  <h3 className="text-base font-extrabold text-greek-navy dark:text-white">
                    {lens.title}
                  </h3>
                  <p className="text-xs font-bold text-greek-blue dark:text-greek-darkAccent mt-1.5">
                    گزینه برتر: {lens.winner}
                  </p>
                  <p className="text-xs sm:text-sm text-[#5A6B7B] dark:text-slate-300 leading-7 mt-3">
                    {lens.detail}
                  </p>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 pt-3 border-t border-[#D6E4F0] dark:border-slate-800 leading-5">
                  {lens.caveat}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-6 p-5 rounded-2xl bg-greek-light/60 dark:bg-greek-darkCard border border-greek-blue/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs sm:text-sm font-bold text-greek-navy dark:text-white">
            هنوز میان دو مسیر مردد هستید؟ در ۵ سوال کوتاه، پروفایل خود را بسنجید.
          </p>
          <button
            type="button"
            onClick={() => onSelectTool('eligibility')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-greek-blue hover:bg-greek-navy text-white text-xs font-extrabold transition-colors shrink-0"
          >
            <span>شروع ارزیابی هوشمند</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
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
