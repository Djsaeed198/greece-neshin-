import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  Calculator,
  Check,
  Compass,
  Copy,
  ExternalLink,
  FileText,
  ListChecks,
  RotateCcw,
  Wallet,
} from 'lucide-react';
import {
  GREEK_LETTER_TEMPLATES,
  LetterFormValues,
} from '../data/greeceToolsData';
import { HUNDRED_DAY_CHECKLIST } from '../data/homeData';
import { getToolPath, type ToolPageSlug } from '../utils/persianRoutes';
import { FadeUp } from './MotionPrimitives';

export type ToolkitTab = 'eligibility' | 'cost' | 'checklist' | 'salary' | 'letter';

function formatEur(n: number) {
  return `${Math.round(n).toLocaleString('fa-IR')} €`;
}

/* -------------------------------------------------------------------------- */
/* 1. Greek 14-Salary Net Calculator (2025/2026)                              */
/* -------------------------------------------------------------------------- */
export function GreekSalaryCalculator() {
  const [inputMode, setInputMode] = useState<'monthly' | 'annual'>('monthly');
  const [grossMonthly, setGrossMonthly] = useState<number>(1800);
  const [salaryMonths, setSalaryMonths] = useState<14 | 12>(14);
  const [children, setChildren] = useState<number>(0);
  const [article5c, setArticle5c] = useState<boolean>(false);

  const calc = useMemo(() => {
    const annualGross =
      inputMode === 'monthly' ? grossMonthly * salaryMonths : grossMonthly;
    const monthlyGrossActual = annualGross / salaryMonths;

    // EFKA employee social security (~13.37%, capped at €7,572.62/mo)
    const efkaCapAnnual = 7572.62 * salaryMonths;
    const efkaEmployee = Math.min(annualGross, efkaCapAnnual) * 0.1337;

    // Taxable income (Article 5C grants 50% exemption for qualifying tax-residency relocators)
    const rawTaxable = Math.max(0, annualGross - efkaEmployee);
    const taxableIncome = article5c ? rawTaxable * 0.5 : rawTaxable;

    // Progressive Greek Income Tax brackets
    let rawTax = 0;
    if (taxableIncome > 0) {
      const b1 = Math.min(taxableIncome, 10000);
      const b2 = Math.min(Math.max(taxableIncome - 10000, 0), 10000);
      const b3 = Math.min(Math.max(taxableIncome - 20000, 0), 10000);
      const b4 = Math.min(Math.max(taxableIncome - 30000, 0), 10000);
      const b5 = Math.max(taxableIncome - 40000, 0);
      rawTax = b1 * 0.09 + b2 * 0.22 + b3 * 0.28 + b4 * 0.36 + b5 * 0.44;
    }

    // Standard Greek employee tax credit by dependent children
    const baseCredits = [777, 810, 900, 1120, 1340];
    const baseCredit =
      children < baseCredits.length
        ? baseCredits[children]
        : 1340 + (children - 4) * 220;
    const phaseOut =
      taxableIncome > 12000 ? Math.floor((taxableIncome - 12000) / 1000) * 20 : 0;
    const appliedCredit = Math.max(0, baseCredit - phaseOut);

    const annualIncomeTax = Math.max(0, rawTax - appliedCredit);
    const annualNet = Math.max(0, annualGross - efkaEmployee - annualIncomeTax);
    const monthlyNet = annualNet / salaryMonths;
    const monthlyAvg12 = annualNet / 12;
    const effectiveRate =
      annualGross > 0 ? ((efkaEmployee + annualIncomeTax) / annualGross) * 100 : 0;

    return {
      annualGross,
      monthlyGrossActual,
      efkaEmployee,
      annualIncomeTax,
      annualNet,
      monthlyNet,
      monthlyAvg12,
      christmasBonus: salaryMonths === 14 ? monthlyNet : 0,
      easterBonus: salaryMonths === 14 ? monthlyNet * 0.5 : 0,
      summerAllowance: salaryMonths === 14 ? monthlyNet * 0.5 : 0,
      effectiveRate,
    };
  }, [grossMonthly, inputMode, salaryMonths, children, article5c]);

  const athensBaseline = 1150;
  const thessBaseline = 900;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-bold text-greek-navy dark:text-white">
            تنظیمات قرارداد کاری یونان (۲۰۲۵–۲۰۲۶)
          </h3>
          <div className="inline-flex p-1 rounded-lg bg-slate-100 dark:bg-greek-darkBg">
            <button
              type="button"
              onClick={() => {
                if (inputMode === 'annual') {
                  setGrossMonthly(Math.round(grossMonthly / salaryMonths));
                  setInputMode('monthly');
                }
              }}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                inputMode === 'monthly'
                  ? 'bg-white dark:bg-greek-darkCard text-greek-blue dark:text-greek-darkAccent shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              ناخالص ماهانه
            </button>
            <button
              type="button"
              onClick={() => {
                if (inputMode === 'monthly') {
                  setGrossMonthly(Math.round(grossMonthly * salaryMonths));
                  setInputMode('annual');
                }
              }}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                inputMode === 'annual'
                  ? 'bg-white dark:bg-greek-darkCard text-greek-blue dark:text-greek-darkAccent shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              ناخالص سالانه
            </button>
          </div>
        </div>

        {/* Gross input + slider */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-greek-darkBg border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <label
              htmlFor="gross-input"
              className="text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              {inputMode === 'monthly'
                ? 'حقوق ناخالص ماهانه (Brutto)'
                : 'حقوق ناخالص سالانه (Brutto)'}
            </label>
            <span className="font-mono text-sm font-bold text-greek-blue dark:text-greek-darkAccent tabular-nums" dir="ltr">
              {formatEur(grossMonthly)}
            </span>
          </div>
          <input
            id="gross-input"
            type="range"
            min={inputMode === 'monthly' ? 880 : 12320}
            max={inputMode === 'monthly' ? 7500 : 105000}
            step={inputMode === 'monthly' ? 50 : 500}
            value={grossMonthly}
            onChange={(e) => setGrossMonthly(Number(e.target.value))}
            className="w-full accent-greek-blue"
          />
          <div className="flex items-center justify-between text-[11px] text-slate-500 mt-1.5 tabular-nums">
            <span>حداقل قانونی یونان: {inputMode === 'monthly' ? '۸۸۰ €' : '۱۲,۳۲۰ €'}</span>
            <span>کارت آبی: ~۳۲,۰۰۰ € / سال</span>
          </div>
        </div>

        {/* Payment structure & dependents */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-greek-darkBg border border-slate-200 dark:border-slate-800">
            <span className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-2.5">
              ساختار پرداخت سالانه
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setSalaryMonths(14)}
                className={`py-2 px-2.5 rounded-lg text-xs font-semibold border transition-colors ${
                  salaryMonths === 14
                    ? 'bg-greek-blue text-white border-greek-blue'
                    : 'bg-white dark:bg-greek-darkCard border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                ۱۴ حقوق (بخش خصوصی)
              </button>
              <button
                type="button"
                onClick={() => setSalaryMonths(12)}
                className={`py-2 px-2.5 rounded-lg text-xs font-semibold border transition-colors ${
                  salaryMonths === 12
                    ? 'bg-greek-blue text-white border-greek-blue'
                    : 'bg-white dark:bg-greek-darkCard border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                ۱۲ حقوق (پروژه‌ای)
              </button>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-greek-darkBg border border-slate-200 dark:border-slate-800">
            <label
              htmlFor="children-select"
              className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-2.5"
            >
              تعداد فرزندان تحت تکفل (تخفیف مالیاتی)
            </label>
            <select
              id="children-select"
              value={children}
              onChange={(e) => setChildren(Number(e.target.value))}
              className="w-full py-2 px-3 rounded-lg text-xs font-medium bg-white dark:bg-greek-darkCard border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
            >
              <option value={0}>بدون فرزند (تخفیف ۷۷۷ €)</option>
              <option value={1}>۱ فرزند (تخفیف ۸۱۰ €)</option>
              <option value={2}>۲ فرزند (تخفیف ۹۰۰ €)</option>
              <option value={3}>۳ فرزند (تخفیف ۱,۱۲۰ €)</option>
              <option value={4}>۴ فرزند و بیشتر (تخفیف ۱,۳۴۰+ €)</option>
            </select>
          </div>
        </div>

        {/* Article 5C 50% tax incentive toggle */}
        <label className="flex items-start gap-3 p-4 rounded-xl bg-greek-light/60 dark:bg-greek-darkBg border border-greek-blue/20 cursor-pointer">
          <input
            type="checkbox"
            checked={article5c}
            onChange={(e) => setArticle5c(e.target.checked)}
            className="mt-1 w-4 h-4 accent-greek-blue rounded"
          />
          <div>
            <span className="block text-sm font-semibold text-greek-navy dark:text-white">
              اعمال معافیت ۵۰٪ مالیات بر درآمد (ماده 5C قانون مالیات یونان)
            </span>
            <span className="block text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-5">
              ویژه متخصصان و دیجیتال نومدهایی که اقامت مالیاتی خود را به یونان منتقل می‌کنند (تا ۷ سال).
            </span>
          </div>
        </label>
      </div>

      {/* Results panel */}
      <div className="lg:col-span-6 space-y-4">
        <div className="p-6 rounded-2xl bg-greek-navy text-white">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-white/15">
            <div>
              <p className="text-xs text-blue-200">حقوق خالص دریافتی در هر ماه ({salaryMonths} پرداخت)</p>
              <p className="text-3xl sm:text-4xl font-extrabold mt-1 tabular-nums" dir="ltr">
                {formatEur(calc.monthlyNet)}
              </p>
            </div>
            <div className="text-left">
              <p className="text-xs text-blue-200">خالص سالانه کل</p>
              <p className="text-xl font-bold text-blue-100 mt-1 tabular-nums" dir="ltr">
                {formatEur(calc.annualNet)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-4 text-xs">
            <div>
              <span className="text-blue-200 block">بیمه EFKA (۱۳.۳۷٪)</span>
              <span className="font-bold text-sm mt-0.5 block tabular-nums" dir="ltr">
                {formatEur(calc.efkaEmployee)}
              </span>
            </div>
            <div>
              <span className="text-blue-200 block">مالیات بر درآمد سالانه</span>
              <span className="font-bold text-sm mt-0.5 block tabular-nums" dir="ltr">
                {formatEur(calc.annualIncomeTax)}
              </span>
            </div>
            <div>
              <span className="text-blue-200 block">نرخ موثر کسورات</span>
              <span className="font-bold text-sm mt-0.5 block tabular-nums">
                {calc.effectiveRate.toFixed(1)}٪
              </span>
            </div>
          </div>
        </div>

        {/* 14-salary bonus details */}
        {salaryMonths === 14 && (
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-greek-darkBg border border-slate-200 dark:border-slate-800">
              <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                عیدی کریسمس (۱ حقوق)
              </span>
              <span className="text-sm font-bold text-slate-900 dark:text-white mt-1 block tabular-nums" dir="ltr">
                {formatEur(calc.christmasBonus)}
              </span>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-greek-darkBg border border-slate-200 dark:border-slate-800">
              <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                عیدی عید پاک (۰.۵ حقوق)
              </span>
              <span className="text-sm font-bold text-slate-900 dark:text-white mt-1 block tabular-nums" dir="ltr">
                {formatEur(calc.easterBonus)}
              </span>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-greek-darkBg border border-slate-200 dark:border-slate-800">
              <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                تعطیلات تابستان (۰.۵ حقوق)
              </span>
              <span className="text-sm font-bold text-slate-900 dark:text-white mt-1 block tabular-nums" dir="ltr">
                {formatEur(calc.summerAllowance)}
              </span>
            </div>
          </div>
        )}

        {/* Living cost comparison */}
        <div className="p-4 rounded-xl bg-greek-light/60 dark:bg-greek-darkBg border border-greek-blue/15 text-xs space-y-2">
          <div className="flex items-center justify-between font-semibold text-greek-navy dark:text-white">
            <span>میانگین درآمد خالص ماهانه (توزیع‌شده در ۱۲ ماه):</span>
            <span className="tabular-nums" dir="ltr">
              {formatEur(calc.monthlyAvg12)}
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-slate-600 dark:text-slate-300">
            <span>
              تراز نسبت به هزینه زندگی آتن (~۱,۱۵۰ €):{' '}
              <strong
                className={
                  calc.monthlyAvg12 >= athensBaseline
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-amber-700 dark:text-amber-400'
                }
              >
                {calc.monthlyAvg12 >= athensBaseline
                  ? `مازاد ${formatEur(calc.monthlyAvg12 - athensBaseline)}`
                  : `کسری ${formatEur(athensBaseline - calc.monthlyAvg12)}`}
              </strong>
            </span>
            <span>
              تسالونیکی (~۹۰۰ €):{' '}
              <strong
                className={
                  calc.monthlyAvg12 >= thessBaseline
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-amber-700 dark:text-amber-400'
                }
              >
                {calc.monthlyAvg12 >= thessBaseline
                  ? `مازاد ${formatEur(calc.monthlyAvg12 - thessBaseline)}`
                  : `کسری ${formatEur(thessBaseline - calc.monthlyAvg12)}`}
              </strong>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Migration Cost & Golden Visa / FIP Calculator (with localStorage)       */
/* -------------------------------------------------------------------------- */
type ServiceType = 'study' | 'work' | 'fip' | 'nomad' | 'golden';
type CityKey = 'athens' | 'thessaloniki' | 'patras' | 'crete';
type GoldenTier = '250k' | '400k' | '800k';

export function MigrationCostCalculator({ onRequestConsult }: { onRequestConsult: (summary: string) => void }) {
  const [service, setService] = useState<ServiceType>('study');
  const [city, setCity] = useState<CityKey>('athens');
  const [familySize, setFamilySize] = useState<number>(1);
  const [goldenTier, setGoldenTier] = useState<GoldenTier>('250k');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('younan_calc_v2');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.service) setService(parsed.service);
        if (parsed.city) setCity(parsed.city);
        if (parsed.familySize) setFamilySize(parsed.familySize);
        if (parsed.goldenTier) setGoldenTier(parsed.goldenTier);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        'younan_calc_v2',
        JSON.stringify({ service, city, familySize, goldenTier })
      );
    } catch {
      // ignore storage errors
    }
  }, [service, city, familySize, goldenTier]);

  const breakdown = useMemo(() => {
    const cityMult: Record<CityKey, number> = {
      athens: 1.15,
      thessaloniki: 1.0,
      patras: 0.9,
      crete: 1.05,
    };

    const extraMembers = Math.max(0, familySize - 1);

    if (service === 'golden') {
      const propertyMin =
        goldenTier === '250k' ? 250000 : goldenTier === '400k' ? 400000 : 800000;
      const transferTax = Math.round(propertyMin * 0.0309);
      const notaryAndRegistry = Math.round(propertyMin * 0.018);
      const legalAndAdmin = 4500 + extraMembers * 450;
      const govFees = 2000 + extraMembers * 150;
      const total = propertyMin + transferTax + notaryAndRegistry + legalAndAdmin + govFees;
      return {
        headlineLabel: 'کل نقدینگی برآوردی خرید ملک و گلدن ویزا',
        headlineAmount: total,
        note: 'شامل مالیات انتقال ۳.۰۹٪، دفترخانه و ثبت اسناد کاداستر، وکیل مستقل و تمبر دولتی e-Paravolo.',
        items: [
          { label: 'حداقل ارزش ملک واجد شرایط (قانون ۵۱۰۰)', value: propertyMin },
          { label: 'مالیات انتقال سند (۳.۰۹٪)', value: transferTax },
          { label: 'دفترخانه، ثبت سند و مهندس (~۱.۸٪)', value: notaryAndRegistry },
          { label: 'حق‌الوکاله و تمبر دولتی خانواده', value: legalAndAdmin + govFees },
        ],
      };
    }

    if (service === 'fip' || service === 'nomad') {
      // €3,500 main + 20% spouse + 15% per additional child
      const hasSpouse = familySize >= 2 ? 1 : 0;
      const kids = Math.max(0, familySize - 2);
      const monthlyRequired = 3500 + hasSpouse * 700 + kids * 525;
      const annualProof = monthlyRequired * 12;
      const setupFees = Math.round((2400 + extraMembers * 650) * cityMult[city]);
      return {
        headlineLabel:
          service === 'fip'
            ? 'حداقل درآمد ماهانه غیرفعال الزامی (تمکن مالی FIP)'
            : 'حداقل درآمد خالص دورکاری ماهانه (دیجیتال نومد)',
        headlineAmount: monthlyRequired,
        note: `معادل سالانه ${formatEur(annualProof)} — به علاوه هزینه‌های اولیه ورود، اجاره، بیمه و صدور کارت اقامت.`,
        items: [
          { label: 'نصاب درآمد ماهانه متقاضی اصلی', value: 3500 },
          { label: 'افزایش سهم همسر (+۲۰٪) و فرزندان (+۱۵٪)', value: monthlyRequired - 3500 },
          { label: 'حداقل تمکن سالانه معادل (۱۲ ماه)', value: annualProof },
          { label: 'برآورد هزینه استقرار، بیمه و اداری ماه‌های اول', value: setupFees },
        ],
      };
    }

    if (service === 'study') {
      const annualLiving = Math.round((7800 + extraMembers * 3400) * cityMult[city]);
      const avgTuition = 3200;
      const docsAndVisa = 1250 + extraMembers * 350;
      const total = annualLiving + avgTuition + docsAndVisa;
      return {
        headlineLabel: 'برآورد کل سال اول تحصیل و زندگی در یونان',
        headlineAmount: total,
        note: 'شامل میانگین شهریه رشته‌های انگلیسی‌زبان، مسکن، خوراک، بیمه و ترجمه رسمی مدارک.',
        items: [
          { label: 'مخارج زندگی سالانه در شهر منتخب', value: annualLiving },
          { label: 'میانگین شهریه سالانه (رشته‌های انگلیسی)', value: avgTuition },
          { label: 'ترجمه رسمی، لگالایز، ویزا و ثبت اقامت', value: docsAndVisa },
        ],
      };
    }

    // Work visa
    const relocation = Math.round((4400 + extraMembers * 2200) * cityMult[city]);
    const depositRent = Math.round(1600 * cityMult[city]);
    const adminDocs = 950 + extraMembers * 300;
    const total = relocation + depositRent + adminDocs;
    return {
      headlineLabel: 'برآورد بودجه شروع مهاجرت کاری (۳ ماه اول)',
      headlineAmount: total,
      note: 'شامل ودیعه مسکن (۲ ماه)، هزینه‌های استقرار تا دریافت اولین حقوق، ترجمه و بیمه.',
      items: [
        { label: 'هزینه‌های استقرار و زندگی ۳ ماه اول', value: relocation },
        { label: 'ودیعه و اجاره اولیه مسکن (Taxisnet)', value: depositRent },
        { label: 'ترجمه مدارک، ویزا و صدور کارت اقامت', value: adminDocs },
      ],
    };
  }, [service, city, familySize, goldenTier]);

  const serviceLabels: Record<ServiceType, string> = {
    study: 'تحصیل در یونان',
    work: 'کار و اشتغال',
    fip: 'اقامت تمکن مالی (FIP)',
    nomad: 'ویزای دیجیتال نومد',
    golden: 'گلدن ویزا (خرید ملک)',
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <label className="block text-sm">
          <span className="font-semibold text-slate-700 dark:text-slate-200 block mb-2">
            نوع مسیر مهاجرتی
          </span>
          <select
            value={service}
            onChange={(e) => setService(e.target.value as ServiceType)}
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-greek-darkBg text-slate-900 dark:text-white px-3.5 py-2.5 text-sm"
          >
            <option value="study">تحصیل در دانشگاه‌های یونان</option>
            <option value="work">ویزای کاری و کارت آبی</option>
            <option value="fip">اقامت تمکن مالی / خودحمایتی (FIP)</option>
            <option value="nomad">ویزای دیجیتال نومد (دورکاری)</option>
            <option value="golden">سرمایه‌گذاری ملکی (Golden Visa)</option>
          </select>
        </label>

        {service === 'golden' ? (
          <label className="block text-sm">
            <span className="font-semibold text-slate-700 dark:text-slate-200 block mb-2">
              طرح و منطقه گلدن ویزا (قانون ۵۱۰۰)
            </span>
            <select
              value={goldenTier}
              onChange={(e) => setGoldenTier(e.target.value as GoldenTier)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-greek-darkBg text-slate-900 dark:text-white px-3.5 py-2.5 text-sm"
            >
              <option value="250k">۲۵۰ هزار € — تغییر کاربری تجاری به مسکونی / تاریخی</option>
              <option value="400k">۴۰۰ هزار € — سایر مناطق یونان (حداقل ۱۲۰ متر)</option>
              <option value="800k">۸۰۰ هزار € — آتن، تسالونیکی، میکونوس و سانتورینی</option>
            </select>
          </label>
        ) : (
          <label className="block text-sm">
            <span className="font-semibold text-slate-700 dark:text-slate-200 block mb-2">
              شهر مقصد زندگی
            </span>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value as CityKey)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-greek-darkBg text-slate-900 dark:text-white px-3.5 py-2.5 text-sm"
            >
              <option value="athens">آتن (استان آتیکا)</option>
              <option value="thessaloniki">تسالونیکی</option>
              <option value="patras">پاتراس</option>
              <option value="crete">کرت (هراکلیون)</option>
            </select>
          </label>
        )}

        <div className="text-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="font-semibold text-slate-700 dark:text-slate-200">
              تعداد اعضای خانواده
            </span>
            <span className="font-bold text-greek-blue dark:text-greek-darkAccent tabular-nums">
              {familySize.toLocaleString('fa-IR')} نفر
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={6}
            value={familySize}
            onChange={(e) => setFamilySize(Number(e.target.value))}
            className="w-full accent-greek-blue mt-2"
          />
          <div className="flex justify-between text-[11px] text-slate-500 mt-1">
            <span>۱ نفر (مجرد)</span>
            <span>۶ نفر (خانواده)</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-5 p-6 rounded-2xl bg-greek-light dark:bg-greek-darkBg border border-greek-blue/20 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-greek-navy dark:text-blue-200">
              {breakdown.headlineLabel}
            </p>
            <p
              className="text-3xl sm:text-4xl font-extrabold text-greek-blue dark:text-greek-darkAccent mt-2 tabular-nums"
              dir="ltr"
            >
              {formatEur(breakdown.headlineAmount)}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-3 leading-6">
              {breakdown.note}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onRequestConsult(
                `مسیر: ${serviceLabels[service]} | خانواده: ${familySize} نفر | برآورد: ${formatEur(breakdown.headlineAmount)}`
              )
            }
            className="mt-6 w-full py-3 px-4 rounded-xl bg-greek-blue hover:bg-greek-navy text-white text-sm font-bold transition-colors"
          >
            دریافت برآورد و مشاوره دقیق پرونده
          </button>
        </div>

        <div className="lg:col-span-7 p-5 rounded-2xl bg-slate-50 dark:bg-greek-darkBg border border-slate-200 dark:border-slate-800">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
            جزئیات سرفصل‌های مالی (ذخیره‌شده در مرورگر شما)
          </h4>
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {breakdown.items.map((item) => (
              <div key={item.label} className="py-3 flex items-center justify-between gap-4 text-sm">
                <span className="text-slate-600 dark:text-slate-300">{item.label}</span>
                <span
                  className="font-mono font-bold text-slate-900 dark:text-white tabular-nums shrink-0"
                  dir="ltr"
                >
                  {formatEur(item.value)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. 5-Step Smart Visa Eligibility Assessment                                */
/* -------------------------------------------------------------------------- */
interface StepQuestion {
  id: 'goal' | 'budget' | 'education' | 'language' | 'timeline';
  title: string;
  options: { label: string; value: string }[];
}

const QUESTIONS: StepQuestion[] = [
  {
    id: 'goal',
    title: '۱. هدف اصلی شما از مهاجرت به یونان چیست؟',
    options: [
      { label: 'ادامه تحصیل در دانشگاه‌های دولتی یا بین‌المللی', value: 'study' },
      { label: 'کار تخصصی، کارت آبی یا راه‌اندازی استارتاپ', value: 'work' },
      { label: 'سرمایه‌گذاری و خرید ملک (Golden Visa)', value: 'invest' },
      { label: 'اقامت تمکن مالی (FIP) یا دورکاری (دیجیتال نومد)', value: 'fip' },
    ],
  },
  {
    id: 'budget',
    title: '۲. بودجه یا پشتوانه مالی قابل دسترس شما در چه محدوده‌ای است؟',
    options: [
      { label: 'زیر ۱۵ هزار یورو', value: 'low' },
      { label: '۱۵ تا ۶۰ هزار یورو (یا درآمد دورکاری ۳,۵۰۰+ € ماهانه)', value: 'mid' },
      { label: '۶۰ تا ۲۵۰ هزار یورو', value: 'high' },
      { label: '۲۵۰ هزار یورو به بالا (آماده خرید ملک)', value: 'golden' },
    ],
  },
  {
    id: 'education',
    title: '۳. آخرین مدرک تحصیلی شما چیست؟',
    options: [
      { label: 'دیپلم متوسطه', value: 'diploma' },
      { label: 'کارشناسی', value: 'bachelor' },
      { label: 'کارشناسی ارشد یا دکتری', value: 'master' },
    ],
  },
  {
    id: 'language',
    title: '۴. وضعیت زبان انگلیسی یا یونانی شما چگونه است؟',
    options: [
      { label: 'آیلتس ۶ به بالا یا تسلط حرفه‌ای انگلیسی', value: 'fluent' },
      { label: 'سطح متوسط (در حال تقویت زبان)', value: 'intermediate' },
      { label: 'مبتدی (تمایل به دوره زبان در یونان)', value: 'basic' },
    ],
  },
  {
    id: 'timeline',
    title: '۵. چه زمانی قصد شروع فرآیند پرونده را دارید؟',
    options: [
      { label: 'کمتر از ۳ ماه آینده', value: 'urgent' },
      { label: '۳ تا ۶ ماه آینده', value: 'medium' },
      { label: '۶ تا ۱۲ ماه آینده', value: 'long' },
    ],
  },
];

function evaluateEligibility(answers: Record<string, string>) {
  if (answers.budget === 'golden' || answers.goal === 'invest') {
    return {
      status: 'واجد شرایط مستقیم',
      title: 'اقامت سرمایه‌گذاری ملکی یونان (Golden Visa)',
      desc: 'با بودجه و هدف شما، طرح ۲۵۰ هزار یورویی تغییر کاربری تجاری به مسکونی یا طرح ۴۰۰/۸۰۰ هزار یورویی سریع‌ترین مسیر اقامت ۵ ساله برای تمام اعضای خانواده بدون شرط حضور فیزیکی است.',
      secondary: 'مسیر جایگزین: اقامت تمکن مالی (FIP) با اثبات درآمد پایدار ماهانه.',
      articleSlug: 'greece-golden-visa-property',
    };
  }
  if (answers.goal === 'study') {
    return {
      status: 'واجد شرایط مستقیم',
      title: 'ویزای دانشجویی یونان (Type D) در دانشگاه‌های دولتی',
      desc:
        answers.language === 'basic'
          ? 'می‌توانید ابتدا برای دوره یک‌ساله زبان یونانی در دانشگاه‌های دولتی آتن یا تسالونیکی پذیرش بگیرید و سپس بدون شهریه سنگین وارد رشته اصلی شوید.'
          : 'شرایط شما برای اپلای مستقیم در رشته‌های انگلیسی‌زبان دانشگاه‌های NKUA، NTUA، AUEB و ارسطو تسالونیکی همراه با اجازه کار ۲۰ ساعته هفتگی مناسب است.',
      secondary: 'مسیر پس از تحصیل: تبدیل اقامت دانشجویی به اقامت کاری یا کارت آبی.',
      articleSlug: 'study-in-greece-2025',
    };
  }
  if (answers.goal === 'fip' && (answers.budget === 'high' || answers.budget === 'mid')) {
    return {
      status: 'واجد شرایط مستقیم',
      title: 'اقامت تمکن مالی (FIP) یا ویزای دیجیتال نومد یونان',
      desc: 'در صورت اثبات حداقل ۳,۵۰۰ یورو درآمد ماهانه پایدار (از دورکاری برای کارفرمای خارج از یونان یا درآمد غیرفعال اجاره/سهام)، بدون نیاز به خرید ملک می‌توانید اقامت ۲ تا ۳ ساله قابل تمدید دریافت کنید.',
      secondary: 'مزیت مالیاتی: امکان بهره‌مندی از معافیت ۵۰٪ مالیات ماده 5C در صورت انتقال اقامت مالیاتی.',
      articleSlug: 'types-of-greece-residency',
    };
  }
  return {
    status: 'نیازمند جاب‌آفر یا طرح تجاری',
    title: 'کارت آبی اتحادیه اروپا یا ویزای کاری یونان (Metaklisi)',
    desc: 'با توجه به تحصیلات و هدف شغلی شما، تمرکز روی دریافت پیشنهاد کاری در حوزه‌های پرتقاضا (IT، مهندسی، کشتیرانی یا گردشگری) یا مسیر ویزای استارتاپ Elevate Greece بهترین بازدهی را دارد.',
    secondary: 'پیشنهاد مکمل: ادامه تحصیل ارشد انگلیسی در آتن به عنوان پل سریع‌تر ورود به بازار کار.',
    articleSlug: 'greece-work-visa-guide',
  };
}

export function EligibilityWizard({
  onOpenArticle,
  onRequestConsult,
}: {
  onOpenArticle: (slug: string) => void;
  onRequestConsult: (summary: string) => void;
}) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const isFinished = step >= QUESTIONS.length;
  const progress = Math.round((Math.min(step, QUESTIONS.length) / QUESTIONS.length) * 100);

  const selectOption = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    setStep((prev) => prev + 1);
  };

  const result = isFinished ? evaluateEligibility(answers) : null;

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300 mb-2">
          <span>
            {isFinished
              ? 'ارزیابی تکمیل شد'
              : `سوال ${(step + 1).toLocaleString('fa-IR')} از ${QUESTIONS.length.toLocaleString('fa-IR')}`}
          </span>
          <span className="tabular-nums text-greek-blue dark:text-greek-darkAccent">
            {progress.toLocaleString('fa-IR')}٪
          </span>
        </div>
        <div className="h-2 rounded-full bg-slate-200 dark:bg-greek-darkBg overflow-hidden">
          <motion.div
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
            className="h-full bg-gradient-to-l from-greek-blue to-greek-cyan rounded-full"
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!isFinished ? (
          <motion.div
            key={QUESTIONS[step].id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.22 }}
          >
            <h3 className="text-lg sm:text-xl font-bold text-greek-navy dark:text-white mb-5">
              {QUESTIONS[step].title}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {QUESTIONS[step].options.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => selectOption(QUESTIONS[step].id, opt.value)}
                  className="text-right p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-greek-darkBg hover:border-greek-blue hover:bg-greek-light/70 dark:hover:bg-greek-blue/20 text-sm font-medium text-slate-800 dark:text-slate-100 transition-colors"
                >
                  {opt.label}
                </button>
              ))}
            </div>
            {step > 0 && (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="mt-5 text-xs font-medium text-slate-500 hover:text-greek-blue dark:hover:text-greek-darkAccent transition-colors"
              >
                ← بازگشت به سوال قبل
              </button>
            )}
          </motion.div>
        ) : (
          result && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="p-6 rounded-2xl bg-greek-light/70 dark:bg-greek-darkBg border border-greek-blue/25"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-2">
                <Check className="w-4 h-4" />
                <span>{result.status}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-greek-navy dark:text-white mb-3">
                {result.title}
              </h3>
              <p className="text-sm leading-7 text-slate-700 dark:text-slate-300 mb-3">
                {result.desc}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">{result.secondary}</p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenArticle(result.articleSlug)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-greek-blue hover:bg-greek-navy text-white text-sm font-semibold transition-colors"
                >
                  <span>مطالعه راهنمای کامل این مسیر</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onRequestConsult(`نتیجه ارزیابی هوشمند: ${result.title}`)}
                  className="px-5 py-2.5 rounded-xl border border-greek-blue text-greek-blue dark:text-greek-darkAccent dark:border-greek-darkAccent text-sm font-semibold hover:bg-greek-blue hover:text-white transition-colors"
                >
                  ارسال برای بررسی تخصصی
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStep(0);
                    setAnswers({});
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>شروع مجدد</span>
                </button>
              </div>
            </motion.div>
          )
        )}
      </AnimatePresence>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Formal Greek Letter Generator (نامه‌نگار رسمی یونانی — مشابه اتریش‌نشین) */
