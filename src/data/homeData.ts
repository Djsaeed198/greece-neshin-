import { IMAGES } from './articlesData';

export interface WhyFeature {
  id: string;
  title: string;
  description: string;
  icon: 'shield' | 'calculator' | 'smartphone' | 'scale' | 'eye' | 'map';
}

export const WHY_FEATURES: WhyFeature[] = [
  {
    id: 'sourced',
    title: 'اطلاعات منبعدار',
    description:
      'همهٔ ادعاهای اداری به gov.gr، migration.gov.gr، aade.gr و efka.gov.gr وصل است و تاریخ بازبینی دارد.',
    icon: 'shield',
  },
  {
    id: 'tools',
    title: 'ابزارهای محاسباتی',
    description:
      'شبیه‌ساز هزینهٔ زندگی، چک‌لیست ۱۰۰ روز، محاسبه‌گر حقوق ۱۴ ماهه و ارزیابی مسیر اقامت — همه در همین سایت.',
    icon: 'calculator',
  },
  {
    id: 'mobile',
    title: 'ساختار موبایل‌محور',
    description:
      'طراحی واکنش‌گرا با فونت فارسی خوانا و دکمه‌های لمس‌پذیر، حتی روی اینترنت ضعیف و در مراجعه به ادارات.',
    icon: 'smartphone',
  },
  {
    id: 'independent',
    title: 'مستقل و بی‌طرف',
    description:
      'بدون وابستگی به دفتر مهاجرتی و بدون موضع سیاسی؛ فقط اطلاعات شفاف، چک‌لیست اجرایی و لینک رسمی.',
    icon: 'scale',
  },
  {
    id: 'transparent',
    title: 'شفافیت کامل',
    description:
      'اعداد تقریبی به‌صورت شفاف علامت‌گذاری شده‌اند و هیچ هزینهٔ پنهانی یا تبلیغ واسطه‌ای در سایت وجود ندارد.',
    icon: 'eye',
  },
  {
    id: 'cities',
    title: 'پوشش شهرها',
    description:
      'آتن، سالونیک، پاتراس، هراکلیون، یوانینا و رودس — با هزینهٔ واقعی، اجاره و حال‌وهوای هر شهر.',
    icon: 'map',
  },
];

export interface QuickGuideItem {
  id: string;
  title: string;
  description: string;
  officialLink: string;
  officialLabel: string;
  articleSlug: string;
  icon: 'passport' | 'receipt' | 'heart' | 'home' | 'briefcase' | 'graduation';
}

export const QUICK_GUIDES: QuickGuideItem[] = [
  {
    id: 'residency-renewal',
    title: 'اقامت و تمدید',
    description: 'انواع مجوز اقامت، زمان تمدید، برگه آبی، مدارک و هزینه‌های واقعی.',
    officialLink: 'https://migration.gov.gr',
    officialLabel: 'migration.gov.gr',
    articleSlug: 'types-of-greece-residency',
    icon: 'passport',
  },
  {
    id: 'tax-afm',
    title: 'مالیات و AFM',
    description: 'کد مالیاتی، ادارهٔ ΔΟΥ، کلیداریتموس و روش‌های گرفتن AFM بدون حضور.',
    officialLink: 'https://www.aade.gr',
    officialLabel: 'aade.gr',
    articleSlug: 'property-tax-laws-foreigners-greece',
    icon: 'receipt',
  },
  {
    id: 'insurance-amka',
    title: 'بیمه و AMKA',
    description: 'شمارهٔ بیمهٔ اجتماعی، ثبت در e-EFKA و تفاوت بیمهٔ دولتی و خصوصی.',
    officialLink: 'https://www.efka.gov.gr',
    officialLabel: 'efka.gov.gr',
    articleSlug: 'greece-healthcare-system',
    icon: 'heart',
  },
  {
    id: 'housing-rent',
    title: 'مسکن و اجاره',
    description: 'قرارداد اجاره در Taxisnet، ودیعه، قبوض برق DEH و محله‌های مناسب.',
    officialLink: 'https://www.gov.gr',
    officialLabel: 'gov.gr',
    articleSlug: 'cost-of-living-greece-2025',
    icon: 'home',
  },
  {
    id: 'work-business',
    title: 'کار و کارآفرینی',
    description: 'مجوز کار، نظام حقوق ۱۴ ماهه، قرارداد ERGANI و ثبت شرکت IKE.',
    officialLink: 'https://www.gov.gr',
    officialLabel: 'gov.gr',
    articleSlug: 'work-in-greece-for-iranians',
    icon: 'briefcase',
  },
  {
    id: 'school-kids',
    title: 'مدرسه و کودکان',
    description: 'ثبت‌نام مدارس دولتی و بین‌المللی، مدارک و کلاس زبان برای کودکان.',
    officialLink: 'https://www.minedu.gov.gr',
    officialLabel: 'minedu.gov.gr',
    articleSlug: 'international-schools-greece',
    icon: 'graduation',
  },
];

