import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  ChevronDown,
  Compass,
  ExternalLink,
  FileText,
  Languages,
  ListChecks,
  Scale,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { getToolPath, type ToolPageSlug } from '../../utils/persianRoutes';

export interface ToolPageMeta {
  slug: ToolPageSlug;
  shortTitle: string;
  shortDesc: string;
  h1: string;
  seoTitle: string;
  metaDescription: string;
  bluf: string;
  legalRef: string;
  icon: typeof Compass;
  officialLinks: Array<{ label: string; url: string }>;
  relatedPillarSlug: string;
  relatedPillarTitle: string;
  faqs: Array<{ q: string; a: string }>;
}

export interface ToolPageCommonProps {
  onSelectTool: (slug: ToolPageSlug) => void;
  onBackHome: () => void;
  onOpenArticle: (slug: string) => void;
  onOpenPillar: (slug: string) => void;
  onRequestConsult: (summary: string) => void;
  onOpenCities?: () => void;
}

export const TOOL_PAGES: Record<ToolPageSlug, ToolPageMeta> = {
  eligibility: {
    slug: 'eligibility',
    shortTitle: 'ارزیابی هوشمند مسیر اقامت',
    shortDesc: 'تست ۵ مرحله‌ای تطبیق پروفایل با ۶ مسیر قانونی اقامت یونان',
    h1: 'ارزیابی هوشمند مسیر اقامت یونان — کدام ویزا با شرایط شما منطبق است؟',
    seoTitle: 'ارزیابی هوشمند مسیر اقامت یونان | تست رایگان انتخاب ویزا — یونان‌نشین',
    metaDescription:
      'با پاسخ به ۵ پرسش شفاف درباره هدف، بودجه، درآمد ارزی و مدرک تحصیلی، بهترین مسیر قانونی اقامت یونان (گلدن ویزا، FIP، دیجیتال نومد، کاری یا دانشجویی) را بیابید.',
    bluf:
      'این ابزار بدون دریافت اطلاعات هویتی یا ثبت‌نام، شرایط مالی، تحصیلی و شغلی شما را با آستانه‌های قانونی کد مهاجرت یونان (Νόμος 5038/2023 و 5100/2024) تطبیق می‌دهد و مناسب‌ترین مسیر اقامت را پیشنهاد می‌کند.',
    legalRef: 'مبتنی بر قانون مهاجرت یونان Νόμος 5038/2023 و اصلاحیه ۵۱۰۰/۲۰۲۴',
    icon: Compass,
    officialLinks: [
      { label: 'پورتال وزارت مهاجرت یونان (migration.gov.gr)', url: 'https://migration.gov.gr' },
      { label: 'وزارت امور خارجه و ویزای نوع D (mfa.gr)', url: 'https://www.mfa.gr' },
    ],
    relatedPillarSlug: 'immigration-methods',
    relatedPillarTitle: 'راهنمای کامل روش‌های مهاجرت به یونان',
    faqs: [
      {
        q: 'آیا نتیجه این تست جایگزین مشاوره حقوقی رسمی است؟',
        a: 'این ابزار بر اساس قوانین مصوب سال ۲۰۲۵–۲۰۲۶ بهترین مسیرهای منطبق با پروفایل شما را مشخص می‌کند؛ اما پیش از اقدام مالی یا ثبت قرارداد، بررسی مدارک بر اساس آخرین بخشنامه سفارت و وزارت مهاجرت توصیه می‌شود.',
      },
      {
        q: 'آیا پاسخ‌های من در سرور ذخیره می‌شود؟',
        a: 'خیر؛ تمام محاسبات و امتیازدهی به‌صورت آنی داخل مرورگر شما انجام می‌شود و هیچ اطلاعات شخصی بدون درخواست شما ارسال نمی‌گردد.',
      },
      {
        q: 'اگر همزمان واجد شرایط دو مسیر باشم کدام بهتر است؟',
        a: 'می‌توانید بلافاصله پس از دریافت نتیجه، دو مسیر پیشنهادی را در صفحه اختصاصی «مقایسه رودرروی مسیرهای اقامت» از نظر اجازه کار، حضور سالانه و مسیر پاسپورت مقایسه کنید.',
      },
    ],
  },
  'cost-calculator': {
    slug: 'cost-calculator',
    shortTitle: 'محاسبه‌گر هزینه زندگی و گلدن ویزا',
    shortDesc: 'برآورد مخارج ماهانه شهرهای یونان و هزینه‌های جانبی خرید ملک',
    h1: 'محاسبه‌گر واقعی هزینه زندگی، اجاره و گلدن ویزای یونان',
    seoTitle: 'محاسبه‌گر هزینه زندگی در یونان و گلدن ویزا ۲۰۲۶ | یونان‌نشین',
    metaDescription:
      'برآورد دقیق هزینه ماهانه زندگی در آتن، تسالونیکی، کرت و پاتراس به همراه محاسبه مالیات انتقال ملک (۳.۰۹٪)، دفترخانه و هزینه‌های جانبی گلدن ویزای یونان.',
    bluf:
      'تمامی مخارج واقعی زندگی در شهرهای یونان (اجاره، خوراک، قبوض، بیمه و رفت‌وآمد) و همچنین هزینه‌های پنهان خرید ملک برای گلدن ویزا (مالیات انتقال ۳.۰۹٪، دفترخانه، وکیل و ثبت سند) را در لحظه محاسبه کنید.',
    legalRef: 'مطابق نرخ‌های جاری مسکن ۲۰۲۶ و سقف‌های منطقه‌ای قانون ۵۱۰۰/۲۰۲۴',
    icon: Calculator,
    officialLinks: [
      { label: 'سازمان مالیات یونان (aade.gr)', url: 'https://www.aade.gr' },
      { label: 'سازمان سرمایه‌گذاری یونان (enterprisegreece.gov.gr)', url: 'https://www.enterprisegreece.gov.gr' },
    ],
    relatedPillarSlug: 'immigration-costs',
    relatedPillarTitle: 'راهنمای کامل هزینه‌های مهاجرت و زندگی در یونان',
    faqs: [
      {
        q: 'در خرید ملک گلدن ویزا چقدر هزینه جانبی روی قیمت ملک اضافه می‌شود؟',
        a: 'به‌طور معمول حدود ۶ تا ۹ درصد قیمت ملک بابت مالیات انتقال (۳.۰۹٪)، حق‌التحریر دفترخانه (Συμβολαιογράφος)، ثبت در اداره کاداستر (Κτηματολόγιο) و حق‌الوکاله بررسی حقوقی سند اضافه می‌شود.',
      },
      {
        q: 'آیا هزینه گرمایش و برق در یونان در محاسبه‌گر لحاظ شده است؟',
        a: 'بله؛ سهم میانگین قبوض برق، آب، اینترنت فیبر نوری و شارژ ساختمان (Κοινόχρηστα) در برآورد ماهانه هر شهر منظور شده است.',
      },
      {
        q: 'چطور می‌توانم هزینه دو شهر را دقیق‌تر مقایسه کنم؟',
        a: 'برای مقایسه جزئیات محله‌ها، دانشگاه‌ها و اجاره ۸ شهر کلیدی یونان، به صفحه اختصاصی «شهرهای یونان» مراجعه کنید.',
      },
    ],
  },
  checklist: {
    slug: 'checklist',
    shortTitle: 'چک‌لیست ۱۰۰ روز اول ورود',
    shortDesc: 'فهرست گام‌به‌گام و قابل ذخیره سیم‌کارت، AFM، بانک، AMKA و برگه آبی',
    h1: 'چک‌لیست تعاملی ۱۰۰ روز اول ورود و استقرار در یونان',
    seoTitle: 'چک‌لیست ۱۰۰ روز اول ورود به یونان (AFM، AMKA، بانک و اقامت) | یونان‌نشین',
    metaDescription:
      'فهرست گام‌به‌گام و قابل تیک‌زدن تمام کارهای ضروری پس از ورود به یونان: سیم‌کارت، کد مالیاتی AFM، کلیداریتموس، قرارداد Taxisnet، حساب بانکی، AMKA و برگه آبی.',
    bluf:
      'ترتیب انجام کارهای اداری در هفته‌های اول ورود به یونان بسیار مهم است؛ بدون کد AFM نمی‌توانید قرارداد اجاره رسمی در Taxisnet ببندید و بدون قرارداد، ثبت اقامت کامل نمی‌شود. پیشرفت شما به‌صورت خودکار در مرورگر ذخیره می‌شود.',
    legalRef: 'مستند به رویه‌های رسمی gov.gr، myAADE، e-EFKA و مراکز KEP',
    icon: ListChecks,
    officialLinks: [
      { label: 'پورتال ملی خدمات یونان (gov.gr)', url: 'https://www.gov.gr' },
      { label: 'سازمان تأمین اجتماعی e-EFKA (efka.gov.gr)', url: 'https://www.efka.gov.gr' },
    ],
    relatedPillarSlug: 'immigration-steps',
    relatedPillarTitle: 'مراحل گام‌به‌گام مهاجرت و استقرار در یونان',
    faqs: [
      {
        q: 'آیا تیک‌هایی که در چک‌لیست می‌زنم ذخیره می‌مانند؟',
        a: 'بله؛ وضعیت پیشرفت شما به‌صورت محلی روی مرورگر خودتان (localStorage) ذخیره می‌شود و هر زمان به این صفحه برگردید همان‌جا ادامه می‌دهید.',
      },
      {
        q: 'مهم‌ترین مدرکی که در هفته اول ورود به یونان باید گرفت چیست؟',
        a: 'دریافت سیم‌کارت یونانی و بلافاصله اقدام برای شماره مالیاتی AFM و کد کلیداریتموس (Kleidarithmos) کلید تمام کارهای بعدی از اجاره خانه تا افتتاح حساب است.',
      },
      {
        q: 'اگر در شهری خارج از آتن ساکن شوم مراحل چک‌لیست فرق دارد؟',
        a: 'ترتیب مراحل قانونی در تمام ۱۳ منطقه اداری یونان یکسان است؛ تنها نشانی شعبه مالیاتی (ΔΟΥ)، مرکز KEP و اداره مهاجرت (DAM) بر اساس شهر شما متفاوت خواهد بود.',
      },
    ],
  },
  salary: {
    slug: 'salary',
    shortTitle: 'محاسبه حقوق ۱۴ ماهه یونان',
    shortDesc: 'تبدیل حقوق ناخالص به خالص، بیمه e-EFKA، مالیات پلکانی و معافیت ۵C',
    h1: 'محاسبه‌گر حقوق ۱۴ ماهه، بیمه e-EFKA و مالیات بر درآمد یونان',
    seoTitle: 'محاسبه حقوق ۱۴ ماهه و مالیات در یونان (تبدیل ناخالص به خالص) | یونان‌نشین',
    metaDescription:
      'تبدیل دقیق حقوق ناخالص به خالص در یونان با احتساب پرداخت ۱۴ ماهه (عیدی کریسمس، ایستر و تابستان)، سهم بیمه کارمند e-EFKA، پله‌های مالیاتی و معافیت ۵۰٪ ماده ۵C.',
    bluf:
      'در بخش خصوصی یونان حقوق سالانه در ۱۴ نوبت پرداخت می‌شود (۱۲ ماه عادی + ۱ ماه عیدی کریسمس + نیم‌ماه ایستر + نیم‌ماه کمک‌هزینه تابستان). این ابزار سهم بیمه کارمند e-EFKA، مالیات پلکانی (Νόμος 4172/2013) و تخفیف ۵۰٪ ماده ۵C را دقیق حساب می‌کند.',
    legalRef: 'بر اساس کد مالیات بر درآمد یونان (Νόμος 4172/2013) و نرخ‌های e-EFKA',
    icon: Wallet,
    officialLinks: [
      { label: 'سازمان مالیات مستقل یونان (aade.gr)', url: 'https://www.aade.gr' },
      { label: 'سازمان اشتغال و بازار کار یونان (dypa.gov.gr)', url: 'https://www.dypa.gov.gr' },
    ],
    relatedPillarSlug: 'immigration-laws',
    relatedPillarTitle: 'آشنایی با قوانین کار، مالیات و مهاجرت یونان',
    faqs: [
      {
        q: 'حقوق ۱۴ ماهه در یونان شامل چه کسانی می‌شود؟',
        a: 'طبق قانون کار یونان، تمام کارکنان تمام‌وقت و پاره‌وقت بخش خصوصی مشمول دریافت ۱۴ حقوق در سال (۱۲ ماه + ۲ ماه عیدی و پاداش فصلی) هستند.',
      },
      {
        q: 'معافیت ۵۰٪ مالیات ماده ۵C (Article 5C) چیست؟',
        a: 'افرادی که در ۵ سال از ۶ سال گذشته مقیم مالیاتی یونان نبوده‌اند و برای اشتغال جدید یا کسب‌وکار اقامت مالیاتی خود را به یونان منتقل می‌کنند، در صورت تایید AADE تا ۷ سال از معافیت ۵۰٪ مالیات بر درآمد برخوردار می‌شوند.',
      },
      {
        q: 'تفاوت Μικτός Μισθός و Καθαρός Μισθός در قرارداد کاری چیست؟',
        a: 'Μικτός Μισθός حقوق ناخالص پیش از کسر بیمه و مالیات است و Καθαρός Μισθός مبلغ خالصی است که به حساب بانکی شما واریز می‌شود. هنگام مذاکره حقوقی در یونان همیشه بپرسید عدد اعلامی خالص است یا ناخالص و بر پایه ۱۴ ماه است یا ۱۲ ماه.',
      },
    ],
  },
  'greek-letter': {
    slug: 'greek-letter',
    shortTitle: 'نامه‌نگار اداری یونانی',
    shortDesc: 'تولید متن رسمی یونانی و ترجمه فارسی برای DAM، AADE، KEP و صاحبخانه',
    h1: 'نامه‌نگار رسمی اداری به زبان یونانی (اداره مهاجرت، مالیات و صاحبخانه)',
    seoTitle: 'نامه‌نگار رسمی اداری به زبان یونانی (DAM، AADE، KEP) | یونان‌نشین',
    metaDescription:
      'تولید رایگان متن ایمیل و نامه رسمی به زبان یونانی استاندارد همراه با ترجمه فارسی برای پیگیری برگه آبی، درخواست کلیداریتموس و مکاتبه با صاحبخانه در یونان.',
    bluf:
      'با پر کردن چند فیلد ساده، متن استاندارد و محترمانه اداری به زبان یونانی (همراه با ترجمه فارسی برای اطمینان شما) تولید کنید و با یک کلیک برای ارسال به اداره مهاجرت (DAM)، اداره مالیات یا صاحبخانه کپی نمایید.',
    legalRef: 'مطابق قالب رسمی مکاتبات اداری یونان (Πρωτόκολλο / Αίτηση)',
    icon: FileText,
    officialLinks: [
      { label: 'پورتال ملی خدمات و تایید امضا (gov.gr)', url: 'https://www.gov.gr' },
      { label: 'اداره مهاجرت و پیگیری پرونده (migration.gov.gr)', url: 'https://migration.gov.gr' },
    ],
    relatedPillarSlug: 'immigration-steps',
    relatedPillarTitle: 'مراحل اداری پس از ورود به یونان',
    faqs: [
      {
        q: 'آیا باید شماره پرونده برگه آبی (Αριθμός Πρωτοκόλλου) را دقیق وارد کنم؟',
        a: 'بله؛ ادارات مهاجرت یونان پرونده‌ها را صرفاً بر اساس شماره پروتکل و کد مالیاتی (AFM) جستجو می‌کنند، بنابراین درج دقیق این دو عدد پاسخ‌دهی را بسیار سریع‌تر می‌کند.',
      },
      {
        q: 'آیا برای ارسال ایمیل به ادارات دولتی یونان نیاز به امضای دیجیتال است؟',
        a: 'برای پیگیری‌های عادی ایمیل کافی است؛ اما اگر اداره درخواست فرم رسمی امضاشده (Υπεύθυνη Δήλωση) کرد، می‌توانید آن را به‌صورت رایگان از طریق پورتال gov.gr یا مراجعه به نزدیک‌ترین مرکز KEP صادر کنید.',
      },
      {
        q: 'آیا اطلاعات واردشده در نامه‌نگار جایی ذخیره می‌شود؟',
        a: 'خیر؛ متن نامه کاملاً داخل مرورگر شما ساخته می‌شود و هیچ‌یک از اطلاعات شخصی، AFM یا نشانی شما به سرور ارسال نمی‌شود.',
      },
    ],
  },
  'route-comparator': {
    slug: 'route-comparator',
    shortTitle: 'مقایسه رودرروی مسیرهای اقامت',
    shortDesc: 'جدول مقایسه همزمان ۶ مسیر قانونی اقامت از سرمایه تا پاسپورت',
    h1: 'مقایسه رودرروی ۶ مسیر قانونی اقامت یونان در جدول شفاف',
    seoTitle: 'مقایسه رودرروی مسیرهای اقامت یونان (گلدن ویزا، FIP، نومد، کار) | یونان‌نشین',
    metaDescription:
      '۲ یا ۳ مسیر اقامت یونان را انتخاب کنید و شرایط سرمایه، اجازه کار، مدت کارت اقامت، الزام حضور سالانه، همراهی خانواده و مسیر پاسپورت آن‌ها را کنار هم مقایسه کنید.',
    bluf:
      'به‌جای خواندن ده‌ها صفحه پراکنده، ۲ یا ۳ مسیر اقامت قانونی یونان (گلدن ویزا، تمکن مالی FIP، دیجیتال نومد، ویزای کار و بلوکارت، تحصیلی و الحاق خانواده) را انتخاب کنید تا تفاوت‌های قانونی آن‌ها را ردیف‌به‌ردیف ببینید.',
    legalRef: 'بر اساس مواد قانونی Νόμος 5038/2023 و اصلاحیه ۵۱۰۰/۲۰۲۴',
    icon: Scale,
    officialLinks: [
      { label: 'وزارت مهاجرت یونان (migration.gov.gr)', url: 'https://migration.gov.gr' },
      { label: 'روزنامه رسمی قوانین یونان (et.gr)', url: 'https://www.et.gr' },
    ],
    relatedPillarSlug: 'immigration-requirements',
    relatedPillarTitle: 'شرایط کامل مهاجرت به کشور یونان',
    faqs: [
      {
        q: 'کدام مسیر اقامت یونان الزام حضور فیزیکی ندارد؟',
        a: 'اقامت سرمایه‌گذاری ملکی (گلدن ویزا) برای تمدید کارت ۵ ساله الزام حضور سالانه ندارد؛ اما برای دریافت تابعیت و پاسپورت یونان در هر مسیری ۷ سال اقامت فیزیکی واقعی و قبولی در آزمون زبان یونانی الزامی است.',
      },
      {
        q: 'تفاوت اصلی ویزای دیجیتال نومد با تمکن مالی (FIP) چیست؟',
        a: 'در دیجیتال نومد منبع درآمد از کار فعال دورکاری برای کارفرما یا مشتریان خارج از یونان است، در حالی که در تمکن مالی (FIP) درآمد باید غیرفعال (اجاره، سود سهام، بازنشستگی یا پس‌انداز کافی) باشد.',
      },
      {
        q: 'در کدام مسیرها همسر اجازه کار قانونی در یونان دارد؟',
        a: 'در کارت آبی اتحادیه اروپا (EU Blue Card) و الحاق خانواده به دارنده اقامت کاری، همسر پس از صدور کارت اقامت اجازه کار کامل در بازار یونان دارد.',
      },
    ],
  },
  phrasebook: {
    slug: 'phrasebook',
    shortTitle: 'واژه‌نامه و تلفظ اداری یونانی',
    shortDesc: '۱۸ اصطلاح اداری با پخش صوتی، مکالمات ضروری و ۳۴ پورتال رسمی دولت یونان',
    h1: 'واژه‌نامه تخصصی اداری یونانی، تلفظ صوتی و دایرکتوری ۳۴ پورتال رسمی',
    seoTitle: 'واژه‌نامه اداری و حقوقی یونانی + تلفظ صوتی و لینک پورتال‌های رسمی | یونان‌نشین',
    metaDescription:
      'فرهنگ کامل اصطلاحات کلیدی اداری، مالیاتی، شرکتی و درمانی یونان (AFM، AMKA، IKE، GEMI، ENFIA، DOATAP) با تلفظ فارسی، پخش صوتی یونانی، شماره‌های اضطراری و ۳۴ پورتال رسمی.',
    bluf:
      'در این صفحه ۱۸ اصطلاح کلیدی حقوقی، مالیاتی، ثبت شرکت و پزشکی یونان را با تلفظ دقیق صوتی (el-GR) و فارسی یاد بگیرید، مکالمات ضروری ادارات را بشنوید و به ۳۴ پورتال رسمی وزارتخانه‌ها و شهرداری‌های یونان دسترسی مستقیم داشته باشید.',
    legalRef: 'مرجع کلیدواژه‌های رسمی اداری و ۳۴ پورتال دولتی و شهرداری جمهوری یونان',
    icon: Languages,
    officialLinks: [
      { label: 'پورتال ملی خدمات یونان (gov.gr)', url: 'https://www.gov.gr' },
      { label: 'سازمان تطبیق مدرک تحصیلی (doatap.gr)', url: 'https://www.doatap.gr' },
    ],
    relatedPillarSlug: 'immigration-to-greece',
    relatedPillarTitle: 'راهنمای جامع مهاجرت به یونان',
    faqs: [
      {
        q: 'چگونه تلفظ صوتی واژه‌های یونانی را بشنوم؟',
        a: 'روی آیکون بلندگو در گوشه هر کارت کلیک کنید تا مرورگر شما عبارت را با لهجه استاندارد یونانی (el-GR) پخش کند؛ همچنین تلفظ فارسی هر اصطلاح زیر آن نوشته شده است.',
      },
      {
        q: 'تفاوت کدهای AFM، AMKA و AMA در یونان چیست؟',
        a: 'AFM شماره مالیاتی ۹ رقمی (برای اجاره، بانک و مالیات)، AMKA شماره تأمین اجتماعی و سلامت (برای نسخه و درمان) و AMA شماره ثبت کارگر/کارمند در سازمان بیمه e-EFKA است.',
      },
      {
        q: 'آیا تمام لینک‌های بخش پورتال‌های رسمی متعلق به دولت یونان هستند؟',
        a: 'بله؛ تمامی ۳۴ لینک موجود در دسته‌بندی‌های مهاجرت، مالیات، کار، تحصیل، ثبت شرکت و شهرداری‌ها مستقیماً به دامنه‌های رسمی gov.gr و شهرداری‌های یونان متصل هستند.',
      },
    ],
  },
};

