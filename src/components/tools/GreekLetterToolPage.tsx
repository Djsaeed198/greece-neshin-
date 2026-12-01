import {
  CheckCircle2,
  FileSignature,
  FileText,
  MailCheck,
  ShieldAlert,
} from 'lucide-react';
import { GreekLetterGenerator } from '../ToolkitHub';
import {
  TOOL_PAGES,
  ToolOfficialFooterSection,
  ToolPageBreadcrumb,
  ToolPageCommonProps,
  useToolPageSeo,
} from './toolPageShared';

const CORRESPONDENCE_RULES = [
  {
    num: '۰۱',
    title: 'درج دقیق AFM و شماره پروتکل در عنوان ایمیل',
    desc: 'کارمندان ادارات مهاجرت (DAM) و مالیات (ΔΟΥ) پرونده‌ها را بر اساس Αριθμός Πρωτοκόλλου و کد ۹ رقمی AFM پیدا می‌کنند. همیشه هر دو شماره را در خط اول و موضوع ایمیل بیاورید.',
  },
  {
    num: '۰۲',
    title: 'ارسال پیوست‌ها فقط با فرمت PDF کم‌حجم',
    desc: 'سرورهای ایمیل دولتی یونان فایل‌های سنگین یا عکس‌های متعدد را مسدود می‌کنند. مدارک را در یک فایل PDF خوانا با حجم زیر ۲ مگابایت ترکیب کنید.',
  },
  {
    num: '۰۳',
    title: 'درخواست شماره ثبت مکاتبه (Αριθμός Πρωτοκόλλου)',
    desc: 'در مکاتبات حساس حقوقی، همیشه از اداره بخواهید شماره پروتکل ثبت ایمیل شما را اعلام کند تا سند قانونی پیگیری در اختیار داشته باشید.',
  },
  {
    num: '۰۴',
    title: 'تایید رسمی امضا از طریق gov.gr در صورت نیاز',
    desc: 'اگر اداره یا بانک درخواست اظهارنامه رسمی (Υπεύθυνη Δήλωση) کرد، نیازی به مراجعه حضوری نیست؛ با کد Taxisnet به‌صورت رایگان از پورتال gov.gr صادر کنید.',
  },
];

const EMAIL_TERMS = [
  { greek: 'Αριθμός Πρωτοκόλλου', fa: 'شماره ثبت پرونده / پروتکل اداری' },
  { greek: 'Υπεύθυνη Δήλωση', fa: 'اظهارنامه رسمی امضاشده (قابل صدور در gov.gr)' },
  { greek: 'Βεβαίωση Κατάθεσης Αίτησης', fa: 'برگه آبی تایید ثبت درخواست اقامت' },
  { greek: 'Εξουσιοδότηση', fa: 'وکالت‌نامه اداری کوتاه‌مدت برای پیگیری توسط شخص دیگر' },
  { greek: 'Με εκτίμηση', fa: 'با احترام (پایان‌بندی استاندارد نامه‌های رسمی یونانی)' },
];

export function GreekLetterToolPage({
  onSelectTool,
  onBackHome,
  onOpenPillar,
}: ToolPageCommonProps) {
  const meta = TOOL_PAGES['greek-letter'];
  useToolPageSeo(meta);

  return (
    <div className="bg-white dark:bg-greek-darkBg min-h-screen">
      {/* Bespoke Legal Correspondence Hero */}
      <section className="bg-gradient-to-b from-[#F4F8FC] to-white dark:from-[#0C1D30] dark:to-greek-darkBg border-b border-[#D6E4F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-12">
          <ToolPageBreadcrumb currentLabel={meta.shortTitle} onBackHome={onBackHome} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-2.5">
                <FileText className="w-4 h-4 shrink-0" />
                <span>تولید متن رسمی یونانی + ترجمه فارسی</span>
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

            <div className="lg:col-span-4 p-5 rounded-2xl bg-white dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>حفظ کامل حریم خصوصی</span>
              </div>
              <p className="text-xs text-[#5A6B7B] dark:text-slate-300 leading-6">
                متن نامه و ایمیل شما به‌صورت ۱۰۰٪ آفلاین داخل مرورگر تولید می‌شود؛ نام، کد AFM،
                شماره گذرنامه و نشانی شما به هیچ سروری ارسال یا ذخیره نمی‌شود.
              </p>
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2 text-xs font-bold text-greek-navy dark:text-white">
                <MailCheck className="w-4 h-4 text-greek-blue shrink-0" />
                <span>آماده کپی مستقیم در Gmail / Outlook</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Greek Letter Generator Workspace */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-12">
        <div className="bg-white dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800 rounded-2xl p-5 sm:p-8 shadow-[0_6px_28px_rgba(13,94,175,0.07)]">
          <GreekLetterGenerator />
        </div>
      </section>

      {/* Bespoke Section: 4 Golden Rules of Greek Bureaucracy + Key Letter Terms */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-4">
            <div>
              <p className="text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-1">
                آداب مکاتبات رسمی در یونان
              </p>
              <h2 className="text-lg sm:text-xl font-extrabold text-greek-navy dark:text-white">
                ۴ اصل کلیدی برای دریافت پاسخ سریع از ادارات یونان (DAM، AADE و KEP)
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CORRESPONDENCE_RULES.map((rule) => (
                <div
                  key={rule.num}
                  className="p-5 rounded-2xl bg-[#F8FBFE] dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800"
                >
                  <span className="text-xs font-black text-greek-blue dark:text-greek-darkAccent">
                    اصل {rule.num}
                  </span>
                  <h3 className="text-sm font-extrabold text-greek-navy dark:text-white mt-1.5 mb-2">
                    {rule.title}
                  </h3>
                  <p className="text-xs text-[#5A6B7B] dark:text-slate-400 leading-6">
                    {rule.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 p-6 rounded-2xl bg-greek-navy text-white flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-sky-300 mb-2">
                <FileSignature className="w-4 h-4" />
                <span>واژگان کلیدی نامه‌های رسمی یونانی</span>
              </div>
              <h2 className="text-lg font-extrabold mb-4">
                عباراتی که در پاسخ ایمیل ادارات یونان خواهید دید
              </h2>

              <div className="divide-y divide-white/10">
                {EMAIL_TERMS.map((t) => (
                  <div key={t.greek} className="py-3 first:pt-0 last:pb-0">
                    <p dir="ltr" className="text-sm font-extrabold text-sky-300 text-left font-sans">
                      {t.greek}
                    </p>
                    <p className="text-xs text-blue-100 mt-1">{t.fa}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-white/15 flex items-center gap-2 text-xs text-blue-200">
              <CheckCircle2 className="w-4 h-4 text-sky-300 shrink-0" />
              <span>برای یادگیری تلفظ صوتی اصطلاحات اداری به صفحه واژه‌نامه یونانی مراجعه کنید.</span>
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
