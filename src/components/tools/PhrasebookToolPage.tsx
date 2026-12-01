import { useState } from 'react';
import {
  Check,
  Copy,
  Languages,
  MessageSquareText,
  Volume2,
} from 'lucide-react';
import { GreecePracticalUpgrades } from '../GreecePracticalUpgrades';
import {
  TOOL_PAGES,
  ToolOfficialFooterSection,
  ToolPageBreadcrumb,
  ToolPageCommonProps,
  useToolPageSeo,
} from './toolPageShared';

const ESSENTIAL_ACRONYMS = [
  { code: 'ΑΦΜ', read: 'آ.ف.م', meaning: 'شماره مالیاتی ۹ رقمی' },
  { code: 'ΑΜΚΑ', read: 'آمکا', meaning: 'شماره سلامت و نسخه پزشکی' },
  { code: 'ΑΜΑ', read: 'آما', meaning: 'شماره بیمه کاری e-EFKA' },
  { code: 'ΚΕΠ', read: 'کِپ', meaning: 'دفتر خدمات شهروندی دولت' },
  { code: 'ΔΟΥ', read: 'دُی', meaning: 'اداره امور مالیاتی منطقه' },
];

const SURVIVAL_SENTENCES = [
  {
    id: 'sent-afm',
    context: 'در اداره مالیات (ΔΟΥ) یا مرکز KEP',
    greek: 'Θα ήθελα να εκδώσω ΑΦΜ και κλειδάριθμο, παρακαλώ.',
    phonetic: 'ثا ایثِلا نا اِکذُسو آ.ف.م کِ کلیداریتمو، پاراکالو.',
    meaning: 'لطفاً می‌خواهم شماره مالیاتی (AFM) و کد کلیداریتموس دریافت کنم.',
  },
  {
    id: 'sent-appointment',
    context: 'هنگام مراجعه برای وقت اداری',
    greek: 'Έχω ραντεβού σήμερα για την άδεια διαμονής μου.',
    phonetic: 'اِخو راندِوو سیمِرا یا تین آدیا دیامونیس مو.',
    meaning: 'امروز برای پرونده کارت اقامتم وقت ملاقات دارم.',
  },
  {
    id: 'sent-bank',
    context: 'در شعبه بانک برای افتتاح حساب',
    greek: 'Θέλω να ανοίξω έναν τραπεζικό λογαριασμό.',
    phonetic: 'ثِلو نا آنیکسو اِنان تراپِزیکو لوگاریازمو.',
    meaning: 'می‌خواهم یک حساب بانکی افتتاح کنم.',
  },
  {
    id: 'sent-taxisnet',
    context: 'هنگام گفتگو با صاحبخانه',
    greek: 'Πότε θα ανεβάσετε το μισθωτήριο στο Taxisnet;',
    phonetic: 'پوته ثا آنِواسِته تو میستوتیریو ستو تاکسیس‌نت؟',
    meaning: 'قرارداد اجاره را چه زمانی در سامانه Taxisnet ثبت می‌کنید؟',
  },
  {
    id: 'sent-protocol',
    context: 'پیگیری برگه آبی در اداره مهاجرت (DAM)',
    greek: 'Μπορώ να έχω τον αριθμό πρωτοκόλλου της αίτησής μου;',
    phonetic: 'بورو نا اِخو تون آریتمو پروتُکولو تیس اِتیسیس مو؟',
    meaning: 'ممکن است شماره پروتکل ثبت درخواست من را بدهید؟',
  },
  {
    id: 'sent-english',
    context: 'درخواست مکالمه انگلیسی محترمانه',
    greek: 'Συγγνώμη, μιλάτε αγγλικά; Δεν μιλάω καλά ελληνικά ακόμα.',
    phonetic: 'سیگنومی، میلاته آنگلیکا؟ ذِن میلائو کالا اِلینیکا آکوما.',
    meaning: 'ببخشید، انگلیسی صحبت می‌کنید؟ هنوز یونانی را کامل بلد نیستم.',
  },
];

