import {
  ArrowLeft,
  Calculator,
  Home,
  Landmark,
  MapPin,
  Receipt,
} from 'lucide-react';
import { MigrationCostCalculator } from '../ToolkitHub';
import {
  TOOL_PAGES,
  ToolOfficialFooterSection,
  ToolPageBreadcrumb,
  ToolPageCommonProps,
  useToolPageSeo,
} from './toolPageShared';

const GOLDEN_HIDDEN_COSTS = [
  { item: 'مالیات انتقال سند ملک (Φόρος Μεταβίβασης)', rate: '۳.۰۹٪ ارزش سند', note: 'پرداخت به AADE پیش از امضای سند' },
  { item: 'حق‌التحریر دفترخانه رسمی (Συμβολαιογράφος)', rate: '۱٪ تا ۱.۵٪ + VAT', note: 'تنظیم و ثبت قرارداد قطعی خرید' },
  { item: 'ثبت سند در اداره کاداستر (Κτηματολόγιο)', rate: '۰.۵٪ تا ۰.۸٪', note: 'تثبیت مالکیت رسمی در سیستم ملی املاک' },
  { item: 'وکیل مستقل بررسی حقوقی ملک و پرونده', rate: '۱٪ تا ۱.۵٪ + VAT', note: 'استعلام بدهی، رهن و کاربری قانونی ملک' },
  { item: 'تمبر دولتی کارت اقامت (e-Paravolo)', rate: '۲٬۰۰۰ € متقاضی اصلی', note: 'و ۱۵۰ € برای هر عضو همراه خانواده' },
];

const RENTAL_SETUP_COSTS = [
  { item: 'ودیعه اجاره (Εγγύηση)', amount: '۱ تا ۲ ماه اجاره', note: 'در قرارداد رسمی Taxisnet ثبت می‌شود' },
  { item: 'کمیسیون مشاور املاک (Μεσίτης)', amount: 'نصف تا ۱ ماه اجاره + ۲۴٪ VAT', note: 'در صورت اجاره مستقیم از مالک صفر است' },
  { item: 'شارژ ساختمان و گرمایش (Κοινόχρηστα)', amount: '۳۵ تا ۹۰ € / ماه', note: 'در زمستان برای ساختمان‌های موتورخانه بالاتر است' },
  { item: 'برق، آب و اینترنت فیبر نوری', amount: '۹۵ تا ۱۵۰ € / ماه', note: 'نیازمند انتقال قبض برق به کد AFM مستاجر' },
];