export interface KnowledgeCardItem {
  id: 'articles' | 'visas' | 'deadlines' | 'mistakes';
  badge: string;
  title: string;
  description: string;
  ctaLabel: string;
  image: string;
}

export const KNOWLEDGE_CARDS: KnowledgeCardItem[] = [
  {
    id: 'articles',
    badge: '۳۰ مقاله تخصصی',
    title: 'مقالات یونان',
    description:
      'گلدن ویزا، AFM، تمدید اقامت، تحصیل و هزینهٔ زندگی — با جدول، پرسش‌های متداول و منابع رسمی.',
    ctaLabel: 'خواندن مقالات',
    image: IMAGES.heroAthens,
  },
  {
    id: 'visas',
    badge: 'گزارش‌های واقعی',
    title: 'ویزاها و اقامت‌های اخذشده',
    description:
      'نمونه‌های ناشناس: چه مسیرهایی گرفته شده، چقدر طول کشیده و بیشترین علت رد پرونده چه بوده است.',
    ctaLabel: 'دیدن آمار و پرونده‌ها',
    image: IMAGES.goldenVisa,
  },
  {
    id: 'deadlines',
    badge: 'شمسی + میلادی',
    title: 'تقویم مهلت‌ها',
    description:
      'مالیات سالانه E1، بیمه، ثبت‌نام مدرسه و تمدید اقامت — با تاریخ شمسی و میلادی و خروجی تقویم گوشی (.ics).',
    ctaLabel: 'مشاهده تقویم مهلت‌ها',
    image: IMAGES.nomadWork,
  },
  {
    id: 'mistakes',
    badge: '۱۵ مورد پرتکرار',
    title: 'اشتباه‌های رایج',
    description:
      'پانزده خطای پرتکرار تازه‌واردان و راه‌حل عملی هر کدام — از قرارداد اجاره و AFM تا تمدید اقامت.',
    ctaLabel: 'خواندن ۱۵ اشتباه رایج',
    image: IMAGES.thessaloniki,
  },
];

