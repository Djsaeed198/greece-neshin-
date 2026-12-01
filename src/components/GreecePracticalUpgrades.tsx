import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Building2,
  Check,
  Copy,
  ExternalLink,
  Languages,
  PhoneCall,
  Scale,
  Search,
  Volume2,
} from 'lucide-react';
import { getToolPath, type ToolPageSlug } from '../utils/persianRoutes';
import { FadeUp } from './MotionPrimitives';

/* -------------------------------------------------------------------------- */
/* 1. Interactive Residency Route Comparator Data                             */
/* -------------------------------------------------------------------------- */
interface RouteComparisonItem {
  id: string;
  name: string;
  shortLabel: string;
  minCapitalOrIncome: string;
  workPermission: string;
  cardValidity: string;
  minStayPerYear: string;
  familyInclusion: string;
  citizenshipPath: string;
  bestFor: string;
  articleSlug: string;
}

const COMPARISON_ROUTES: RouteComparisonItem[] = [
  {
    id: 'golden-visa',
    name: 'گلدن ویزای یونان (خرید ملک)',
    shortLabel: 'گلدن ویزا',
    minCapitalOrIncome: '۲۵۰٬۰۰۰ تا ۸۰۰٬۰۰۰ یورو ملک (بسته به منطقه)',
    workPermission: 'فقط ثبت شرکت و سهام‌داری (نه استخدام)',
    cardValidity: '۵ ساله (قابل تمدید نامحدود)',
    minStayPerYear: 'صفر روز (بدون الزام حضور)',
    familyInclusion: 'همسر، فرزندان تا ۲۱ سال و والدین هر دو طرف',
    citizenshipPath: 'نیازمند ۷ سال اقامت فیزیکی واقعی + آزمون زبان Ελληνομάθεια',
    bestFor: 'سرمایه‌گذاران و خانواده‌هایی که به دنبال انعطاف رفت‌وآمد در شنگن هستند',
    articleSlug: 'greece-golden-visa-property',
  },
  {
    id: 'fip',
    name: 'اقامت تمکن مالی (FIP)',
    shortLabel: 'تمکن مالی FIP',
    minCapitalOrIncome: 'درآمد پایدار ماهانه خارجی (طبق آستانه سال اقدام)',
    workPermission: 'ممنوعیت کار در بازار یونان (درآمد خارجی مجاز)',
    cardValidity: '۳ ساله (تمدید ۳ ساله)',
    minStayPerYear: 'توصیه‌شده بالای ۱۸۳ روز برای حفظ مسیر اقامت دائم',
    familyInclusion: 'همسر (+۲۰٪) و فرزندان زیر ۱۸ سال (+۱۵٪)',
    citizenshipPath: 'اقامت دائم پس از ۵ سال، تابعیت پس از ۷ سال حضور پیوسته',
    bestFor: 'بازنشستگان، صاحبان درآمد اجاره یا سود سهام از خارج یونان',
    articleSlug: 'types-of-greece-residency',
  },
  {
    id: 'digital-nomad',
    name: 'ویزای دیجیتال نومد یونان',
    shortLabel: 'دیجیتال نومد',
    minCapitalOrIncome: 'حداقل ۳٬۵۰۰ یورو درآمد خالص ماهانه از کارفرمای خارجی',
    workPermission: 'فقط دورکاری برای کارفرما یا مشتری خارج از یونان',
    cardValidity: '۲ ساله (قابل تمدید ۲ ساله)',
    minStayPerYear: 'الزام حضور برای اقامت و معافیت مالیاتی ۵۰٪ (ماده ۵C)',
    familyInclusion: 'همسر (+۲۰٪) و فرزندان زیر ۱۸ سال (+۱۵٪)',
    citizenshipPath: 'امکان تبدیل و طی مسیر ۷ ساله با اقامت پیوسته',
    bestFor: 'برنامه‌نویسان، طراحان و فریلنسرهای با قرارداد رسمی خارج از یونان',
    articleSlug: 'news-greece-tax-5c-digital-nomad-benefits-2025',
  },
  {
    id: 'work',
    name: 'ویزای کار و بلوکارت (Μπλε Κάρτα)',
    shortLabel: 'ویزای کار / بلوکارت',
    minCapitalOrIncome: 'پیشنهاد شغلی رسمی مطابق آستانه حقوق ناخالص سالانه بلوکارت',
    workPermission: 'اجازه کار کامل تمام‌وقت و بیمه ΕΦΚΑ',
    cardValidity: '۲ تا ۳ ساله (متصل به قرارداد کار)',
    minStayPerYear: 'اقامت اصلی در یونان (حداکثر ۶ ماه غیبت)',
    familyInclusion: 'همسر (با اجازه کار در بلوکارت) و فرزندان زیر ۱۸ سال',
    citizenshipPath: 'اقامت دائم ۵ ساله و پاسپورت یونان پس از ۷ سال',
    bestFor: 'متخصصان فناوری، مهندسی، توریسم و کادر فنی با جاب‌آفر معتبر',
    articleSlug: 'greece-work-visa-guide',
  },
  {
    id: 'study',
    name: 'اقامت تحصیلی (دانشگاه‌های یونان)',
    shortLabel: 'تحصیلی',
    minCapitalOrIncome: 'تمکن دانشجویی ماهانه + شهریه رشته/دانشگاه انتخابی',
    workPermission: 'تا ۲۰ ساعت در هفته پاره‌وقت حین تحصیل',
    cardValidity: '۱ ساله (تمدید سالانه تا پایان دوره + فرصت جستجوی کار)',
    minStayPerYear: 'حضور کامل در کلاس‌ها و امتحانات دانشگاه',
    familyInclusion: 'محدود (عمدتاً برای مقاطع ارشد/دکتری با تمکن بیشتر)',
    citizenshipPath: 'نصف سال‌های تحصیل حساب می‌شود + تبدیل به کار برای ۷ سال',
    bestFor: 'متقاضیان کارشناسی ارشد انگلیسی‌زبان و پزشکی/دندان‌پزشکی یونان',
    articleSlug: 'greece-student-visa-guide',
  },
  {
    id: 'family',
    name: 'الحاق خانواده (Οικογενειακή Επανένωση)',
    shortLabel: 'الحاق خانواده',
    minCapitalOrIncome: 'درآمد حامی حداقل برابر حداقل دستمزد قانونی (Κατώτατος Μισθός) + ۲۰٪ همسر',
    workPermission: 'اجازه کار کامل برای همسر پس از صدور کارت اقامت',
    cardValidity: 'هم‌مدت با کارت اقامت حامی اصلی',
    minStayPerYear: 'اقامت مشترک قانونی در یونان',
    familyInclusion: 'همسر قانونی و فرزندان زیر ۱۸ سال',
    citizenshipPath: '۷ سال اقامت قانونی پیوسته (یا ۳ سال برای همسر شهروند یونان با فرزند)',
    bestFor: 'همسر و فرزندان افرادی که اقامت قانونی فعال در یونان دارند',
    articleSlug: 'family-reunification-greece',
  },
];

