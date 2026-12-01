import {
  CalendarDays,
  Percent,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { GreekSalaryCalculator } from '../ToolkitHub';
import {
  TOOL_PAGES,
  ToolOfficialFooterSection,
  ToolPageBreadcrumb,
  ToolPageCommonProps,
  useToolPageSeo,
} from './toolPageShared';

const TAX_BRACKETS = [
  { range: 'تا ۱۰٬۰۰۰ € در سال', rate: '۹٪', note: 'پس از اعمال تخفیف مالیاتی ۷۷۷ تا ۱٬۳۴۰ €' },
  { range: '۱۰٬۰۰۱ تا ۲۰٬۰۰۰ €', rate: '۲۲٪', note: 'پله میانی کارکنان متخصص و فنی' },
  { range: '۲۰٬۰۰۱ تا ۳۰٬۰۰۰ €', rate: '۲۸٪', note: 'در صورت تایید ماده 5C نصف درآمد مشمول است' },
  { range: '۳۰٬۰۰۱ تا ۴۰٬۰۰۰ €', rate: '۳۶٪', note: 'معادل رده حقوقی کارت آبی اتحادیه اروپا' },
  { range: 'بالای ۴۰٬۰۰۰ € در سال', rate: '۴۴٪', note: 'سقف نرخ مالیات پلکانی یونان (Νόμος 4172/2013)' },
];

const BONUS_CALENDAR = [
  {
    greek: 'Δώρο Χριστουγέννων',
    title: 'عیدی کریسمس (حقوق سیزدهم)',
    amount: '۱ حقوق کامل ماهانه',
    deadline: 'حداکثر تا ۲۱ دسامبر هر سال',
    basis: 'محاسبه بر اساس کارکرد از ۱ مه تا ۳۱ دسامبر',
  },
  {
    greek: 'Δώρο Πάσχα',
    title: 'عیدی عید پاک (نیم‌حقوق)',
    amount: '۰.۵ حقوق ماهانه',
    deadline: 'حداکثر تا چهارشنبه مقدس (Μεγάλη Τετάρτη)',
    basis: 'محاسبه بر اساس کارکرد از ۱ ژانویه تا ۳۰ آوریل',
  },
  {
    greek: 'Επίδομα Αδείας',
    title: 'کمک‌هزینه تعطیلات تابستان',
    amount: '۰.۵ حقوق ماهانه',
    deadline: 'پیش از آغاز مرخصی سالانه کارمند',
    basis: 'الزامی برای تمام قراردادهای بخش خصوصی یونان',
  },
];

export function SalaryCalculatorToolPage({
  onSelectTool,
  onBackHome,
  onOpenPillar,
}: ToolPageCommonProps) {
  const meta = TOOL_PAGES.salary;
  useToolPageSeo(meta);

  return (
    <div className="bg-white dark:bg-greek-darkBg min-h-screen">
      {/* Bespoke Payroll & Tax Hero */}
      <section className="bg-gradient-to-b from-[#F2F7FC] to-white dark:from-[#0C1D2E] dark:to-greek-darkBg border-b border-[#D6E4F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-12">
          <ToolPageBreadcrumb currentLabel={meta.shortTitle} onBackHome={onBackHome} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-2.5">
                <Wallet className="w-4 h-4 shrink-0" />
                <span>سیستم پرداخت ۱۴ ماهه و مالیات یونان</span>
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

            <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-greek-navy text-white space-y-4">
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <span className="text-xs font-bold text-sky-300">فرمول ۱۴ حقوق بخش خصوصی</span>
                <span dir="ltr" className="font-mono text-xs text-blue-200">12 + 1 + 0.5 + 0.5</span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-white/8 border border-white/10">
                  <span className="text-blue-200 block">سهم بیمه کارمند e-EFKA</span>
                  <span dir="ltr" className="text-lg font-extrabold text-white mt-1 block tabular-nums">
                    13.37%
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-white/8 border border-white/10">
                  <span className="text-blue-200 block">معافیت مالیاتی ماده ۵C</span>
                  <span dir="ltr" className="text-lg font-extrabold text-sky-300 mt-1 block tabular-nums">
                    -50% Tax
                  </span>
                </div>
              </div>
              <p className="text-[11px] text-blue-200 leading-5">
                نکته مذاکره قرارداد: در یونان همیشه روشن کنید عدد پیشنهادی کارفرما ناخالص
                (Μικτός) است یا خالص (Καθαρός) و بر پایه ۱۴ پرداخت سالانه محاسبه شده یا ۱۲ پرداخت.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Salary Calculator Workspace */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-12">
        <div className="bg-white dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800 rounded-2xl p-5 sm:p-8 shadow-[0_6px_28px_rgba(13,94,175,0.07)]">
          <GreekSalaryCalculator />
        </div>
      </section>

      {/* Bespoke Section: Official Tax Brackets & 14-Salary Bonus Payment Calendar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Official Tax Brackets Table */}
          <div className="lg:col-span-7 p-6 rounded-2xl border border-[#D6E4F0] dark:border-slate-800 bg-[#F8FBFE] dark:bg-greek-darkCard">
            <div className="flex items-center gap-2 text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-2">
              <Percent className="w-4 h-4" />
              <span>کد مالیات بر درآمد یونان (Νόμος 4172/2013)</span>
            </div>
            <h2 className="text-lg font-extrabold text-greek-navy dark:text-white mb-4">
              پله‌های رسمی مالیات بر درآمد سالانه حقوق‌بگیران در یونان
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[#D6E4F0] dark:border-slate-700 text-[#5A6B7B] dark:text-slate-400">
                    <th className="py-2.5 pl-3 font-bold">بازه درآمد مشمول مالیات</th>
                    <th className="py-2.5 px-3 font-bold">نرخ پله</th>
                    <th className="py-2.5 pr-3 font-bold">توضیح اجرایی</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D6E4F0]/70 dark:divide-slate-800">
                  {TAX_BRACKETS.map((row) => (
                    <tr key={row.range}>
                      <td className="py-3 pl-3 font-bold text-greek-navy dark:text-white tabular-nums">
                        {row.range}
                      </td>
                      <td className="py-3 px-3 font-extrabold text-greek-blue dark:text-greek-darkAccent tabular-nums">
                        {row.rate}
                      </td>
                      <td className="py-3 pr-3 text-xs text-[#5A6B7B] dark:text-slate-400">
                        {row.note}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 3 Mandatory Bonus Deadlines */}
          <div className="lg:col-span-5 p-6 rounded-2xl border border-[#D6E4F0] dark:border-slate-800 bg-white dark:bg-greek-darkCard">
            <div className="flex items-center gap-2 text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-2">
              <CalendarDays className="w-4 h-4" />
              <span>تقویم قانونی واریز ۲ حقوق اضافه در سال</span>
            </div>
            <h2 className="text-lg font-extrabold text-greek-navy dark:text-white mb-4">
              زمان دقیق پرداخت عیدی‌ها در بخش خصوصی
            </h2>

            <div className="space-y-3">
              {BONUS_CALENDAR.map((b) => (
                <div
                  key={b.greek}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-greek-darkBg border border-slate-200 dark:border-slate-800"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xs sm:text-sm font-extrabold text-greek-navy dark:text-white">
                      {b.title}
                    </h3>
                    <span className="text-xs font-bold text-greek-blue dark:text-greek-darkAccent shrink-0">
                      {b.amount}
                    </span>
                  </div>
                  <p dir="ltr" className="text-[11px] font-mono text-slate-500 text-left mt-0.5">
                    {b.greek}
                  </p>
                  <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 mt-2">
                    موعد قانونی: {b.deadline}
                  </p>
                  <p className="text-[11px] text-[#5A6B7B] dark:text-slate-400 mt-0.5">
                    {b.basis}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 text-[11px] text-[#5A6B7B] dark:text-slate-400">
              <ShieldCheck className="w-4 h-4 text-greek-blue shrink-0" />
              <span>پرداخت نکردن عیدی کریسمس و ایستر در موعد قانونی در یونان تخلف کارگری محسوب می‌شود.</span>
            </div>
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