export interface HomeFaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: HomeFaqItem[] = [
  {
    question: 'اولین کاری که پس از ورود به یونان باید انجام دهم چیست؟',
    answer:
      'ابتدا آدرس محل سکونت را در قرارداد رسمی ثبت کنید و بعد برای کد مالیاتی AFM و کلیداریتموس اقدام کنید. سپس سیم‌کارت یونانی، ثبت پرونده کارت اقامت (دریافت برگه آبی)، حساب بانکی و بیمهٔ درمانی را انجام دهید. اگر قصد کار دارید، شمارهٔ AMKA هم در اولویت است. جزئیات گام‌به‌گام در چک‌لیست ۱۰۰ روز آمده است.',
  },
  {
    question: 'اقامت طلایی یونان (Golden Visa) چقدر سرمایه می‌خواهد؟',
    answer:
      'طبق قانون ۵۱۰۰ از ۴۰۰,۰۰۰ € در بیشتر مناطق یونان تا ۸۰۰,۰۰۰ € در آتن، سالونیک و جزایر پرتقاضا (با شرط متراژ حداقل ۱۲۰ متر)، و همچنین گزینهٔ ویژهٔ ۲۵۰,۰۰۰ € برای تغییر کاربری املاک تجاری به مسکونی یا بازسازی بناهای ثبت‌شده. هزینه‌های جانبی مثل مالیات انتقال ۳.۰۹٪، دفترخانه و وکیل نیز اضافه می‌شود.',
  },
  {
    question: 'بدون زبان یونانی می‌توانم در یونان زندگی کنم؟',
    answer:
      'در آتن، سالونیک و شهرهای دانشگاهی بسیاری از خدمات روزمره و رشته‌های بین‌المللی به انگلیسی انجام می‌شود و جامعهٔ ایرانیان فعال است. اما برای کار اداری در ΔΟΥ یا DAM، یافتن شغل محلی و ارتباط روزمره، یادگیری یونانی پایه (سطح A2/B1) شرایط را بسیار ساده‌تر می‌کند.',
  },
  {
    question: 'هزینهٔ زندگی در یونان چقدر است؟',
    answer:
      'در آتن یک دانشجو با اتاق اشتراکی معمولاً حدود ۶۵۰ تا ۹۰۰ یورو در ماه و یک فرد شاغل مجرد حدود ۱,۱۰۰ تا ۱,۳۵۰ یورو هزینه دارد. سالونیک، پاتراس و کرت حدود ۱۵ تا ۲۵ درصد ارزان‌ترند. با شبیه‌ساز هزینهٔ همین سایت برآورد دقیق خودتان را بگیرید.',
  },
  {
    question: 'آیا استفاده از ابزارها و راهنماهای یونان‌نشین رایگان است؟',
    answer:
      'بله. یونان‌نشین یک راهنمای مستقل و کاملاً رایگان است. وضعیت چک‌لیست ۱۰۰ روز و تنظیمات ماشین‌حساب فقط در حافظهٔ مرورگر خودتان ذخیره می‌شود و هیچ اطلاعات شخصی یا هزینه‌ای برای استفاده از سایت دریافت نمی‌کنیم.',
  },
];

export interface ChecklistTask {
  id: string;
  phase: 'هفته اول (روز ۱ تا ۷)' | 'ماه اول (روز ۸ تا ۳۰)' | 'روز ۳۱ تا ۱۰۰';
  title: string;
  detail: string;
  officialUrl?: string;
}