export function CostCalculatorToolPage({
  onSelectTool,
  onBackHome,
  onOpenPillar,
  onRequestConsult,
  onOpenCities,
}: ToolPageCommonProps) {
  const meta = TOOL_PAGES['cost-calculator'];
  useToolPageSeo(meta);

  return (
    <div className="bg-white dark:bg-greek-darkBg min-h-screen">
      {/* Bespoke Editorial Financial Hero with Live Greek Benchmarks */}
      <section className="bg-gradient-to-b from-[#EFF6FC] to-white dark:from-[#0C1D30] dark:to-greek-darkBg border-b border-[#D6E4F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-12">
          <ToolPageBreadcrumb currentLabel={meta.shortTitle} onBackHome={onBackHome} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-2.5">
                <Calculator className="w-4 h-4 shrink-0" />
                <span>برآورد شفاف مخارج زندگی و خرید ملک</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#5A6B7B] dark:text-slate-400 font-medium">{meta.legalRef}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-[38px] font-black text-greek-navy dark:text-white leading-[1.35] mb-4">
                {meta.h1}
              </h1>

              <p className="text-sm sm:text-base text-[#5A6B7B] dark:text-slate-300 leading-8 max-w-2xl">
                {meta.bluf}
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-3 gap-3">
              <div className="p-4 rounded-2xl bg-white dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800">
                <span className="text-[11px] font-semibold text-[#5A6B7B] dark:text-slate-400 block">
                  میانگین تک‌نفره آتن
                </span>
                <span dir="ltr" className="text-xl font-black text-greek-navy dark:text-white mt-1 block tabular-nums">
                  ~1,150 €
                </span>
                <span className="text-[11px] text-greek-blue dark:text-greek-darkAccent">ماهانه با اجاره</span>
              </div>
              <div className="p-4 rounded-2xl bg-white dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800">
                <span className="text-[11px] font-semibold text-[#5A6B7B] dark:text-slate-400 block">
                  تسالونیکی
                </span>
                <span dir="ltr" className="text-xl font-black text-greek-navy dark:text-white mt-1 block tabular-nums">
                  ~900 €
                </span>
                <span className="text-[11px] text-emerald-700 dark:text-emerald-400">۲۲٪ اقتصادی‌تر</span>
              </div>
              <div className="p-4 rounded-2xl bg-white dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800">
                <span className="text-[11px] font-semibold text-[#5A6B7B] dark:text-slate-400 block">
                  مالیات انتقال ملک
                </span>
                <span dir="ltr" className="text-xl font-black text-greek-blue dark:text-greek-darkAccent mt-1 block tabular-nums">
                  3.09%
                </span>
                <span className="text-[11px] text-[#5A6B7B] dark:text-slate-400">نرخ ثابت قانونی</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Cost & Golden Visa Calculator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-12">
        <div className="bg-white dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800 rounded-2xl p-5 sm:p-8 shadow-[0_6px_28px_rgba(13,94,175,0.07)]">
          <MigrationCostCalculator onRequestConsult={onRequestConsult} />
        </div>
      </section>

      {/* Bespoke Section: Hidden Property Costs & Rental Setup Breakdown */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Property Hidden Costs */}
          <div className="p-6 rounded-2xl border border-[#D6E4F0] dark:border-slate-800 bg-[#F8FBFE] dark:bg-greek-darkCard">
            <div className="flex items-center gap-2 text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-2">
              <Landmark className="w-4 h-4" />
              <span>تفکیک هزینه‌های جانبی خرید ملک (قانون ۵۱۰۰/۲۰۲۴)</span>
            </div>
            <h2 className="text-lg font-extrabold text-greek-navy dark:text-white mb-4">
              چرا روی قیمت ملک گلدن ویزا ۶ تا ۹ درصد اضافه می‌شود؟
            </h2>
            <div className="divide-y divide-[#D6E4F0] dark:divide-slate-800">
              {GOLDEN_HIDDEN_COSTS.map((row) => (
                <div key={row.item} className="py-3 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs sm:text-sm font-bold text-greek-navy dark:text-white">
                      {row.item}
                    </p>
                    <p className="text-[11px] text-[#5A6B7B] dark:text-slate-400 mt-0.5">
                      {row.note}
                    </p>
                  </div>
                  <span className="text-xs font-extrabold text-greek-blue dark:text-greek-darkAccent whitespace-nowrap shrink-0">
                    {row.rate}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Rental & Monthly Setup Costs */}
          <div className="p-6 rounded-2xl border border-[#D6E4F0] dark:border-slate-800 bg-white dark:bg-greek-darkCard flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-2">
                <Home className="w-4 h-4" />
                <span>هزینه‌های واقعی اجاره و استقرار ماهانه</span>
              </div>
              <h2 className="text-lg font-extrabold text-greek-navy dark:text-white mb-4">
                نکات مالی هنگام امضای قرارداد اجاره در Taxisnet
              </h2>
              <div className="divide-y divide-slate-200 dark:divide-slate-800">
                {RENTAL_SETUP_COSTS.map((row) => (
                  <div key={row.item} className="py-3 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-greek-navy dark:text-white">
                        {row.item}
                      </p>
                      <p className="text-[11px] text-[#5A6B7B] dark:text-slate-400 mt-0.5">
                        {row.note}
                      </p>
                    </div>
                    <span className="text-xs font-extrabold text-greek-navy dark:text-blue-200 whitespace-nowrap shrink-0">
                      {row.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {onOpenCities && (
              <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#5A6B7B] dark:text-slate-400">
                  <Receipt className="w-4 h-4 text-greek-blue" />
                  <span>می‌خواهید اجاره و مخارج ۸ شهر یونان را مقایسه کنید؟</span>
                </span>
                <button
                  type="button"
                  onClick={onOpenCities}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-greek-blue hover:bg-greek-navy text-white text-xs font-bold transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>صفحه مقایسه شهرهای یونان</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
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