/* -------------------------------------------------------------------------- */
export function GreekLetterGenerator() {
  const [templateId, setTemplateId] = useState(GREEK_LETTER_TEMPLATES[0].id);
  const [values, setValues] = useState<LetterFormValues>({
    fullName: 'Ali Rezaei',
    afm: '164829301',
    permitOrPassport: 'N48291045',
    address: 'Kifisias 42, Ampelokipoi 115 26, Athens',
    email: 'ali.rezaei@example.com',
    phone: '+30 694 123 4567',
    recipient: '',
    extraDetail: '',
  });
  const [copiedType, setCopiedType] = useState<'body' | 'subject' | null>(null);

  const activeTemplate =
    GREEK_LETTER_TEMPLATES.find((t) => t.id === templateId) ?? GREEK_LETTER_TEMPLATES[0];

  const greekOutput = activeTemplate.generateGreek(values);
  const persianOutput = activeTemplate.generatePersian(values);

  const copyText = async (text: string, type: 'body' | 'subject') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 2000);
    } catch {
      // clipboard blocked fallback
    }
  };

  return (
    <div className="space-y-6">
      {/* Template selector */}
      <div className="flex flex-wrap gap-2">
        {GREEK_LETTER_TEMPLATES.map((tpl) => {
          const active = tpl.id === templateId;
          return (
            <button
              key={tpl.id}
              type="button"
              onClick={() => setTemplateId(tpl.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                active
                  ? 'bg-greek-blue text-white border-greek-blue'
                  : 'bg-slate-50 dark:bg-greek-darkBg text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-greek-blue'
              }`}
            >
              {tpl.title}
            </button>
          );
        })}
      </div>

      {/* Form fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        <label className="block text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-300 block mb-1.5">
            نام و نام خانوادگی (لاتین)
          </span>
          <input
            type="text"
            dir="ltr"
            value={values.fullName}
            onChange={(e) => setValues({ ...values, fullName: e.target.value })}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-greek-darkBg px-3 py-2 text-sm text-slate-900 dark:text-white"
          />
        </label>
        <label className="block text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-300 block mb-1.5">
            شماره مالیاتی (AFM)
          </span>
          <input
            type="text"
            dir="ltr"
            value={values.afm}
            onChange={(e) => setValues({ ...values, afm: e.target.value })}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-greek-darkBg px-3 py-2 text-sm font-mono text-slate-900 dark:text-white"
          />
        </label>
        <label className="block text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-300 block mb-1.5">
            شماره گذرنامه یا کارت اقامت
          </span>
          <input
            type="text"
            dir="ltr"
            value={values.permitOrPassport}
            onChange={(e) => setValues({ ...values, permitOrPassport: e.target.value })}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-greek-darkBg px-3 py-2 text-sm font-mono text-slate-900 dark:text-white"
          />
        </label>
        <label className="block text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-300 block mb-1.5">
            نام مخاطب / اداره / صاحبخانه
          </span>
          <input
            type="text"
            value={values.recipient}
            placeholder={activeTemplate.recipientPlaceholder}
            onChange={(e) => setValues({ ...values, recipient: e.target.value })}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-greek-darkBg px-3 py-2 text-sm text-slate-900 dark:text-white"
          />
        </label>
        <label className="block text-xs sm:col-span-2">
          <span className="font-semibold text-slate-600 dark:text-slate-300 block mb-1.5">
            {activeTemplate.extraLabel}
          </span>
          <input
            type="text"
            value={values.extraDetail}
            placeholder={activeTemplate.extraPlaceholder}
            onChange={(e) => setValues({ ...values, extraDetail: e.target.value })}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-greek-darkBg px-3 py-2 text-sm text-slate-900 dark:text-white"
          />
        </label>
      </div>

      {/* Parallel Greek & Persian Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-xl border border-greek-blue/25 bg-slate-50 dark:bg-greek-darkBg p-4 flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-200 dark:border-slate-800">
            <span className="text-xs font-bold text-greek-blue dark:text-greek-darkAccent">
              متن رسمی آماده ارسال (یونانی)
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => copyText(activeTemplate.subjectGreek, 'subject')}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-white dark:bg-greek-darkCard border border-slate-200 dark:border-slate-700 hover:border-greek-blue transition-colors"
              >
                {copiedType === 'subject' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedType === 'subject' ? 'موضوع کپی شد' : 'کپی Subject'}</span>
              </button>
              <button
                type="button"
                onClick={() => copyText(greekOutput, 'body')}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-md text-[11px] font-semibold bg-greek-blue text-white hover:bg-greek-navy transition-colors"
              >
                {copiedType === 'body' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedType === 'body' ? 'متن یونانی کپی شد' : 'کپی کامل نامه'}</span>
              </button>
            </div>
          </div>
          <pre
            dir="ltr"
            className="whitespace-pre-wrap font-sans text-xs sm:text-[13px] leading-6 text-slate-800 dark:text-slate-200 flex-1 select-all"
          >
            {greekOutput}
          </pre>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-greek-darkCard p-4">
          <div className="pb-3 mb-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
              ترجمه فارسی هم‌زمان (جهت اطمینان از مفاد نامه)
            </span>
            <span className="text-[11px] text-slate-500">{activeTemplate.category}</span>
          </div>
          <pre className="whitespace-pre-wrap font-sans text-xs sm:text-[13px] leading-7 text-slate-600 dark:text-slate-300">
            {persianOutput}
          </pre>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Interactive 100-Day Arrival Checklist (localStorage persisted)          */
/* -------------------------------------------------------------------------- */
export function HundredDayChecklist() {
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('younan_100day_checklist');
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('younan_100day_checklist', JSON.stringify(checkedIds));
    } catch {
      // ignore storage errors
    }
  }, [checkedIds]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const completed = checkedIds.length;
  const total = HUNDRED_DAY_CHECKLIST.length;
  const pct = Math.round((completed / total) * 100);

  const phases = [
    'هفته اول (روز ۱ تا ۷)',
    'ماه اول (روز ۸ تا ۳۰)',
    'روز ۳۱ تا ۱۰۰',
  ] as const;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-greek-light/70 dark:bg-greek-darkBg border border-greek-blue/15">
        <div className="flex-1">
          <div className="flex items-center justify-between text-xs font-bold text-greek-navy dark:text-white mb-2">
            <span>
              پیشرفت چک‌لیست ۱۰۰ روز اول ورود به یونان ({completed.toLocaleString('fa-IR')} از{' '}
              {total.toLocaleString('fa-IR')})
            </span>
            <span className="tabular-nums text-greek-blue dark:text-greek-darkAccent">
              {pct.toLocaleString('fa-IR')}٪
            </span>
          </div>
          <div className="h-2.5 rounded-full bg-white dark:bg-greek-darkCard overflow-hidden">
            <div
              style={{ width: `${pct}%` }}
              className="h-full bg-greek-blue dark:bg-greek-darkAccent transition-all duration-300 rounded-full"
            />
          </div>
          <p className="text-[11px] text-[#5A6B7B] dark:text-slate-400 mt-2">
            وضعیت تیک‌های شما فقط در حافظه مرورگر خودتان ذخیره می‌شود (بدون نیاز به ثبت‌نام).
          </p>
        </div>

        {completed > 0 && (
          <button
            type="button"
            onClick={() => setCheckedIds([])}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-greek-blue self-start sm:self-center shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>بازنشانی</span>
          </button>
        )}
      </div>

      <div className="space-y-5">
        {phases.map((phase) => {
          const items = HUNDRED_DAY_CHECKLIST.filter((t) => t.phase === phase);
          return (
            <div key={phase} className="space-y-2.5">
              <h4 className="text-sm font-extrabold text-greek-navy dark:text-white">{phase}</h4>
              <div className="space-y-2">
                {items.map((task) => {
                  const done = checkedIds.includes(task.id);
                  return (
                    <div
                      key={task.id}
                      className={`p-4 rounded-xl border transition-colors flex items-start gap-3 ${
                        done
                          ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/60'
                          : 'bg-slate-50/70 dark:bg-greek-darkBg border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={done}
                        onClick={() => toggleItem(task.id)}
                        className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                          done
                            ? 'bg-emerald-600 border-emerald-600 text-white'
                            : 'bg-white dark:bg-greek-darkCard border-slate-300 dark:border-slate-600'
                        }`}
                      >
                        {done && <Check className="w-3.5 h-3.5" />}
                      </button>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => toggleItem(task.id)}
                            className={`text-right text-sm font-bold ${
                              done
                                ? 'line-through text-slate-500 dark:text-slate-400'
                                : 'text-greek-navy dark:text-white'
                            }`}
                          >
                            {task.title}
                          </button>
                          {task.officialUrl && (
                            <a
                              href={task.officialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              dir="ltr"
                              className="inline-flex items-center gap-1 text-[11px] font-mono text-greek-blue dark:text-greek-darkAccent hover:underline"
                            >
                              <span>منبع رسمی</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                        <p className="text-xs leading-6 text-[#5A6B7B] dark:text-slate-400 mt-1">
                          {task.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Main Exported Toolkit Hub                                                  */
/* -------------------------------------------------------------------------- */
export function ToolkitHub({
  activeTab,
  onTabChange,
  onOpenArticle,
  onRequestConsult,
  onOpenToolPage,
}: {
  activeTab: ToolkitTab;
  onTabChange: (tab: ToolkitTab) => void;
  onOpenArticle: (slug: string) => void;
  onRequestConsult: (summary: string) => void;
  onOpenToolPage?: (slug: ToolPageSlug) => void;
}) {
  const tabs: Array<{
    id: ToolkitTab;
    toolSlug: ToolPageSlug;
    label: string;
    icon: typeof Calculator;
  }> = [
    { id: 'eligibility', toolSlug: 'eligibility', label: 'ارزیابی هوشمند مسیر اقامت', icon: Compass },
    { id: 'cost', toolSlug: 'cost-calculator', label: 'محاسبه‌گر هزینه زندگی و گلدن ویزا', icon: Wallet },
    { id: 'checklist', toolSlug: 'checklist', label: 'چک‌لیست ۱۰۰ روز اول ورود', icon: ListChecks },
    { id: 'salary', toolSlug: 'salary', label: 'محاسبه حقوق ۱۴ ماهه یونان', icon: Calculator },
    { id: 'letter', toolSlug: 'greek-letter', label: 'نامه‌نگار اداری یونانی', icon: FileText },
  ];

  const activeTabMeta = tabs.find((t) => t.id === activeTab) ?? tabs[0];

  return (
    <section id="toolkit" className="max-w-7xl mx-auto px-4 sm:px-6 py-14 scroll-mt-20">
      <FadeUp>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
          <div>
            <p className="text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-1.5">
              ابزارهای محاسباتی و اجرایی یونان‌نشین
            </p>
            <h2 className="text-2xl sm:text-[32px] font-bold text-greek-navy dark:text-white tracking-[-0.02em]">
              شبیه‌ساز هزینه، چک‌لیست ۱۰۰ روز، حقوق ۱۴ ماهه و نامه‌نگار یونانی
            </h2>
          </div>
          <p className="text-sm text-[#5A6B7B] dark:text-slate-400 max-w-md">
            همه ابزارها رایگان و بدون ثبت‌نام هستند و هر کدام صفحه اختصاصی کامل و راهنمای حقوقی مجزا دارند.
          </p>
        </div>

        {/* Segmented Tab Switcher */}
        <div className="bg-white dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800 rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(13,94,175,0.07)]">
          <div className="flex flex-wrap items-center justify-between gap-2 p-2 bg-greek-light/70 dark:bg-greek-darkBg/80 border-b border-[#D6E4F0] dark:border-slate-800">
            <div
              role="tablist"
              aria-label="ابزارهای کاربردی یونان‌نشین"
              className="flex items-center gap-1.5 overflow-x-auto"
            >
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => onTabChange(tab.id)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white dark:bg-greek-darkCard text-greek-blue dark:text-greek-darkAccent shadow-sm'
                        : 'text-[#5A6B7B] dark:text-slate-400 hover:text-greek-navy dark:hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {onOpenToolPage && (
              <a
                href={getToolPath(activeTabMeta.toolSlug)}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenToolPage(activeTabMeta.toolSlug);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-greek-blue hover:bg-greek-navy text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
              >
                <span>صفحه اختصاصی کامل</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          <div className="p-5 sm:p-7">
            {activeTab === 'eligibility' && (
              <EligibilityWizard
                onOpenArticle={onOpenArticle}
                onRequestConsult={onRequestConsult}
              />
            )}
            {activeTab === 'cost' && (
              <MigrationCostCalculator onRequestConsult={onRequestConsult} />
            )}
            {activeTab === 'checklist' && <HundredDayChecklist />}
            {activeTab === 'salary' && <GreekSalaryCalculator />}
            {activeTab === 'letter' && <GreekLetterGenerator />}
          </div>
        </div>
      </FadeUp>
    </section>
  );
}