export const HUNDRED_DAY_CHECKLIST: ChecklistTask[] = [
  {
    id: 'sim-card',
    phase: 'هفته اول (روز ۱ تا ۷)',
    title: 'خرید سیم‌کارت یونانی (Cosmote / Vodafone / Nova)',
    detail: 'برای دریافت پیامک‌های تایید کلیداریتموس، gov.gr و نوبت‌های اداری داشتن شماره موبایل +30 الزامی است.',
  },
  {
    id: 'afm-kleidarithmos',
    phase: 'هفته اول (روز ۱ تا ۷)',
    title: 'دریافت شماره مالیاتی (AFM) و کد کلیداریتموس (myAADE)',
    detail: 'کلید ورود به تمام امور اداری یونان: قرارداد اجاره، افتتاح حساب بانکی و ثبت‌نام بیمه.',
    officialUrl: 'https://www.aade.gr',
  },
  {
    id: 'taxisnet-lease',
    phase: 'هفته اول (روز ۱ تا ۷)',
    title: 'امضا و تایید الکترونیکی قرارداد اجاره در Taxisnet',
    detail: 'صاحبخانه قرارداد را ثبت می‌کند و شما باید در پنل myAADE آن را «تایید» (Αποδοχή) کنید تا مدرک آدرس معتبر شود.',
  },
  {
    id: 'blue-paper',
    phase: 'ماه اول (روز ۸ تا ۳۰)',
    title: 'ثبت درخواست کارت اقامت در migration.gov.gr و دریافت برگه آبی',
    detail: 'پیش از پایان اعتبار ویزای نوع D، پرونده اقامت را آنلاین ثبت کنید و رسید برگه آبی را چاپ نگه دارید.',
    officialUrl: 'https://migration.gov.gr',
  },
  {
    id: 'health-insurance',
    phase: 'ماه اول (روز ۸ تا ۳۰)',
    title: 'اخذ بیمه‌نامه درمانی معتبر مطابق قانون ۵۰۳۸',
    detail: 'برای تایید پرونده اقامت و تمدید سالانه، بیمه‌نامه باید پوشش بستری و سرپایی مورد تایید وزارت مهاجرت را داشته باشد.',
  },
  {
    id: 'amka-efka',
    phase: 'ماه اول (روز ۸ تا ۳۰)',
    title: 'دریافت شماره بیمه اجتماعی (AMKA) از e-EFKA یا KEP',
    detail: 'با داشتن AMKA به نسخه الکترونیکی، خدمات درمان دولتی و ثبت قرارداد کاری دسترسی دارید.',
    officialUrl: 'https://www.efka.gov.gr',
  },
  {
    id: 'bank-account',
    phase: 'ماه اول (روز ۸ تا ۳۰)',
    title: 'افتتاح حساب بانکی یونانی (Alpha / Eurobank / Piraeus / NBG)',
    detail: 'با AFM، تاییدیه آدرس Taxisnet، برگه آبی و گواهی درآمد یا اشتغال به تحصیل نوبت شعبه بگیرید.',
  },
  {
    id: 'transport-card',
    phase: 'روز ۳۱ تا ۱۰۰',
    title: 'صدور کارت شخصی حمل‌ونقل (Ath.ena Card در آتن)',
    detail: 'کارت ماهانه ۲۷ € (و ۱۵ € برای دانشجویان) هزینه رفت‌وآمد شهری را بیش از ۵۰٪ کاهش می‌دهد.',
  },
  {
    id: 'biometrics-dam',
    phase: 'روز ۳۱ تا ۱۰۰',
    title: 'مراجعه به شعبه DAM برای انگشت‌نگاری و پیگیری صدور کارت',
    detail: 'ایمیل نوبت بیومتریک را با گذرنامه، برگه آبی و ۴ عکس بیومتریک همراه ببرید.',
  },
  {
    id: 'greek-language',
    phase: 'روز ۳۱ تا ۱۰۰',
    title: 'ثبت‌نام در دوره زبان یونانی دانشگاه یا مراکز رایگان شهرداری',
    detail: 'رسیدن به سطح A2/B1 ارتباط اداری، کاریابی و مسیر تابعیت بلندمدت را هموار می‌کند.',
  },
];

export interface VisaCaseRecord {
  id: number;
  route: string;
  city: string;
  durationWeeks: string;
  outcome: 'تایید شده' | 'نیازمند تکمیل مدارک' | 'رد شده';
  note: string;
  year: string;
}

export const ANONYMIZED_VISA_CASES: VisaCaseRecord[] = [
  {
    id: 1,
    route: 'ویزای دانشجویی Type D (ارشد انگلیسی)',
    city: 'تسالونیکی — AUTH',
    durationWeeks: '۴ هفته (سفارت تهران)',
    outcome: 'تایید شده',
    note: 'ارائه تمکن ۸,۲۰۰ € و تاییدیه کامل ترجمه‌ها بدون کسری.',
    year: '۱۴۰۴',
  },
  {
    id: 2,
    route: 'گلدن ویزا ۲۵۰ هزار € (تغییر کاربری)',
    city: 'آتن — پیرائوس',
    durationWeeks: '۱۶ هفته تا کارت',
    outcome: 'تایید شده',
    note: 'دریافت برگه آبی در ۳ روز کاری و کارت اقامت برای زوج و ۱ فرزند.',
    year: '۱۴۰۴',
  },
  {
    id: 3,
    route: 'اقامت تمکن مالی (FIP)',
    city: 'آتن — گلیفادا',
    durationWeeks: '۶ هفته (سفارت)',
    outcome: 'نیازمند تکمیل مدارک',
    note: 'درخواست اثبات منشأ درآمد غیرفعال اجاره‌نامه رسمی و گردش ۶ ماهه اضافه شد و سپس تایید گردید.',
    year: '۱۴۰۳',
  },
  {
    id: 4,
    route: 'ویزای دیجیتال نومد',
    city: 'کرت — هراکلیون',
    durationWeeks: '۵ هفته',
    outcome: 'تایید شده',
    note: 'قرارداد دورکاری با شرکت اروپایی + درآمد ماهانه ۴,۱۰۰ € خالص.',
    year: '۱۴۰۴',
  },
  {
    id: 5,
    route: 'ویزای توریستی شنگن (Type C)',
    city: 'آتن',
    durationWeeks: '۳ هفته',
    outcome: 'رد شده',
    note: 'بیشترین علت رد در نمونه‌ها: واریزی‌های ناگهانی غیرقابل توضیح در گردش حساب و نبود وابستگی شغلی قوی.',
    year: '۱۴۰۳',
  },
];