export function PhrasebookToolPage({
  onSelectTool,
  onBackHome,
  onOpenArticle,
  onOpenPillar,
}: ToolPageCommonProps) {
  const meta = TOOL_PAGES.phrasebook;
  useToolPageSeo(meta);

  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const speakSentence = (id: string, text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'el-GR';
      utterance.rate = 0.88;
      utterance.onend = () => setSpeakingId(null);
      utterance.onerror = () => setSpeakingId(null);
      setSpeakingId(id);
      window.speechSynthesis.speak(utterance);
    } catch {
      setSpeakingId(null);
    }
  };

  const copySentence = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="bg-white dark:bg-greek-darkBg min-h-screen">
      {/* Bespoke Bilingual Greek-Persian Hero with 5 Essential Acronyms */}
      <section className="bg-greek-navy text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-12">
          <ToolPageBreadcrumb
            currentLabel={meta.shortTitle}
            onBackHome={onBackHome}
            inverted
          />

          <div className="max-w-4xl mb-7">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-sky-300 mb-2.5">
              <Languages className="w-4 h-4 shrink-0" />
              <span>مرجع دوزبانه Ελληνικά ↔ فارسی با پخش صوتی استاندارد</span>
              <span aria-hidden="true">·</span>
              <span className="text-blue-200 font-medium">{meta.legalRef}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-[38px] font-black leading-[1.35] mb-4">
              {meta.h1}
            </h1>

            <p className="text-sm sm:text-base text-blue-100 leading-8 max-w-3xl">
              {meta.bluf}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {ESSENTIAL_ACRONYMS.map((item) => (
              <div
                key={item.code}
                className="p-3.5 rounded-xl bg-white/8 border border-white/15"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span dir="ltr" className="text-lg font-black text-sky-300 font-sans">
                    {item.code}
                  </span>
                  <span className="text-[11px] text-blue-200">({item.read})</span>
                </div>
                <p className="text-xs text-white font-semibold mt-1.5 leading-5">
                  {item.meaning}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Interactive Phrasebook, 34 Official Portals & Emergency Numbers */}
      <div className="py-2">
        <GreecePracticalUpgrades onOpenArticle={onOpenArticle} mode="phrasebook" />
      </div>

      {/* Bespoke Section: 6 Ready-to-Speak Survival Sentences for Greek Offices */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
        <div className="mb-6">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-1">
            <MessageSquareText className="w-4 h-4" />
            <span>مکالمه سریع در ادارات، بانک و قرارداد اجاره</span>
          </p>
          <h2 className="text-xl sm:text-2xl font-extrabold text-greek-navy dark:text-white">
            ۶ جمله کلیدی یونانی که در هفته‌های اول واقعاً به کارتان می‌آید
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SURVIVAL_SENTENCES.map((s) => (
            <div
              key={s.id}
              className="p-5 rounded-2xl bg-[#F8FBFE] dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-[11px] font-bold text-greek-blue dark:text-greek-darkAccent">
                    {s.context}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => speakSentence(s.id, s.greek)}
                      aria-label={`پخش تلفظ ${s.meaning}`}
                      title="پخش صوتی یونانی"
                      className={`p-1.5 rounded-lg border transition-colors ${
                        speakingId === s.id
                          ? 'bg-greek-blue text-white border-greek-blue'
                          : 'bg-white dark:bg-greek-darkBg border-[#D6E4F0] dark:border-slate-700 text-greek-blue dark:text-greek-darkAccent hover:border-greek-blue'
                      }`}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => copySentence(s.id, s.greek)}
                      aria-label={`کپی جمله یونانی ${s.meaning}`}
                      title="کپی جمله یونانی"
                      className="p-1.5 rounded-lg bg-white dark:bg-greek-darkBg border border-[#D6E4F0] dark:border-slate-700 text-[#5A6B7B] dark:text-slate-300 hover:text-greek-blue hover:border-greek-blue transition-colors"
                    >
                      {copiedId === s.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                <p dir="ltr" className="text-sm font-extrabold text-greek-navy dark:text-white text-left leading-6">
                  {s.greek}
                </p>
                <p className="text-xs font-semibold text-greek-blue dark:text-greek-darkAccent mt-2">
                  تلفظ: {s.phonetic}
                </p>
              </div>

              <p className="text-xs text-[#5A6B7B] dark:text-slate-300 pt-2.5 border-t border-[#D6E4F0] dark:border-slate-800 leading-6">
                {s.meaning}
              </p>
            </div>
          ))}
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