/* -------------------------------------------------------------------------- */
/* 2. Greek Semantic Entities & Survival Phrasebook (SEO & GEO 2026 §5)       */
/* -------------------------------------------------------------------------- */
type PhraseCategory =
  | 'همه'
  | 'اداری و مالیاتی'
  | 'کسب‌وکار و شرکت'
  | 'مسکن و اجاره'
  | 'پزشکی و داروخانه'
  | 'مهاجرت و تحصیل';

interface GreekPhrase {
  id: string;
  category: Exclude<PhraseCategory, 'همه'>;
  greek: string;
  phoneticFa: string;
  meaningFa: string;
  usageTip: string;
}

const GREEK_PHRASES: GreekPhrase[] = [
  {
    id: 'afm',
    category: 'اداری و مالیاتی',
    greek: 'Α.Φ.Μ. (Αριθμός Φορολογικού Μητρώου)',
    phoneticFa: 'آ-اف-ام (آریتموس فورولوجیکو میتروئو)',
    meaningFa: 'کد مالیاتی ۹ رقمی یونان (ΑΑΔΕ)',
    usageTip: 'برای اجاره خانه، حساب بانکی، ثبت شرکت و استخدام الزامی است؛ با ΑΜΚΑ اشتباه نگیرید.',
  },
  {
    id: 'amka',
    category: 'پزشکی و داروخانه',
    greek: 'Α.Μ.Κ.Α. (Αριθμός Μητρώου Κοινωνικής Ασφάλισης)',
    phoneticFa: 'آمکا (آریتموس میتروئو کینونیکیس آسفالیسیس)',
    meaningFa: 'شماره بیمه اجتماعی و درمانی (ΕΦΚΑ / ΕΟΠΥΥ)',
    usageTip: 'در بیمارستان‌های دولتی (ΕΣΥ)، نسخه‌نویسی الکترونیکی و ثبت بیمه کارفرما لازم است.',
  },
  {
    id: 'kleidarithmos',
    category: 'اداری و مالیاتی',
    greek: 'Κλειδάριθμος (TAXISnet)',
    phoneticFa: 'کلیداریتموس',
    meaningFa: 'کد کلید فعال‌سازی سامانه مالیاتی تکسیس‌نت',
    usageTip: 'برای تأیید قرارداد اجاره، ارسال اظهارنامه (Φορολογική Δήλωση) و دسترسی به gov.gr لازم است.',
  },
  {
    id: 'kep',
    category: 'اداری و مالیاتی',
    greek: 'Κ.Ε.Π. (Κέντρο Εξυπηρέτησης Πολιτών)',
    phoneticFa: 'کِپ (کنترو اکسیپیرتیسیس پولیتون)',
    meaningFa: 'مرکز خدمات شهروندی یونان',
    usageTip: 'تأیید امضا، گواهی سکونت (Βεβαίωση Μόνιμης Κατοικίας) و کارهای اداری رایگان در سراسر یونان.',
  },
  {
    id: 'fpa-enfia',
    category: 'اداری و مالیاتی',
    greek: 'Φ.Π.Α. / ΕΝ.Φ.Ι.Α.',
    phoneticFa: 'اف-پی-آ / اِنفیا',
    meaningFa: 'مالیات بر ارزش افزوده (ΦΠΑ) و مالیات سالانه املاک (ΕΝΦΙΑ)',
    usageTip: 'ΦΠΑ روی کالا و خدمات اعمال می‌شود و ΕΝΦΙΑ مالیات سالانه مالکان ملک در یونان است.',
  },
  {
    id: 'miktos-katharos',
    category: 'اداری و مالیاتی',
    greek: 'Μικτός / Καθαρός Μισθός',
    phoneticFa: 'میکتوس / کاتاروس میستوس',
    meaningFa: 'حقوق ناخالص در برابر حقوق خالص ماهانه',
    usageTip: 'در قرارداد کار و آستانه بلوکارت، حقوق ناخالص (Μικτός) با حقوق واریزی خالص (Καθαρός) تفاوت دارد.',
  },
  {
    id: 'ike-epe',
    category: 'کسب‌وکار و شرکت',
    greek: 'Ι.Κ.Ε. / Ε.Π.Ε. / Ατομική Επιχείρηση',
    phoneticFa: 'آی-کِی-ای / اِپِه / آتومیکی اِپیخیریسی',
    meaningFa: 'شرکت خصوصی سرمایه‌ای ΙΚΕ، شرکت ΕΠΕ و کسب‌وکار انفرادی',
    usageTip: 'ΙΚΕ محبوب‌ترین قالب ثبت شرکت در یونان است؛ توجه کنید ثبت شرکت به‌تنهایی اقامت ایجاد نمی‌کند.',
  },
  {
    id: 'gemi',
    category: 'کسب‌وکار و شرکت',
    greek: 'Γ.Ε.ΜΗ. (Γενικό Εμπορικό Μητρώο)',
    phoneticFa: 'گِمی (گِنیکو اِمبوریکو میتروئو)',
    meaningFa: 'سامانه ثبت تجاری عمومی شرکت‌های یونان',
    usageTip: 'کلیه شرکت‌های ثبت‌شده در businessportal.gr شماره ثبت رسمی ΓΕΜΗ دریافت می‌کنند.',
  },
  {
    id: 'kad',
    category: 'کسب‌وکار و شرکت',
    greek: 'Κ.Α.Δ. (Κωδικός Αριθμός Δραστηριότητας)',
    phoneticFa: 'کاد (کودیکوس آریتموس دراستیریوتیتاس)',
    meaningFa: 'کد رسمی فعالیت اقتصادی در اداره مالیات',
    usageTip: 'برای ثبت کسب‌وکار انفرادی (Ελεύθερος Επαγγελματίας) یا شرکت ΙΚΕ باید کدهای ΚΑΔ دقیق ثبت شوند.',
  },
  {
    id: 'ble-vevaiosi',
    category: 'مهاجرت و تحصیل',
    greek: 'Βεβαίωση Κατάθεσης (Μπλε Βεβαίωση)',
    phoneticFa: 'وِوِئوسی کاتاتِسیس (بلِه وِوِئوسی)',
    meaningFa: 'برگه آبی رسید ثبت درخواست اقامت',
    usageTip: 'حضور قانونی شما را تا صدور کارت بیومتریک حفظ می‌کند اما مجوز سفر به سایر کشورهای شنگن نیست.',
  },
  {
    id: 'adeia-diamonis',
    category: 'مهاجرت و تحصیل',
    greek: 'Άδεια Διαμονής / Αόριστης Διάρκειας',
    phoneticFa: 'آدیا دیامونیس / آئوریستیس دیارکیاس',
    meaningFa: 'اجازه اقامت موقت / اجازه اقامت دائم یونان',
    usageTip: 'پس از ۵ سال اقامت قانونی پیوسته، امکان درخواست اقامت بلندمدت اتحادیه اروپا (Μακράς Διαρκείας) فراهم می‌شود.',
  },
  {
    id: 'doatap',
    category: 'مهاجرت و تحصیل',
    greek: 'Δ.Ο.Α.Τ.Α.Π. / Ελληνομάθεια',
    phoneticFa: 'دوآتاپ / اِلینوماتیا',
    meaningFa: 'مرجع معادل‌سازی مدارک دانشگاهی / گواهی رسمی زبان یونانی',
    usageTip: 'ΔΟΑΤΑΠ برای شناسایی مدارک خارجی و آزمون Ελληνομάθεια (A1 تا C2) برای دانشگاه و تابعیت کاربرد دارد.',
  },
  {
    id: 'politografisi',
    category: 'مهاجرت و تحصیل',
    greek: 'Πολιτογράφηση / Ιθαγένεια',
    phoneticFa: 'پولیتوگرافیسی / ایتاگِنیا',
    meaningFa: 'فرآیند طبیعی‌سازی و اخذ تابعیت یونان',
    usageTip: 'نیازمند اقامت قانونی پیوسته (معمولاً ۷ سال) و قبولی در آزمون دانش شهروندی و زبان یونانی است.',
  },
  {
    id: 'misthotirio',
    category: 'مسکن و اجاره',
    greek: 'Μισθωτήριο Συμβόλαιο',
    phoneticFa: 'میستوتیریو سیموولئو',
    meaningFa: 'قرارداد رسمی اجاره خانه (ثبت‌شده در TAXISnet)',
    usageTip: 'هرگز پیش از ثبت قرارداد در سامانه ΑΑΔΕ ودیعه (Εγγύηση) پرداخت نکنید.',
  },
  {
    id: 'koinoxrista',
    category: 'مسکن و اجاره',
    greek: 'Κοινόχρηστα / Εγγύηση',
    phoneticFa: 'کینوخریستا / اِگی‌ئیسی',
    meaningFa: 'شارژ ماهانه ساختمان / ودیعه اجاره',
    usageTip: 'پیش از اجاره، میانگین شارژ زمستانی (گرمایش مرکزی) و شرایط بازگشت ودیعه را مکتوب کنید.',
  },
  {
    id: 'symvolaiografos',
    category: 'مسکن و اجاره',
    greek: 'Συμβολαιογράφος / Κτηματολόγιο',
    phoneticFa: 'سیموولئوگرافوس / کتیماتولوجیو',
    meaningFa: 'دفتر اسناد رسمی / اداره ثبت املاک یونان',
    usageTip: 'در خرید ملک و گلدن ویزا، تنظیم سند نزد Συμβολαιογράφος و ثبت نهایی در Κτηματολόγιο الزامی است.',
  },
  {
    id: 'efimeron-farmakeio',
    category: 'پزشکی و داروخانه',
    greek: 'Εφημερεύον Φαρμακείο',
    phoneticFa: 'افیمِرِوون فارماکیو',
    meaningFa: 'داروخانه کشیک شبانه‌روزی و تعطیلات',
    usageTip: 'داروخانه‌های یونان به‌صورت نوبتی شبانه‌روزی هستند و نشانی داروخانه کشیک روی ویترین نصب می‌شود.',
  },
  {
    id: 'eopyy-esy',
    category: 'پزشکی و داروخانه',
    greek: 'Ε.Σ.Υ. / Ε.Ο.Π.Υ.Υ. / Ηλεκτρονική Συνταγή',
    phoneticFa: 'اِسی / اِئوپی / ایلِکترونیکی سینتاگی',
    meaningFa: 'سیستم ملی سلامت، بیمه سلامت دولتی و نسخه الکترونیکی',
    usageTip: 'با ΑΜΚΑ و بیمه فعال ΕΦΚΑ می‌توانید از پزشک عمومی (Γενικός Γιατρός) و نسخه یارانه‌ای استفاده کنید.',
  },
];