export interface DeadlineItem {
  id: string;
  title: string;
  shamsiDate: string;
  gregorianDate: string;
  isoDate: string;
  category: string;
  detail: string;
}

export const GREEK_DEADLINES: DeadlineItem[] = [
  {
    id: 'tax-e1',
    title: 'اظهارنامه مالیاتی سالانه (فرم E1 در myAADE)',
    shamsiDate: '۲۵ فروردین تا ۲۴ تیر',
    gregorianDate: '15 April – 15 July',
    isoDate: '20260715',
    category: 'مالیات',
    detail: 'تمام دارندگان AFM مقیم مالیاتی یونان حتی با درآمد صفر ملزم به ثبت اظهارنامه سالانه هستند.',
  },
  {
    id: 'enfia-tax',
    title: 'شروع اقساط مالیات سالانه ملک (ENFIA)',
    shamsiDate: 'اردیبهشت تا اسفند (۱۲ قسط)',
    gregorianDate: 'May – February (Monthly)',
    isoDate: '20260531',
    category: 'ملک و گلدن ویزا',
    detail: 'برای مالکان املاک در یونان؛ امکان پرداخت یکجا یا اقساطی از طریق پنل myAADE.',
  },
  {
    id: 'uni-fall',
    title: 'ددلاین پذیرش ترم پاییز دانشگاه‌های دولتی یونان',
    shamsiDate: 'دی تا اردیبهشت',
    gregorianDate: 'January – May',
    isoDate: '20260515',
    category: 'تحصیل',
    detail: 'زمان ارسال مدارک رشته‌های انگلیسی‌زبان و بورسیه دولتی IKY.',
  },
  {
    id: 'school-reg',
    title: 'ثبت‌نام مدارس دولتی و بین‌المللی یونان',
    shamsiDate: 'اسفند تا خرداد (برای سال تحصیلی سپتامبر)',
    gregorianDate: 'March – June',
    isoDate: '20260615',
    category: 'مدرسه و کودکان',
    detail: 'ارائه گواهی آدرس Taxisnet، کارت واکسیناسیون ترجمه‌شده و شماره AMKA یا کد موقت دانش‌آموز.',
  },
  {
    id: 'permit-renew',
    title: 'درخواست تمدید کارت اقامت پیش از انقضا',
    shamsiDate: 'حداقل ۶۰ روز قبل از تاریخ انقضای کارت',
    gregorianDate: '2 Months Before Expiry',
    isoDate: '20260901',
    category: 'اقامت',
    detail: 'ثبت آنلاین در migration.gov.gr پیش از اتمام اعتبار، از جریمه دیرکرد و وقفه قانونی جلوگیری می‌کند.',
  },
];