export const TOOL_PAGE_LIST: ToolPageMeta[] = Object.values(TOOL_PAGES);

export function useToolPageSeo(meta: ToolPageMeta) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const prevTitle = document.title;
    document.title = meta.seoTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') ?? '';
    if (metaDesc) metaDesc.setAttribute('content', meta.metaDescription);

    const origin = window.location.origin;
    const pageUrl = `${origin}${getToolPath(meta.slug)}`;

    let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    const prevCanonical = canonicalEl?.href ?? '';
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.rel = 'canonical';
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.href = pageUrl;

    const schemas = [
      {
        id: 'tool-schema-webapp',
        data: {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: meta.shortTitle,
          description: meta.metaDescription,
          url: pageUrl,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Web',
          inLanguage: 'fa-IR',
          isAccessibleForFree: true,
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
        },
      },
      {
        id: 'tool-schema-breadcrumb',
        data: {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'خانه', item: `${origin}/` },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'ابزارهای کاربردی',
              item: `${origin}${getToolPath('eligibility')}`,
            },
            { '@type': 'ListItem', position: 3, name: meta.shortTitle, item: pageUrl },
          ],
        },
      },
      {
        id: 'tool-schema-faq',
        data: {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: meta.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
      },
    ];

    schemas.forEach(({ id, data }) => {
      let el = document.getElementById(id) as HTMLScriptElement | null;
      if (!el) {
        el = document.createElement('script');
        el.id = id;
        el.type = 'application/ld+json';
        document.head.appendChild(el);
      }
      el.textContent = JSON.stringify(data);
    });

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
      if (canonicalEl && prevCanonical) canonicalEl.href = prevCanonical;
      schemas.forEach(({ id }) => document.getElementById(id)?.remove());
    };
  }, [meta]);
}