/* -------------------------------------------------------------------------- */
/* 3. Official Greek Portals & 10 Major Municipalities Directory (§2.1 & 2.2) */
/* -------------------------------------------------------------------------- */
type PortalGroupKey = 'migration' | 'tax' | 'work' | 'study' | 'business' | 'cities';

const OFFICIAL_PORTAL_GROUPS: Record<
  PortalGroupKey,
  { label: string; items: Array<{ name: string; domain: string; url: string; note: string }> }
> = {
  migration: {
    label: 'مهاجرت و قوانین',
    items: [
      { name: 'وزارت مهاجرت و پناهندگی یونان', domain: 'migration.gov.gr', url: 'https://migration.gov.gr', note: 'اقامت، گلدن ویزا، بلوکارت و نوبت بیومتریک' },
      { name: 'وزارت امور خارجه — بخش ویزا', domain: 'mfa.gr', url: 'https://www.mfa.gr/en/visas', note: 'مقررات ویزای ملی D و شینگن' },
      { name: 'پورتال ملی خدمات دولتی یونان', domain: 'gov.gr', url: 'https://www.gov.gr', note: 'بیش از ۱٬۵۰۰ خدمت اداری آنلاین' },
      { name: 'پایگاه رسمی قوانین یونان (ΦΕΚ)', domain: 'et.gr', url: 'https://www.et.gr', note: 'متن رسمی قوانین Νόμος و اصلاحیه‌ها' },
      { name: 'مرکز خدمات شهروندی (ΚΕΠ)', domain: 'kep.gov.gr', url: 'https://www.kep.gov.gr', note: 'دفاتر پیشخوان رایگان در سراسر یونان' },
      { name: 'پلیس یونان (بخش اتباع خارجی)', domain: 'astynomia.gr', url: 'https://www.astynomia.gr', note: 'امور انتظامی و استعلام‌های قانونی' },
    ],
  },
  tax: {
    label: 'مالیات و اقتصاد',
    items: [
      { name: 'سازمان درآمدهای عمومی (ΑΑΔΕ)', domain: 'aade.gr', url: 'https://www.aade.gr', note: 'ΑΦΜ، قرارداد اجاره و قوانین مالیاتی' },
      { name: 'سامانه آنلاین TAXISnet', domain: 'www1.aade.gr', url: 'https://www1.aade.gr', note: 'اظهارنامه مالیاتی E1 و تأیید اجاره‌نامه' },
      { name: 'وزارت دارایی یونان', domain: 'minfin.gr', url: 'https://www.minfin.gr', note: 'سیاست‌های مالیاتی و بودجه' },
      { name: 'اداره آمار یونان (ΕΛΣΤΑΤ)', domain: 'statistics.gr', url: 'https://www.statistics.gr', note: 'آمار رسمی تورم، مسکن و اشتغال' },
      { name: 'بانک مرکزی یونان', domain: 'bankofgreece.gr', url: 'https://www.bankofgreece.gr', note: 'شاخص قیمت املاک و گزارش‌های بانکی' },
      { name: 'سازمان سرمایه‌گذاری Enterprise Greece', domain: 'enterprisegreece.gov.gr', url: 'https://www.enterprisegreece.gov.gr', note: 'راهنمای سرمایه‌گذاری و گلدن ویزا' },
    ],
  },
  work: {
    label: 'کار، بیمه و درمان',
    items: [
      { name: 'سازمان خدمات اشتغال (ΔΥΠΑ)', domain: 'dypa.gov.gr', url: 'https://www.dypa.gov.gr', note: 'کاریابی، بیمه بیکاری و دوره‌های مهارتی' },
      { name: 'وزارت کار و امور اجتماعی', domain: 'ypakp.gr', url: 'https://www.ypakp.gr', note: 'حداقل دستمزد و قانون کار' },
      { name: 'سازمان بیمه اجتماعی (ΕΦΚΑ)', domain: 'efka.gov.gr', url: 'https://www.efka.gov.gr', note: 'سوابق بیمه، ΑΜΚΑ و بازنشستگی' },
      { name: 'سازمان ملی خدمات بهداشتی (ΕΟΠΥΥ)', domain: 'eopyy.gov.gr', url: 'https://www.eopyy.gov.gr', note: 'پزشکان طرف قرارداد و پوشش درمان' },
      { name: 'وزارت بهداشت (نظام سلامت ΕΣΥ)', domain: 'moh.gov.gr', url: 'https://www.moh.gov.gr', note: 'بیمارستان‌های دولتی و خدمات سلامت' },
      { name: 'مرجع صلاحیت‌های حرفه‌ای (ΕΟΠΠΕΠ)', domain: 'eoppep.gr', url: 'https://www.eoppep.gr', note: 'شناسایی مدارک فنی و حرفه‌ای' },
    ],
  },
  study: {
    label: 'تحصیل و زبان',
    items: [
      { name: 'وزارت آموزش و پرورش یونان', domain: 'minedu.gov.gr', url: 'https://www.minedu.gov.gr', note: 'دانشگاه‌های دولتی و مقررات تحصیلی' },
      { name: 'معادل‌سازی مدارک دانشگاهی (ΔΟΑΤΑΠ)', domain: 'doatap.gr', url: 'https://www.doatap.gr', note: 'ارزشیابی مدارک دانشگاهی خارجی' },
      { name: 'بنیاد بورسیه‌های دولتی (ΙΚΥ)', domain: 'iky.gr', url: 'https://www.iky.gr', note: 'بورسیه‌های رسمی کارشناسی ارشد و دکتری' },
      { name: 'مرکز زبان یونانی (Ελληνομάθεια)', domain: 'greek-language.gr', url: 'https://www.greek-language.gr', note: 'آزمون رسمی زبان یونانی A1 تا C2' },
    ],
  },
  business: {
    label: 'ثبت شرکت و حقوق',
    items: [
      { name: 'ثبت تجاری عمومی (ΓΕΜΗ)', domain: 'businessportal.gr', url: 'https://www.businessportal.gr', note: 'ثبت آنلاین ΙΚΕ، ΕΠΕ و ΑΕ' },
      { name: 'وزارت توسعه و سرمایه‌گذاری', domain: 'mindev.gov.gr', url: 'https://www.mindev.gov.gr', note: 'مقررات کسب‌وکار و حمایت‌های اقتصادی' },
      { name: 'اتاق بازرگانی و صنعت آتن', domain: 'acci.gr', url: 'https://www.acci.gr', note: 'عضویت اتاق بازرگانی و خدمات تجاری' },
      { name: 'کانون وکلای آتن (ΔΣΑ)', domain: 'dsa.gr', url: 'https://www.dsa.gr', note: 'استعلام وکلای رسمی دارای پروانه' },
      { name: 'کانون اسناد رسمی یونان', domain: 'notaries.gr', url: 'https://www.notaries.gr', note: 'دفاتر اسناد رسمی (Συμβολαιογράφος)' },
      { name: 'نهاد میانجیگری شهروندان یونان', domain: 'synigoros.gr', url: 'https://www.synigoros.gr', note: 'پیگیری شکایات اداری و حقوق مصرف‌کننده' },
    ],
  },
  cities: {
    label: 'شهرداری‌های یونان',
    items: [
      { name: 'شهرداری آتن (Αθήνα)', domain: 'cityofathens.gr', url: 'https://www.cityofathens.gr', note: 'خدمات شهری، مهدکودک و عوارض آتن' },
      { name: 'شهرداری تسالونیکی (Θεσσαλονίκη)', domain: 'thessaloniki.gr', url: 'https://www.thessaloniki.gr', note: 'دومین شهر بزرگ و قطب دانشگاهی شمال' },
      { name: 'شهرداری پاتراس (Πάτρα)', domain: 'patras.gr', url: 'https://www.patras.gr', note: 'شهر دانشجویی و بندری غرب یونان' },
      { name: 'شهرداری هراکلیون (Ηράκλειο)', domain: 'heraklion.gr', url: 'https://www.heraklion.gr', note: 'مرکز جزیره کرت و اقتصاد گردشگری' },
      { name: 'شهرداری لاریسا (Λάρισα)', domain: 'larissa.gov.gr', url: 'https://www.larissa.gov.gr', note: 'مرکز تسالی با هزینه زندگی اقتصادی' },
      { name: 'شهرداری رودس و خانیا', domain: 'rhodes.gr', url: 'https://www.rhodes.gr', note: 'خدمات محلی جزایر گردشگری یونان' },
    ],
  },
};