export const COMMON_MISTAKES: Array<{ num: string; title: string; solution: string }> = [
  {
    num: '۰۱',
    title: 'امضای اجاره‌نامه کاغذی بدون ثبت در سامانه Taxisnet',
    solution: 'قرارداد کاغذی در اداره مهاجرت و بانک معتبر نیست؛ حتماً پس از ثبت مالک، در پنل myAADE خود آن را تایید کنید.',
  },
  {
    num: '۰۲',
    title: 'اشتباه گرفتن برگه آبی (Blue Paper) با اجازه سفر شنگن',
    solution: 'برگه آبی فقط برای ماندن در یونان و پرواز مستقیم به ایران معتبر است؛ تا زمان صدور کارت پلاستیکی به کشورهای دیگر شنگن سفر نکنید.',
  },
  {
    num: '۰۳',
    title: 'نادیده گرفتن اظهارنامه مالیاتی سالانه با تصور «درآمد صفر»',
    solution: 'داشتن AFM و سکونت در یونان به معنی الزام ثبت فرم E1 است؛ عدم ارسال باعث جریمه و مشکل در تمدید اقامت می‌شود.',
  },
  {
    num: '۰۴',
    title: 'پرداخت بیعانه ملک پیش از بررسی سند در کاداستر (Ktimatologio)',
    solution: 'همیشه پیش از هر پرداختی، وکیل مستقل وضعیت بدهی، رهن و کاربری قانونی ملک را بررسی کند.',
  },
  {
    num: '۰۵',
    title: 'اختلاف املای نام لاتین در ترجمه شناسنامه و گذرنامه',
    solution: 'قبل از تحویل به دارالترجمه، کپی صفحه اول پاسپورت را بدهید تا تمام اسناد با املای یکسان ترجمه شوند.',
  },
  {
    num: '۰۶',
    title: 'تهیه بیمه مسافرتی به جای بیمه درمانی اقامتی',
    solution: 'برای صدور کارت اقامت در یونان، بیمه‌نامه باید دقیقاً بندهای پوششی ماده قانون ۵۰۳۸ را داشته باشد.',
  },
  {
    num: '۰۷',
    title: 'اقدام دیرهنگام برای کلیداریتموس پس از گرفتن AFM',
    solution: 'بدون کلیداریتموس نمی‌توانید وارد gov.gr و Taxisnet شوید؛ همان هفته اول فعال‌سازی را انجام دهید.',
  },
  {
    num: '۰۸',
    title: 'واریز مبالغ بزرگ و بدون منشأ به حساب پیش از وقت سفارت',
    solution: 'گردش حساب ۳ تا ۶ ماهه باید منطقی، مستمر و هماهنگ با فیش حقوقی، اجاره‌نامه یا سابقه شغلی باشد.',
  },
  {
    num: '۰۹',
    title: 'فراموشی لغو قرارداد برق (DEH) و اینترنت هنگام تخلیه منزل',
    solution: 'بلافاصله هنگام تحویل کلید، کنتور را عکاسی و قطع/انتقال اشتراک را ثبت کنید تا قبض مستاجر بعدی به نام شما نیاید.',
  },
  {
    num: '۱۰',
    title: 'مراجعه بدون نوبت به شعب DAM آتن',
    solution: 'تقریباً تمام خدمات DAM فقط با نوبت آنلاین تاییدشده انجام می‌شود؛ ایمیل تایید را پرینت همراه ببرید.',
  },
  {
    num: '۱۱',
    title: 'تغییر آدرس سکونت بدون اطلاع‌رسانی به اداره مهاجرت و AADE',
    solution: 'طبق قانون، تغییر نشانی را ظرف ۲ ماه در سامانه myAADE و پرونده مهاجرتی به‌روزرسانی کنید.',
  },
  {
    num: '۱۲',
    title: 'اتکا به زبان انگلیسی برای تمام مشاغل محلی یونان',
    solution: 'برای کار در شرکت‌های محلی و اداری، یادگیری یونانی سطح B1 شانس استخدام شما را چندین برابر می‌کند.',
  },
  {
    num: '۱۳',
    title: 'کار بیش از ۲۰ ساعت در هفته با کارت اقامت دانشجویی',
    solution: 'تخطی از سقف قانونی کار دانشجویی در سامانه ERGANI ثبت می‌شود و تمدید اقامت سال بعد را به خطر می‌اندازد.',
  },
  {
    num: '۱۴',
    title: 'نادیده گرفتن مالیات سالانه ENFIA برای دارندگان ملک',
    solution: 'هر سال بهار پنل myAADE را چک کنید و اقساط ENFIA را به‌موقع بپردازید تا جریمه دیرکرد تعلق نگیرد.',
  },
  {
    num: '۱۵',
    title: 'تکمیل نکردن ترجمه و تایید مدارک تحصیلی فرزندان پیش از خروج',
    solution: 'برای ثبت‌نام بدون وقفه کودکان در مدارس یونان، کارنامه و کارت واکسیناسیون را قبل از سفر رسمی ترجمه و تایید کنید.',
  },
];
