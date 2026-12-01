import {
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  FileCheck2,
  FolderOpen,
  ListChecks,
} from 'lucide-react';
import { HundredDayChecklist } from '../ToolkitHub';
import {
  TOOL_PAGES,
  ToolOfficialFooterSection,
  ToolPageBreadcrumb,
  ToolPageCommonProps,
  useToolPageSeo,
} from './toolPageShared';

const ARRIVAL_PHASES = [
  { step: '۰۱', period: 'روز ۱ تا ۷', title: 'سیم‌کارت یونانی + کد مالیاتی AFM', detail: 'پیش‌نیاز مطلق اجاره، بانک و اقامت' },
  { step: '۰۲', period: 'روز ۸ تا ۳۰', title: 'کلیداریتموس + قرارداد Taxisnet', detail: 'ثبت رسمی نشانی محل سکونت در سیستم دولت' },
  { step: '۰۳', period: 'روز ۳۱ تا ۶۰', title: 'افتتاح حساب بانکی + برگه آبی DAM', detail: 'دریافت شماره IBAN و تحویل مدارک بیومتریک' },
  { step: '۰۴', period: 'روز ۶۱ تا ۱۰۰', title: 'شماره سلامت AMKA + پزشک خانواده', detail: 'تکمیل پوشش بیمه و استقرار کامل اداری' },
];

const DEPENDENCY_CHAIN = [
  {
    code: 'گام ۱ — سیم‌کارت یونانی (+30)',
    unlocks: 'دریافت پیامک تاییدیه gov.gr، myAADE و رمز پویا بانک',
  },
  {
    code: 'گام ۲ — شماره مالیاتی AFM و کلیداریتموس',
    unlocks: 'امکان تایید قرارداد اجاره Taxisnet و پرداخت تمبر e-Paravolo',
  },
  {
    code: 'گام ۳ — قرارداد اجاره رسمی Taxisnet',
    unlocks: 'افتتاح حساب در بانک‌های Alpha/Eurobank/Piraeus و ثبت اقامت DAM',
  },
  {
    code: 'گام ۴ — برگه آبی (Βεβαίωση) و AMA / AMKA',
    unlocks: 'دسترسی به خدمات درمانی، ثبت‌نام مدرسه و قرارداد کاری قانونی',
  },
];

const DOCUMENT_PACK = [
  'اصل گذرنامه با ویزای ملی نوع D + ۳ نسخه کپی رنگی از صفحه اول و مهر ورود',
  'پرینت برگه کد مالیاتی AFM و اطلاعات کاربری Taxisnet',
  'نسخه چاپ‌شده قرارداد اجاره تاییدشده در پورتال myAADE (Μισθωτήριο)',
  'بیمه‌نامه درمانی معتبر مطابق کد مهاجرت یونان (دارای پوشش بستری و سرپایی)',
  'رسید پرداخت تمبرهای دولتی e-Paravolo (با وضعیت پرداخت‌شده Paid)',
  '۴ قطعه عکس پرسنلی رنگی بیومتریک با فرمت گذرنامه + فایل دیجیتال روی فلش',
];

export function ChecklistToolPage({
  onSelectTool,
  onBackHome,
  onOpenPillar,
}: ToolPageCommonProps) {
  const meta = TOOL_PAGES.checklist;
  useToolPageSeo(meta);

  return (
    <div className="bg-white dark:bg-greek-darkBg min-h-screen">
      {/* Bespoke 4-Phase Arrival Timeline Hero */}
      <section className="bg-gradient-to-b from-[#F0F7FD] to-white dark:from-[#0B1E30] dark:to-greek-darkBg border-b border-[#D6E4F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-12">
          <ToolPageBreadcrumb currentLabel={meta.shortTitle} onBackHome={onBackHome} />

          <div className="max-w-4xl mb-8">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-2.5">
              <ListChecks className="w-4 h-4 shrink-0" />
              <span>نقشه اجرایی گام‌به‌گام استقرار در یونان</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#5A6B7B] dark:text-slate-400 font-medium">{meta.legalRef}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-[38px] font-black text-greek-navy dark:text-white leading-[1.35] mb-4">
              {meta.h1}
            </h1>

            <p className="text-sm sm:text-base text-[#5A6B7B] dark:text-slate-300 leading-8 max-w-3xl">
              {meta.bluf}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {ARRIVAL_PHASES.map((phase) => (
              <div
                key={phase.step}
                className="p-4 rounded-2xl bg-white dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-black text-greek-blue dark:text-greek-darkAccent">
                    فاز {phase.step}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5A6B7B] dark:text-slate-400">
                    <CalendarClock className="w-3.5 h-3.5" />
                    {phase.period}
                  </span>
                </div>
                <h2 className="text-sm font-extrabold text-greek-navy dark:text-white leading-6">
                  {phase.title}
                </h2>
                <p className="text-xs text-[#5A6B7B] dark:text-slate-400 mt-1 leading-5">
                  {phase.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Workspace: Checklist + Administrative Dependency Sidebar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 bg-white dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800 rounded-2xl p-5 sm:p-7 shadow-[0_6px_28px_rgba(13,94,175,0.06)]">
            <HundredDayChecklist />
          </div>

          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
            {/* Administrative Dependency Chain */}
            <div className="p-5 rounded-2xl bg-[#F8FBFE] dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800">
              <div className="flex items-center gap-2 text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-2">
                <FileCheck2 className="w-4 h-4" />
                <span>زنجیره وابستگی اداری یونان</span>
              </div>
              <h2 className="text-base font-extrabold text-greek-navy dark:text-white mb-4">
                چرا ترتیب انجام مراحل حیاتی است؟
              </h2>
              <div className="space-y-3">
                {DEPENDENCY_CHAIN.map((item, idx) => (
                  <div
                    key={item.code}
                    className="p-3.5 rounded-xl bg-white dark:bg-greek-darkBg border border-[#D6E4F0] dark:border-slate-800"
                  >
                    <p className="text-xs font-extrabold text-greek-navy dark:text-white">
                      {item.code}
                    </p>
                    <p className="text-[11px] text-[#5A6B7B] dark:text-slate-400 leading-5 mt-1">
                      ← {item.unlocks}
                    </p>
                    {idx < DEPENDENCY_CHAIN.length - 1 && (
                      <span className="sr-only">گام بعدی</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Always-Carry Document Pack */}
            <div className="p-5 rounded-2xl bg-greek-navy text-white">
              <div className="flex items-center gap-2 text-xs font-bold text-sky-300 mb-2">
                <FolderOpen className="w-4 h-4" />
                <span>پوشه مراجعات دولتی (ΔΟΥ / KEP / DAM)</span>
              </div>
              <h2 className="text-base font-extrabold mb-3">
                مدارکی که در ۱۰۰ روز اول همیشه همراه داشته باشید
              </h2>
              <ul className="space-y-2.5 text-xs text-blue-100 leading-6">
                {DOCUMENT_PACK.map((doc) => (
                  <li key={doc} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onSelectTool('greek-letter')}
                className="mt-5 w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-white text-greek-navy hover:bg-greek-light text-xs font-extrabold transition-colors"
              >
                <span>تولید نامه یونانی برای ادارات</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>
          </aside>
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