const EMERGENCY_NUMBERS = [
  { num: '112', title: 'اورژانس سراسری اروپا', note: 'پاسخگویی به انگلیسی و یونانی (۲۴ ساعته)' },
  { num: '100', title: 'پلیس یونان (EL.AS)', note: 'فوریت‌های انتظامی و گزارش سرقت' },
  { num: '166', title: 'آمبولانس دولتی (EKAB)', note: 'فوریت‌های پزشکی در سراسر یونان' },
  { num: '199', title: 'آتش‌نشانی یونان', note: 'آتش‌سوزی شهری و جنگلی' },
  { num: '1555', title: 'پشتیبانی کار و بیمه (ΕΦΚΑ)', note: 'سوالات بیمه، بازنشستگی و کارفرما' },
  { num: '1521', title: 'مرکز تماس مالیاتی (ΑΑΔΕ)', note: 'پشتیبانی ΑΦΜ و سامانه TAXISnet' },
];

export function GreecePracticalUpgrades({
  onOpenArticle,
  onOpenToolPage,
  mode = 'all',
}: {
  onOpenArticle: (slug: string) => void;
  onOpenToolPage?: (slug: ToolPageSlug) => void;
  mode?: 'all' | 'comparator' | 'phrasebook';
}) {
  // Comparator state (default: Golden Visa vs FIP vs Digital Nomad)
  const [selectedRouteIds, setSelectedRouteIds] = useState<string[]>([
    'golden-visa',
    'fip',
    'digital-nomad',
  ]);

  // Phrasebook state
  const [phraseCategory, setPhraseCategory] = useState<PhraseCategory>('همه');
  const [phraseQuery, setPhraseQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  // Official Portals directory state
  const [portalGroup, setPortalGroup] = useState<PortalGroupKey>('migration');

  const toggleRoute = (id: string) => {
    setSelectedRouteIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 2 ? prev.filter((item) => item !== id) : prev;
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const comparedRoutes = useMemo(
    () => COMPARISON_ROUTES.filter((r) => selectedRouteIds.includes(r.id)),
    [selectedRouteIds]
  );

  const filteredPhrases = useMemo(() => {
    const q = phraseQuery.trim().toLowerCase();
    return GREEK_PHRASES.filter((p) => {
      const catOk = phraseCategory === 'همه' || p.category === phraseCategory;
      const queryOk =
        !q ||
        p.greek.toLowerCase().includes(q) ||
        p.phoneticFa.toLowerCase().includes(q) ||
        p.meaningFa.toLowerCase().includes(q) ||
        p.usageTip.toLowerCase().includes(q);
      return catOk && queryOk;
    });
  }, [phraseCategory, phraseQuery]);

  const handleCopyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const handleSpeakGreek = (id: string, greekText: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(greekText.replace(/\(.*?\)/g, '').trim());
      utterance.lang = 'el-GR';
      utterance.rate = 0.88;
      setSpeakingId(id);
      utterance.onend = () => setSpeakingId((prev) => (prev === id ? null : prev));
      utterance.onerror = () => setSpeakingId((prev) => (prev === id ? null : prev));
      window.speechSynthesis.speak(utterance);
    } catch {
      setSpeakingId(null);
    }
  };

  const comparisonRows: Array<{ label: string; key: keyof RouteComparisonItem }> = [
    { label: 'حداقل سرمایه یا درآمد', key: 'minCapitalOrIncome' },
    { label: 'اجازه کار در یونان', key: 'workPermission' },
    { label: 'اعتبار کارت اقامت', key: 'cardValidity' },
    { label: 'حداقل حضور سالانه', key: 'minStayPerYear' },
    { label: 'همراهی خانواده', key: 'familyInclusion' },
    { label: 'مسیر اقامت دائم و پاسپورت', key: 'citizenshipPath' },
    { label: 'مناسب چه کسانی است؟', key: 'bestFor' },
  ];

  const activePortalGroup = OFFICIAL_PORTAL_GROUPS[portalGroup];

  return (
    <div className="space-y-0">
      {/* Section A: Interactive Residency Route Comparator */}
      {(mode === 'all' || mode === 'comparator') && (
      <section
        id="route-comparator"
        className="bg-greek-light/60 dark:bg-greek-darkCard/50 border-y border-[#D6E4F0] dark:border-slate-800 py-14 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeUp>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-1.5">
                  <Scale className="w-3.5 h-3.5" />
                  <span>ابزار مقایسه شفاف مسیرهای اقامت</span>
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-greek-navy dark:text-white">
                  مقایسه رودرروی مسیرهای اقامت یونان
                </h2>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <p className="text-xs sm:text-sm text-[#5A6B7B] dark:text-slate-400 max-w-md">
                  ۲ یا ۳ مسیر را انتخاب کنید تا شرایط سرمایه، اجازه کار، حضور سالانه و مسیر پاسپورت آن‌ها را کنار هم ببینید.
                </p>
                {mode === 'all' && onOpenToolPage && (
                  <a
                    href={getToolPath('route-comparator')}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenToolPage('route-comparator');
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-greek-blue hover:bg-greek-navy text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
                  >
                    <span>صفحه اختصاصی مقایسه</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>

            {/* Interactive route selector buttons */}
            <div className="flex flex-wrap items-center gap-2 mb-6">
              {COMPARISON_ROUTES.map((route) => {
                const isSelected = selectedRouteIds.includes(route.id);
                return (
                  <button
                    key={route.id}
                    type="button"
                    onClick={() => toggleRoute(route.id)}
                    aria-pressed={isSelected}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold border transition-colors whitespace-nowrap ${
                      isSelected
                        ? 'bg-greek-blue text-white border-greek-blue'
                        : 'bg-white dark:bg-greek-darkBg text-[#1A1A1A] dark:text-slate-200 border-[#D6E4F0] dark:border-slate-700 hover:border-greek-blue'
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                    <span>{route.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Side-by-side comparison table */}
            <div className="rounded-2xl overflow-hidden border border-[#D6E4F0] dark:border-slate-800 bg-white dark:bg-greek-darkBg">
              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs sm:text-sm border-collapse min-w-[680px]">
                  <thead>
                    <tr className="bg-greek-navy text-white">
                      <th className="p-4 font-bold w-48 border-l border-white/10">معیار مقایسه</th>
                      {comparedRoutes.map((route) => (
                        <th
                          key={route.id}
                          className="p-4 font-extrabold border-l border-white/10 last:border-l-0"
                        >
                          {route.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonRows.map((row, idx) => (
                      <tr
                        key={row.key}
                        className={
                          idx % 2 === 1
                            ? 'bg-greek-light/40 dark:bg-greek-darkCard/60'
                            : 'bg-white dark:bg-greek-darkBg'
                        }
                      >
                        <td className="p-4 font-bold text-greek-navy dark:text-blue-200 border-t border-l border-[#D6E4F0]/80 dark:border-slate-800 align-top">
                          {row.label}
                        </td>
                        {comparedRoutes.map((route) => (
                          <td
                            key={`${route.id}-${row.key}`}
                            className="p-4 text-[#1A1A1A] dark:text-slate-200 leading-6 border-t border-l border-[#D6E4F0]/80 dark:border-slate-800 last:border-l-0 align-top tabular-nums"
                          >
                            {route[row.key]}
                          </td>
                        ))}
                      </tr>
                    ))}
                    <tr className="bg-greek-light/65 dark:bg-greek-darkCard">
                      <td className="p-4 font-bold text-greek-navy dark:text-white border-t border-l border-[#D6E4F0] dark:border-slate-800">
                        راهنمای کامل
                      </td>
                      {comparedRoutes.map((route) => (
                        <td
                          key={`${route.id}-cta`}
                          className="p-4 border-t border-l border-[#D6E4F0] dark:border-slate-800 last:border-l-0"
                        >
                          <button
                            type="button"
                            onClick={() => onOpenArticle(route.articleSlug)}
                            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-greek-blue dark:text-greek-darkAccent hover:underline"
                          >
                            <span>مطالعه راهنمای کامل</span>
                            <ArrowLeft className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>
      )}

      {/* Section B: Interactive Greek Semantic Entities Phrasebook + Official Portals & Emergency Numbers */}
      {(mode === 'all' || mode === 'phrasebook') && (
      <section
        id="greek-phrasebook"
        className="max-w-7xl mx-auto px-4 sm:px-6 py-14 scroll-mt-20"
      >
        <FadeUp>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-1.5">
                <Languages className="w-3.5 h-3.5" />
                <span>واژه‌نامه تخصصی حقوقی، مالیاتی و اداری یونان</span>
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-greek-navy dark:text-white">
                اصطلاحات کلیدی اداری، شرکت، مسکن و پزشکی در یونان
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto">
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={phraseQuery}
                  onChange={(e) => setPhraseQuery(e.target.value)}
                  placeholder="جستجو (مثلاً AFM، IKE، DOATAP، اجاره)..."
                  aria-label="جستجو در اصطلاحات یونانی"
                  className="w-full pr-10 pl-3.5 py-2.5 rounded-xl border border-[#D6E4F0] dark:border-slate-700 bg-white dark:bg-greek-darkCard text-xs sm:text-sm text-[#1A1A1A] dark:text-white focus:outline-none focus:border-greek-blue"
                />
              </div>
              {mode === 'all' && onOpenToolPage && (
                <a
                  href={getToolPath('phrasebook')}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenToolPage('phrasebook');
                  }}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-greek-blue hover:bg-greek-navy text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>صفحه اختصاصی واژه‌نامه</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Category segmented filter */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            {(
              [
                'همه',
                'اداری و مالیاتی',
                'کسب‌وکار و شرکت',
                'مسکن و اجاره',
                'پزشکی و داروخانه',
                'مهاجرت و تحصیل',
              ] as PhraseCategory[]
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setPhraseCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition-colors whitespace-nowrap ${
                  phraseCategory === cat
                    ? 'bg-greek-blue text-white border-greek-blue'
                    : 'bg-white dark:bg-greek-darkCard text-slate-700 dark:text-slate-300 border-[#D6E4F0] dark:border-slate-700 hover:border-greek-blue'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Phrase Cards Grid */}
          {filteredPhrases.length === 0 ? (
            <div className="p-8 rounded-2xl border border-[#D6E4F0] dark:border-slate-800 text-center text-sm text-[#5A6B7B] dark:text-slate-400">
              اصطلاحی با این عبارت پیدا نشد. کلمه کلیدی دیگری امتحان کنید.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredPhrases.map((phrase) => (
                <div
                  key={phrase.id}
                  className="p-5 rounded-2xl border border-[#D6E4F0] dark:border-slate-800 bg-white dark:bg-greek-darkCard flex flex-col justify-between gap-4 hover:border-greek-blue/60 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#5A6B7B] dark:text-slate-400 mb-2">
                      <span>{phrase.category}</span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleSpeakGreek(phrase.id, phrase.greek)}
                          aria-label={`پخش تلفظ یونانی ${phrase.meaningFa}`}
                          title="پخش تلفظ یونانی"
                          className={`p-1.5 rounded-lg border transition-colors ${
                            speakingId === phrase.id
                              ? 'bg-greek-blue text-white border-greek-blue'
                              : 'border-[#D6E4F0] dark:border-slate-700 text-greek-blue dark:text-greek-darkAccent hover:bg-greek-light dark:hover:bg-greek-darkBg'
                          }`}
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCopyText(phrase.id, phrase.greek)}
                          aria-label={`کپی واژه یونانی ${phrase.meaningFa}`}
                          title="کپی متن یونانی"
                          className="p-1.5 rounded-lg border border-[#D6E4F0] dark:border-slate-700 text-[#5A6B7B] dark:text-slate-300 hover:text-greek-blue hover:border-greek-blue transition-colors"
                        >
                          {copiedId === phrase.id ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>

                    <p
                      dir="ltr"
                      className="text-base font-extrabold text-greek-navy dark:text-white text-left font-sans tracking-tight"
                    >
                      {phrase.greek}
                    </p>
                    <p className="text-xs font-semibold text-greek-blue dark:text-greek-darkAccent mt-1">
                      تلفظ: {phrase.phoneticFa}
                    </p>
                    <h3 className="text-sm font-bold text-[#1A1A1A] dark:text-slate-100 mt-2.5">
                      {phrase.meaningFa}
                    </h3>
                    <p className="text-xs text-[#5A6B7B] dark:text-slate-400 leading-6 mt-1">
                      {phrase.usageTip}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Official Greek Government Portals & Municipalities Directory (SEO & GEO 2026 §2.1-2.2) */}
          <div className="mt-12 p-6 rounded-2xl border border-[#D6E4F0] dark:border-slate-800 bg-greek-light/45 dark:bg-greek-darkCard/70">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-1">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>ساختار اداری یونان: ۱۳ منطقه اداری (Περιφέρειες) و ۳۲۵ شهرداری (Δήμοι)</span>
                </p>
                <h3 className="text-lg sm:text-xl font-extrabold text-greek-navy dark:text-white">
                  مرجع مستقیم پورتال‌های رسمی دولت و شهرداری‌های یونان
                </h3>
              </div>
              <p className="text-xs text-[#5A6B7B] dark:text-slate-400 max-w-md">
                همه لینک‌ها مستقیماً به وب‌سایت رسمی وزارتخانه‌ها، سازمان‌ها و شهرداری‌های یونان متصل هستند.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="دسته‌بندی پورتال‌های رسمی یونان"
              className="flex flex-wrap items-center gap-2 mb-5"
            >
              {(Object.keys(OFFICIAL_PORTAL_GROUPS) as PortalGroupKey[]).map((key) => {
                const grp = OFFICIAL_PORTAL_GROUPS[key];
                const isActive = portalGroup === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setPortalGroup(key)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-greek-blue text-white border-greek-blue'
                        : 'bg-white dark:bg-greek-darkBg text-slate-700 dark:text-slate-300 border-[#D6E4F0] dark:border-slate-700 hover:border-greek-blue'
                    }`}
                  >
                    {grp.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {activePortalGroup.items.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-4 rounded-xl bg-white dark:bg-greek-darkBg border border-[#D6E4F0] dark:border-slate-700 hover:border-greek-blue transition-colors flex flex-col justify-between gap-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs sm:text-sm font-bold text-greek-navy dark:text-white group-hover:text-greek-blue dark:group-hover:text-greek-darkAccent transition-colors">
                      {item.name}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-greek-blue dark:text-greek-darkAccent shrink-0 mt-0.5" />
                  </div>
                  <p className="text-[11px] text-[#5A6B7B] dark:text-slate-400 leading-5">
                    {item.note}
                  </p>
                  <span dir="ltr" className="text-[11px] font-mono text-greek-blue dark:text-greek-darkAccent text-left">
                    {item.domain}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Compact Greek Emergency & Essential Civic Numbers Reference Strip */}
          <div className="mt-8 p-6 rounded-2xl bg-greek-navy text-white">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-sky-300 shrink-0" />
                <h3 className="text-base sm:text-lg font-extrabold">
                  شماره‌های اضطراری و خطوط رسمی پشتیبانی در یونان
                </h3>
              </div>
              <span className="text-xs text-blue-200">
                برای کپی سریع هر شماره روی آن کلیک کنید
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {EMERGENCY_NUMBERS.map((item) => (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => handleCopyText(`tel-${item.num}`, item.num)}
                  className="text-right p-3.5 rounded-xl bg-white/8 hover:bg-white/14 border border-white/12 transition-colors flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-bold text-white">{item.title}</p>
                    <p className="text-[11px] text-blue-200 mt-0.5 truncate">{item.note}</p>
                  </div>
                  <span
                    dir="ltr"
                    className="text-lg font-black text-sky-300 tabular-nums shrink-0 font-mono"
                  >
                    {copiedId === `tel-${item.num}` ? '✓' : item.num}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </FadeUp>
      </section>
      )}
    </div>
  );
}