export function ToolPageBreadcrumb({
  currentLabel,
  onBackHome,
  inverted = false,
}: {
  currentLabel: string;
  onBackHome: () => void;
  inverted?: boolean;
}) {
  return (
    <nav
      aria-label="مسیر صفحه"
      className={`flex flex-wrap items-center gap-2 text-xs mb-5 ${
        inverted ? 'text-blue-200' : 'text-[#5A6B7B] dark:text-slate-400'
      }`}
    >
      <button
        type="button"
        onClick={onBackHome}
        className={`inline-flex items-center gap-1 font-semibold transition-colors ${
          inverted
            ? 'hover:text-white'
            : 'hover:text-greek-blue dark:hover:text-greek-darkAccent'
        }`}
      >
        <ArrowRight className="w-3.5 h-3.5" />
        <span>خانه</span>
      </button>
      <span aria-hidden="true">/</span>
      <span>ابزارهای کاربردی</span>
      <span aria-hidden="true">/</span>
      <span className={`font-bold ${inverted ? 'text-white' : 'text-greek-navy dark:text-white'}`}>
        {currentLabel}
      </span>
    </nav>
  );
}

export function ToolOfficialFooterSection({
  meta,
  onOpenPillar,
  onSelectTool,
}: {
  meta: ToolPageMeta;
  onOpenPillar: (slug: string) => void;
  onSelectTool: (slug: ToolPageSlug) => void;
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const otherTools = TOOL_PAGE_LIST.filter((t) => t.slug !== meta.slug);

  return (
    <>
      {/* Official Legal Sources + Related Pillar Guide */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-7 p-6 rounded-2xl bg-[#F8FBFE] dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800 flex flex-col justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-1.5">
                <ShieldCheck className="w-4 h-4" />
                <span>منابع رسمی دولتی استنادشده در این صفحه</span>
              </p>
              <p className="text-xs sm:text-sm text-[#5A6B7B] dark:text-slate-300 leading-7">
                تمامی نرخ‌ها، آستانه‌های مالی و رویه‌های این صفحه بر اساس منابع رسمی دولت یونان
                تنظیم شده‌اند. پیش از ثبت درخواست نهایی، آخرین بخشنامه را مستقیماً از پورتال‌های زیر
                بررسی کنید:
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {meta.officialLinks.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-greek-darkBg border border-[#D6E4F0] dark:border-slate-700 text-xs font-bold text-greek-navy dark:text-white hover:border-greek-blue transition-colors"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-greek-blue dark:text-greek-darkAccent" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 p-6 rounded-2xl bg-greek-navy text-white flex flex-col justify-between gap-4">
            <div>
              <p className="text-xs text-blue-200 mb-1">مطالعه تکمیلی مرتبط</p>
              <h2 className="text-lg font-extrabold leading-snug">{meta.relatedPillarTitle}</h2>
              <p className="text-xs text-blue-100 leading-6 mt-2">
                جزئیات کامل قوانین، مدارک رسمی، جدول زمان‌بندی و پاسخ به پرسش‌های حقوقی را در صفحه
                جامع مرتبط بخوانید.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenPillar(meta.relatedPillarSlug)}
              className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-white text-greek-navy hover:bg-greek-light text-xs font-extrabold transition-colors"
            >
              <span>ورود به راهنمای جامع مرتبط</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Tool-Specific FAQ Accordion */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-12">
        <h2 className="text-xl sm:text-2xl font-extrabold text-greek-navy dark:text-white mb-5">
          پرسش‌های متداول درباره «{meta.shortTitle}»
        </h2>
        <div className="space-y-3">
          {meta.faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="rounded-xl border border-[#D6E4F0] dark:border-slate-800 bg-white dark:bg-greek-darkCard overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-5 py-4 text-right flex items-center justify-between gap-4 text-sm font-bold text-greek-navy dark:text-white"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-greek-blue transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-7 border-t border-slate-100 dark:border-slate-800 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Directory of the Other 6 Dedicated Standalone Tool Pages */}
      <section className="border-t border-[#D6E4F0] dark:border-slate-800 bg-[#F8FBFE] dark:bg-greek-darkCard/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <p className="text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-1">
                مجموعه صفحات اختصاصی ابزارهای یونان‌نشین
              </p>
              <h2 className="text-lg sm:text-xl font-extrabold text-greek-navy dark:text-white">
                سایر ابزارهای کاربردی مستقل با صفحه اختصاصی
              </h2>
            </div>
            <p className="text-xs text-[#5A6B7B] dark:text-slate-400">
              هر ابزار دارای نشانی فارسی مجزا، راهنمای حقوقی و پرسش‌های اختصاصی است.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherTools.map((tool) => {
              const ToolIcon = tool.icon;
              return (
                <a
                  key={tool.slug}
                  href={getToolPath(tool.slug)}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectTool(tool.slug);
                  }}
                  className="group p-5 rounded-2xl bg-white dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800 hover:border-greek-blue transition-colors flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="w-9 h-9 rounded-xl bg-greek-light dark:bg-greek-darkBg text-greek-blue dark:text-greek-darkAccent flex items-center justify-center">
                        <ToolIcon className="w-4 h-4" />
                      </span>
                      <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:text-greek-blue group-hover:-translate-x-0.5 transition-all" />
                    </div>
                    <h3 className="text-sm font-extrabold text-greek-navy dark:text-white group-hover:text-greek-blue dark:group-hover:text-greek-darkAccent transition-colors">
                      {tool.shortTitle}
                    </h3>
                    <p className="text-xs text-[#5A6B7B] dark:text-slate-400 leading-6 mt-1.5">
                      {tool.shortDesc}
                    </p>
                  </div>
                  <span className="text-[11px] font-semibold text-greek-blue dark:text-greek-darkAccent truncate">
                    {getToolPath(tool.slug)}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
