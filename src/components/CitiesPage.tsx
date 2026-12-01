import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Compass,
  ExternalLink,
  GraduationCap,
  MapPin,
  Scale,
  Search,
  Sun,
  Train,
  Users,
} from 'lucide-react';
import { IMAGES } from '../data/articlesData';
import { GREECE_CITIES } from '../data/greeceToolsData';
import type { ToolkitTab } from './ToolkitHub';
import { SafeImage } from './MotionPrimitives';
import { getStaticPagePath } from '../utils/persianRoutes';

type CityCategory = 'all' | 'student' | 'work' | 'family' | 'coastal';

interface RichCityProfile {
  id: string;
  name: string;
  greekName: string;
  regionFa: string;
  regionGr: string;
  categories: Exclude<CityCategory, 'all'>[];
  population: string;
  populationNum: number;
  rent1Bed: string;
  rentMinNum: number;
  monthlySingle: string;
  monthlySingleNum: number;
  monthlyFamily: string;
  sunnyDays: string;
  goldenVisaTier: string;
  goldenVisaBadge: '۸۰۰ هزار €' | '۴۰۰ هزار €' | '۴۰۰ / ۲۵۰ هزار €';
  municipalityUrl: string;
  municipalityDomain: string;
  summary: string;
  neighborhoods: string[];
  universities: string[];
  transport: string;
  jobMarket: string;
  pros: string[];
  cons: string[];
  bestFor: string;
  image: string;
}

const RICH_CITIES: RichCityProfile[] = [
  {
    id: 'athens',
    name: 'آتن و کلان‌شهر آتیکا',
    greekName: 'Αθήνα · Αττική',
    regionFa: 'منطقه آتیکا',
    regionGr: 'Περιφέρεια Αττικής',
    categories: ['work', 'student', 'family'],
    population: '۳.۸ میلیون نفر',
    populationNum: 3800000,
    rent1Bed: '۶۰۰ تا ۹۵۰ €',
    rentMinNum: 600,
    monthlySingle: '۱,۱۰۰ تا ۱,۵۰۰ €',
    monthlySingleNum: 1100,
    monthlyFamily: '۲,۳۰۰ تا ۳,۱۰۰ €',
    sunnyDays: '۲۹۰ روز آفتابی',
    goldenVisaTier: 'سقف ۸۰۰ هزار € (مسکونی بالای ۱۲۰ متر) یا ۲۵۰ هزار € در تغییر کاربری تجاری به مسکونی',
    goldenVisaBadge: '۸۰۰ هزار €',
    municipalityUrl: 'https://www.cityofathens.gr',
    municipalityDomain: 'cityofathens.gr',
    summary:
      'پایتخت سیاسی، اقتصادی و فناوری یونان با بزرگ‌ترین بازار کار بین‌المللی، فرودگاه مرکزی اروپا-آسیا، سه خط مترو و بزرگ‌ترین جامعه فارسی‌زبان مقیم یونان.',
    neighborhoods: [
      'گلیفادا و پالئو فالیرو (ساحلی و خانوادگی)',
      'هالاندری و ماروسی (شمال آرام و نزدیک شرکت‌های فناوری)',
      'پانکراتی و کوکاکی (مرکزی، دانشجویی و نزدیک مترو)',
      'پیرائوس (بندری با اجاره اقتصادی‌تر و متروی مستقیم)',
    ],
    universities: [
      'دانشگاه ملی و کاپودیستریان آتن (NKUA)',
      'دانشگاه فنی ملی آتن (NTUA)',
      'دانشگاه اقتصاد و بازرگانی آتن (AUEB)',
    ],
    transport: '۳ خط مترو، تراموای ساحلی، قطار حومه‌ای Proastiakos و اتوبوس‌های شبانه‌روزی (بلیط ماهانه ۲۷ €).',
    jobMarket: 'مرکز اصلی شرکت‌های فناوری، کشتیرانی، گردشگری، استارتاپ‌ها و مراکز خدمات بین‌المللی به زبان انگلیسی.',
    pros: [
      'بیشترین فرصت شغلی انگلیسی‌زبان و شبکه استارتاپی',
      'پروازهای مستقیم بین‌المللی و بهترین پوشش حمل‌ونقل ریلی',
      'تنوع بالای مدارس بین‌المللی و بیمارستان‌های تخصصی',
    ],
    cons: [
      'بالاترین نرخ اجاره مسکن در سراسر یونان',
      'ترافیک سنگین و شلوغی ادارات مهاجرت در مرکز شهر',
    ],
    bestFor: 'متخصصان، دیجیتال نومدها، کارآفرینان و خانواده‌های متقاضی مدارس بین‌المللی',
    image: IMAGES.heroAthens,
  },
  {
    id: 'thessaloniki',
    name: 'تسالونیکی (سالونیک)',
    greekName: 'Θεσσαλονίκη',
    regionFa: 'مقدونیه مرکزی',
    regionGr: 'Κεντρική Μακεδονία',
    categories: ['student', 'work', 'family'],
    population: '۱.۱ میلیون نفر',
    populationNum: 1100000,
    rent1Bed: '۴۵۰ تا ۶۸۰ €',
    rentMinNum: 450,
    monthlySingle: '۸۵۰ تا ۱,۱۵۰ €',
    monthlySingleNum: 850,
    monthlyFamily: '۱,۸۰۰ تا ۲,۴۰۰ €',
    sunnyDays: '۲۶۰ روز آفتابی',
    goldenVisaTier: 'سقف ۸۰۰ هزار € در منطقه شهری اصلی یا ۲۵۰ هزار € در پروژه‌های تغییر کاربری تجاری به مسکونی',
    goldenVisaBadge: '۸۰۰ هزار €',
    municipalityUrl: 'https://thessaloniki.gr',
    municipalityDomain: 'thessaloniki.gr',
    summary:
      'دومین شهر بزرگ یونان با هویت پرنشاط دانشجویی، خط ساحلی زیبا، متروی تازه افتتاح‌شده و هزینه‌های ۲۰ تا ۳۰ درصد کمتر نسبت به آتن.',
    neighborhoods: [
      'کالاماریا (ساحلی، نوساز و محبوب خانواده‌ها)',
      'تومبا و هاریلاو (مسکونی آرام با قیمت منطقی)',
      'آنو پولی و مرکز شهر (تاریخی و نزدیک دانشگاه ارسطو)',
      'پانوراما (حومه سبز و ویلایی)',
    ],
    universities: [
      'دانشگاه ارسطو تسالونیکی (AUTH — بزرگ‌ترین دانشگاه یونان)',
      'دانشگاه مقدونیه (UoM)',
      'دانشگاه بین‌المللی یونان (IHU)',
    ],
    transport: 'متروی جدید تسالونیکی (افتتاح ۲۰۲۴)، شبکه گسترده اتوبوس OASTH و فرودگاه بین‌المللی مقدونیه.',
    jobMarket: 'رشد سریع دفاتر فناوری (Pfizer، Cisco، Deloitte) در کنار بازرگانی شمال یونان و گردشگری.',
    pros: [
      'رسیدگی سریع‌تر پرونده‌های اقامت دانشجویی نسبت به آتن',
      'تعادل عالی بین کیفیت زندگی شهری و هزینه اجاره',
      'نزدیکی زمینی به هالکیدیکی و کشورهای بالکان',
    ],
    cons: [
      'بازار کار بین‌المللی کوچک‌تر از آتن',
      'زمستان‌های سردتر و رطوبت بالاتر نسبت به جنوب یونان',
    ],
    bestFor: 'دانشجویان، خانواده‌های اقتصادی، فریلنسرها و مهندسان نرم‌افزار',
    image: IMAGES.thessaloniki,
  },
  {
    id: 'heraklion',
    name: 'هراکلیون (جزیره کرت)',
    greekName: 'Ηράκλειο Κρήτης',
    regionFa: 'منطقه کرت',
    regionGr: 'Περιφέρεια Κρήτης',
    categories: ['coastal', 'family', 'student'],
    population: '۲۱۰ هزار نفر',
    populationNum: 210000,
    rent1Bed: '۴۸۰ تا ۷۰۰ €',
    rentMinNum: 480,
    monthlySingle: '۹۰۰ تا ۱,۲۰۰ €',
    monthlySingleNum: 900,
    monthlyFamily: '۱,۹۵۰ تا ۲,۵۰۰ €',
    sunnyDays: '۳۰۰+ روز آفتابی',
    goldenVisaTier: 'سقف ۴۰۰ هزار € (سایر مناطق پرتقاضا) یا ۲۵۰ هزار € در تغییر کاربری تجاری به مسکونی',
    goldenVisaBadge: '۴۰۰ هزار €',
    municipalityUrl: 'https://www.heraklion.gr',
    municipalityDomain: 'heraklion.gr',
    summary:
      'بزرگ‌ترین شهر جزیره کرت با اقتصاد فعال چهارفصل، مراکز پژوهشی برتر اروپا (FORTH)، آب‌وهوای بسیار ملایم و سبک زندگی مدیترانه‌ای آرام.',
    neighborhoods: [
      'آمومودارا و غازی (ساحلی با دسترسی سریع به مرکز)',
      'پورو و کاتسامباس (نزدیک خدمات شهری و فرودگاه)',
      'ووتس (آرام و نزدیک دانشگاه و بیمارستان دانشگاهی)',
    ],
    universities: [
      'دانشگاه کرت (University of Crete)',
      'دانشگاه مدیترانه یونان (HMU)',
      'بنیاد پژوهش و فناوری یونان (FORTH)',
    ],
    transport: 'فرودگاه بین‌المللی پررفت‌وآمد، کشتی‌های شبانه به بندر پیرائوس آتن و اتوبوس‌های بین‌شهری KTEL.',
    jobMarket: 'قوی در پژوهش علمی، کشاورزی صادراتی، هتلداری حرفه‌ای و دورکاری بین‌المللی.',
    pros: [
      'بیش از ۳۰۰ روز آفتابی و زمستان‌های بسیار ملایم',
      'اقتصاد پویا حتی خارج از فصل تابستان برخلاف جزایر کوچک',
      'امنیت بالا و مناسب برای اقامت تمکن مالی (FIP)',
    ],
    cons: [
      'نیاز به خودروی شخصی برای تردد راحت در سطح جزیره',
      'پیدا کردن خانه بلندمدت در فصل اوج توریسم کمی دشوارتر است',
    ],
    bestFor: 'اقامت تمکن مالی (FIP)، پژوهشگران، خانواده‌ها و بازنشستگان',
    image: IMAGES.goldenVisa,
  },
  {
    id: 'patras',
    name: 'پاتراس',
    greekName: 'Πάτρα',
    regionFa: 'یونان غربی',
    regionGr: 'Δυτική Ελλάδα',
    categories: ['student', 'coastal'],
    population: '۲۱۵ هزار نفر',
    populationNum: 215000,
    rent1Bed: '۳۶۰ تا ۵۲۰ €',
    rentMinNum: 360,
    monthlySingle: '۷۳۰ تا ۹۸۰ €',
    monthlySingleNum: 730,
    monthlyFamily: '۱,۵۵۰ تا ۲,۰۰۰ €',
    sunnyDays: '۲۷۵ روز آفتابی',
    goldenVisaTier: 'سقف ۴۰۰ هزار € (حداقل ۱۲۰ متر) یا ۲۵۰ هزار € در تغییر کاربری تجاری به مسکونی',
    goldenVisaBadge: '۴۰۰ / ۲۵۰ هزار €',
    municipalityUrl: 'https://www.e-patras.gr',
    municipalityDomain: 'e-patras.gr',
    summary:
      'سومین شهر بزرگ یونان و دروازه دریایی به ایتالیا؛ شهری دانشجویی، بسیار مقرون‌به‌صرفه و مشهور به دانشکده‌های مهندسی دانشگاه پاتراس.',
    neighborhoods: [
      'ریو (نزدیک پردیس دانشگاه پاتراس و پل معروف ریو-آنتیریو)',
      'مرکز پاتراس و میدان گئورگیو (دسترسی پیاده به همه امکانات)',
      'آگییا و زاولانی (آرام و اقتصادی)',
    ],
    universities: [
      'دانشگاه پاتراس (University of Patras — قطب مهندسی و فناوری)',
      'دانشگاه آزاد یونان (HOU)',
    ],
    transport: 'قطار حومه‌ای تا پردیس ریو، بزرگراه مستقیم ۲ ساعته به آتن و کشتی‌های روزانه به بنادر ایتالیا.',
    jobMarket: 'متمرکز بر صنعت بندری، لجستیک، آزمایشگاه‌های مهندسی و خدمات دانشجویی.',
    pros: [
      'جزو ارزان‌ترین شهرهای بزرگ یونان برای اجاره مسکن',
      'فاصله تنها دو ساعت با اتوبوس تا آتن',
      'جامعه بزرگ دانشجویی و فضای دوستانه',
    ],
    cons: [
      'بازار کار انگلیسی‌زبان محدودتر نسبت به آتن و تسالونیکی',
      'نداشتن فرودگاه بین‌المللی پرتردد در داخل شهر',
    ],
    bestFor: 'دانشجویان مهندسی، بودجه‌های اقتصادی و شروع کم‌هزینه در یونان',
    image: IMAGES.nomadWork,
  },
  {
    id: 'ioannina',
    name: 'یوانینا',
    greekName: 'Ιωάννινα',
    regionFa: 'اپیر (اپیروس)',
    regionGr: 'Περιφέρεια Ηπείρου',
    categories: ['student', 'family', 'work'],
    population: '۱۱۲ هزار نفر',
    populationNum: 112000,
    rent1Bed: '۳۵۰ تا ۵۰۰ €',
    rentMinNum: 350,
    monthlySingle: '۷۲۰ تا ۹۵۰ €',
    monthlySingleNum: 720,
    monthlyFamily: '۱,۵۰۰ تا ۱,۹۵۰ €',
    sunnyDays: '۲۴۰ روز آفتابی',
    goldenVisaTier: 'سقف ۴۰۰ هزار € یا ۲۵۰ هزار € در تغییر کاربری تجاری به مسکونی',
    goldenVisaBadge: '۴۰۰ / ۲۵۰ هزار €',
    municipalityUrl: 'https://www.ioannina.gr',
    municipalityDomain: 'ioannina.gr',
    summary:
      'شهر دانشگاهی زیبا در کنار دریاچه پامووتیدا در شمال‌غرب یونان که در سال‌های اخیر به قطب نوظهور شرکت‌های فناوری آلمانی و اروپایی تبدیل شده است.',
    neighborhoods: [
      'حاشیه دریاچه و قلعه قدیمی (زیبا و پیاده‌محور)',
      'آناتولی (محبوب دانشجویان و خانواده‌ها)',
      'کاتسیکاس (نزدیک به دانشگاه و بیمارستان)',
    ],
    universities: ['دانشگاه یوانینا (University of Ioannina — پزشکی و علوم پایه)'],
    transport: 'فرودگاه داخلی به آتن، بزرگراه‌های مدرن Egnatia و Ionia و اتوبوس‌های شهری.',
    jobMarket: 'حضور مراکز مهندسی شرکت‌های بین‌المللی (از جمله P&I و TeamViewer) در پارک فناوری یوانینا.',
    pros: [
      'هزینه زندگی بسیار پایین در کنار رشد واقعی شغل‌های فناوری',
      'طبیعت کوهستانی و دریاچه بدون گرمای طاقت‌فرسای تابستان آتن',
      'امنیت و آرامش فوق‌العاده برای زندگی خانوادگی',
    ],
    cons: [
      'بارندگی بیشتر در پاییز و زمستان نسبت به جنوب یونان',
      'فاصله حدود ۴.۵ ساعته زمینی تا آتن',
    ],
    bestFor: 'برنامه‌نویسان، دانشجویان پزشکی/علوم و خانواده‌های علاقه‌مند به آرامش و طبیعت',
    image: IMAGES.thessaloniki,
  },
  {
    id: 'rhodes',
    name: 'رودس',
    greekName: 'Ρόδος',
    regionFa: 'اژه جنوبی',
    regionGr: 'Νότιο Αιγαίο',
    categories: ['coastal', 'family'],
    population: '۱۲۵ هزار نفر',
    populationNum: 125000,
    rent1Bed: '۴۷۰ تا ۶۸۰ €',
    rentMinNum: 470,
    monthlySingle: '۸۸۰ تا ۱,۱۸۰ €',
    monthlySingleNum: 880,
    monthlyFamily: '۱,۸۵۰ تا ۲,۴۵۰ €',
    sunnyDays: '۳۱۰ روز آفتابی',
    goldenVisaTier: 'سقف ۸۰۰ هزار € در جزیره (جمعیت بالای ۳,۱۰۰ نفر طبق قانون ۵۱۰۰) یا ۲۵۰ هزار € تغییر کاربری',
    goldenVisaBadge: '۸۰۰ هزار €',
    municipalityUrl: 'https://www.rhodes.gr',
    municipalityDomain: 'rhodes.gr',
    summary:
      'آفتابی‌ترین جزیره بزرگ یونان در دریای اژه با میراث جهانی یونسکو، زیرساخت کامل شهری، بیمارستان مدرن و فرصت‌های شغلی فصلی گردشگری.',
    neighborhoods: [
      'شهر جدید رودس (نزدیک سواحل، کافه‌ها و ادارات)',
      'ایالیسوس و ایکسیا (مسکونی آرام و ساحلی در غرب جزیره)',
      'کالیثیا (مدرن و خانوادگی)',
    ],
    universities: ['پردیس علوم انسانی دانشگاه اژه (University of the Aegean)'],
    transport: 'فرودگاه بین‌المللی Diagoras با پروازهای متعدد اروپایی و خطوط دریایی به آتن و جزایر.',
    jobMarket: 'توریسم لوکس، مدیریت هتل، خدمات دریایی و دورکاری با اینترنت فیبر نوری در مرکز شهر.',
    pros: [
      'بیشترین ساعات آفتابی در اروپا (بیش از ۳۰۰ روز در سال)',
      'زیرساخت کامل بانکی، درمانی و خرید در تمام طول سال',
      'مناسب برای دیجیتال نومدها و صاحبان درآمد ارزی',
    ],
    cons: [
      'رکود نسبی بازار کار حضوری از آبان تا فروردین',
      'وابستگی به پرواز یا کشتی برای سفر به سرزمین اصلی',
    ],
    bestFor: 'دیجیتال نومدها، متقاضیان FIP و متخصصان صنعت هتلداری و گردشگری',
    image: IMAGES.goldenVisa,
  },
  {
    id: 'larissa',
    name: 'لاریسا',
    greekName: 'Λάρισα',
    regionFa: 'تسالی',
    regionGr: 'Περιφέρεια Θεσσαλίας',
    categories: ['student', 'family'],
    population: '۱۶۵ هزار نفر',
    populationNum: 165000,
    rent1Bed: '۳۶۰ تا ۵۰۰ €',
    rentMinNum: 360,
    monthlySingle: '۷۵۰ تا ۹۸۰ €',
    monthlySingleNum: 750,
    monthlyFamily: '۱,۵۵۰ تا ۲,۰۵۰ €',
    sunnyDays: '۲۶۵ روز آفتابی',
    goldenVisaTier: 'سقف ۴۰۰ هزار € یا ۲۵۰ هزار € در پروژه‌های تغییر کاربری تجاری به مسکونی',
    goldenVisaBadge: '۴۰۰ / ۲۵۰ هزار €',
    municipalityUrl: 'https://www.larissa-dimos.gr',
    municipalityDomain: 'larissa-dimos.gr',
    summary:
      'قلب جغرافیایی سرزمین اصلی یونان میان آتن و تسالونیکی؛ شهری تخت، دوچرخه‌پسند، مقرون‌به‌صرفه با اتصال ریلی سریع به هر دو کلان‌شهر اصلی.',
    neighborhoods: [
      'مرکز شهر و اطراف میدان مرکزی (زنده و پیاده‌محور)',
      'نئاپولی (نوساز، خلوت و مناسب خانواده‌ها)',
      'فیلیپوپولی (دسترسی عالی به امکانات شهری)',
    ],
    universities: ['دانشکده پزشکی و علوم سلامت دانشگاه تسالی (University of Thessaly)'],
    transport: 'ایستگاه قطار اصلی خط آتن–تسالونیکی و بزرگراه سراسری (۱.۵ ساعت تا تسالونیکی).',
    jobMarket: 'تجارت منطقه‌ای، صنایع غذایی، کشاورزی مدرن و خدمات پزشکی.',
    pros: [
      'اجاره‌بها و مخارج روزمره بسیار پایین‌تر از آتن',
      'شهر هموار و مناسب پیاده‌روی و دوچرخه‌سواری',
      'دسترسی آسان به هر دو شهر آتن و تسالونیکی',
    ],
    cons: [
      'تابستان‌های بسیار گرم در دشت تسالی',
      'نداشتن ساحل مستقیم در داخل شهر (حدود ۴۵ دقیقه تا دریا)',
    ],
    bestFor: 'خانواده‌های اقتصادی، دانشجویان پزشکی و کارآفرینان صنایع غذایی',
    image: IMAGES.nomadWork,
  },
  {
    id: 'chania',
    name: 'خانیا (غرب کرت)',
    greekName: 'Χανιά',
    regionFa: 'منطقه کرت',
    regionGr: 'Περιφέρεια Κρήτης',
    categories: ['coastal', 'family', 'student'],
    population: '۱۱۰ هزار نفر',
    populationNum: 110000,
    rent1Bed: '۴۸۰ تا ۷۲۰ €',
    rentMinNum: 480,
    monthlySingle: '۹۰۰ تا ۱,۲۲۰ €',
    monthlySingleNum: 900,
    monthlyFamily: '۱,۹۰۰ تا ۲,۵۵۰ €',
    sunnyDays: '۳۰۰ روز آفتابی',
    goldenVisaTier: 'سقف ۴۰۰ هزار € یا ۲۵۰ هزار € در تغییر کاربری تجاری به مسکونی',
    goldenVisaBadge: '۴۰۰ هزار €',
    municipalityUrl: 'https://www.chania.gr',
    municipalityDomain: 'chania.gr',
    summary:
      'یکی از زیباترین شهرهای بندری مدیترانه با معماری ونیزی، دانشگاه پلی‌تکنیک معتبر کرت و جامعه رو‌به‌رشد دورکاران اروپایی.',
    neighborhoods: [
      'خالپا (تاریخی، آرام و مشرف به دریا)',
      'نئا خورا (ساحلی و پیاده تا بندر ونیزی)',
      'کونوپیدیانا (نزدیک به دانشگاه پلی‌تکنیک کرت)',
    ],
    universities: ['دانشگاه فنی کرت (Technical University of Crete — TUC)'],
    transport: 'فرودگاه بین‌المللی خانیا (CHQ)، بندر سودا (کشتی به آتن) و خطوط اتوبوس منطقه‌ای.',
    jobMarket: 'فناوری دانشگاهی، گردشگری باکیفیت و فضای کار اشتراکی برای دیجیتال نومدها.',
    pros: [
      'کیفیت زندگی و زیبایی بصری استثنایی در طول سال',
      'وجود دانشگاه فنی معتبر با برنامه‌های انگلیسی',
      'جمعیت بین‌المللی فعال در فصل بهار تا پاییز',
    ],
    cons: [
      'افزایش اجاره در ماه‌های تابستان به‌دلیل اجاره کوتاه‌مدت',
      'کوچک‌تر بودن بازار کار محلی نسبت به هراکلیون و آتن',
    ],
    bestFor: 'دیجیتال نومدها، متقاضیان اقامت FIP و دانشجویان مهندسی پلی‌تکنیک',
    image: IMAGES.heroAthens,
  },
];

const ADMINISTRATIVE_REGIONS = [
  { fa: 'آتیکا', gr: 'Αττική', capital: 'آتن', note: 'مرکز سیاسی، اقتصادی و سقف ۸۰۰ هزار € گلدن ویزا' },
  { fa: 'مقدونیه مرکزی', gr: 'Κεντρική Μακεδονία', capital: 'تسالونیکی', note: 'قطب دوم اقتصاد و بزرگ‌ترین شهر دانشجویی' },
  { fa: 'کرت', gr: 'Κρήτη', capital: 'هراکلیون', note: 'بزرگ‌ترین جزیره یونان با اقتصاد فعال چهارفصل' },
  { fa: 'یونان غربی', gr: 'Δυτική Ελλάδα', capital: 'پاتراس', note: 'دروازه دریایی به ایتالیا و قطب مهندسی' },
  { fa: 'تسالی', gr: 'Θεσσαλία', capital: 'لاریسا', note: 'قلب کشاورزی و اتصال ریلی شمال به جنوب' },
  { fa: 'اژه جنوبی', gr: 'Νότιο Αιγαίο', capital: 'سایروس / رودس', note: 'جزایر سیکلاد و دودکانیز (رودس، سانتورینی، میکونوس)' },
  { fa: 'اپیر (اپیروس)', gr: 'Ήπειρος', capital: 'یوانینا', note: 'شمال‌غرب کوهستانی و پارک فناوری یوانینا' },
  { fa: 'پلوپونز', gr: 'Πελοπόννησος', capital: 'تریپولی', note: 'شهرهای آرام مثل کالاماتا و نافپلیو با هزینه اقتصادی' },
  { fa: 'یونان مرکزی', gr: 'Στερεά Ελλάδα', capital: 'لامیا', note: 'نزدیک به آتیکا شامل جزیره اویا (Evia)' },
  { fa: 'مقدونیه شرقی و تراکیه', gr: 'Ανατολική Μακεδονία & Θράκη', capital: 'کوموتینی', note: 'استان مرزی با کاوالا و الکساندروپولی' },
  { fa: 'مقدونیه غربی', gr: 'Δυτική Μακεδονία', capital: 'کوزانی', note: 'کوهستانی و کم‌هزینه در شمال‌غرب یونان' },
  { fa: 'جزایر ایونی', gr: 'Ιόνια Νησιά', capital: 'کورفو', note: 'کورفو، زاکینتوس و کفالونیا در غرب یونان' },
  { fa: 'اژه شمالی', gr: 'Βόρειο Αιγαίο', capital: 'میتیلینی', note: 'جزایر لسبوس، خیوس و ساموس' },
];

const CITIES_FAQS = [
  {
    q: 'برای شروع زندگی در یونان با بودجه محدود کدام شهر منطقی‌تر است؟',
    a: 'اگر به کار حضوری در شرکت‌های بین‌المللی وابسته نیستید (مثلاً دانشجو یا دورکار هستید)، تسالونیکی، پاتراس، یوانینا و لاریسا حدود ۲۵ تا ۴۰ درصد هزینه اجاره کمتری نسبت به آتن دارند و ثبت پرونده‌های اداری آن‌ها نیز معمولاً خلوت‌تر است.',
  },
  {
    q: 'تفاوت شهرهای یونان در قانون جدید گلدن ویزا (۵۱۰۰/۲۰۲۴) چیست؟',
    a: 'در کل منطقه آتیکا، تسالونیکی و جزایر با جمعیت بالای ۳,۱۰۰ نفر (مانند رودس، میکونوس و سانتورینی) سقف خرید ملک مسکونی ۸۰۰ هزار یورو است؛ در سایر مناطق سرزمین اصلی ۴۰۰ هزار یورو و در پروژه‌های تغییر کاربری تجاری به مسکونی یا بازسازی بناهای تاریخی، سقف در تمام شهرها ۲۵۰ هزار یورو باقی مانده است.',
  },
  {
    q: 'برای پیدا کردن کار به زبان انگلیسی کدام شهرهای یونان شانس بیشتری دارند؟',
    a: 'آتن با اختلاف بیشترین فرصت شغلی انگلیسی‌زبان را در حوزه‌های فناوری، پشتیبانی بین‌المللی، کشتیرانی و مالی دارد. پس از آن تسالونیکی (دفاتر فناوری بین‌المللی) و یوانینا (شرکت‌های نرم‌افزاری) گزینه‌های قابل بررسی هستند.',
  },
  {
    q: 'آیا کد مالیاتی AFM و کارت اقامت در همه ۱۳ منطقه یونان قوانین یکسانی دارد؟',
    a: 'قانون ملی مهاجرت (۵۰۳۸/۲۰۲۳) و مالیات (AADE) در تمام ۱۳ منطقه اداری و ۳۲۵ شهرداری یونان یکسان است، اما سرعت بررسی پرونده‌ها، نوبت‌دهی اداره مهاجرت (DAM) و بازار اجاره مسکن در هر منطقه و شهرداری تفاوت محسوسی دارد.',
  },
];

export function CitiesPage({
  onBackHome,
  onSelectToolkitTab,
  onOpenPillar,
  onOpenContact,
}: {
  onBackHome: () => void;
  onSelectToolkitTab: (tab: ToolkitTab) => void;
  onOpenPillar: (slug: string) => void;
  onOpenContact: () => void;
}) {
  const [category, setCategory] = useState<CityCategory>('all');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<'population' | 'cheapest'>('population');
  const [selectedCityId, setSelectedCityId] = useState<string>('athens');
  const [compareA, setCompareA] = useState<string>('athens');
  const [compareB, setCompareB] = useState<string>('thessaloniki');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // SEO Title, Meta Description & Schema.org Injection (CollectionPage + BreadcrumbList + FAQPage)
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const prevTitle = document.title;
    const pageTitle = 'شهرهای یونان برای زندگی، تحصیل و اقامت | مقایسه هزینه و شرایط — یونان‌نشین';
    const pageDesc =
      'مقایسه کامل شهرهای یونان (آتن، تسالونیکی، هراکلیون کرت، پاتراس، یوانینا، رودس، لاریسا و خانیا) از نظر هزینه زندگی، اجاره مسکن، دانشگاه‌ها، گلدن ویزا و ۱۳ منطقه اداری یونان.';
    document.title = pageTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') ?? '';
    if (metaDesc) metaDesc.setAttribute('content', pageDesc);

    const origin = window.location.origin;
    const pageUrl = `${origin}${getStaticPagePath('cities')}`;

    const schemas = [
      {
        id: 'cities-schema-collection',
        data: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: pageTitle,
          description: pageDesc,
          url: pageUrl,
          inLanguage: 'fa-IR',
          dateModified: '2026-04-01',
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: RICH_CITIES.length,
            itemListElement: RICH_CITIES.map((c, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: `${c.name} (${c.greekName})`,
              description: c.summary,
            })),
          },
        },
      },
      {
        id: 'cities-schema-breadcrumb',
        data: {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'خانه', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'شهرهای یونان', item: pageUrl },
          ],
        },
      },
      {
        id: 'cities-schema-faq',
        data: {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: CITIES_FAQS.map((f) => ({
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
      schemas.forEach(({ id }) => document.getElementById(id)?.remove());
    };
  }, []);

  const filteredCities = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = RICH_CITIES.filter((c) => {
      const catOk = category === 'all' || c.categories.includes(category);
      if (!catOk) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.greekName.toLowerCase().includes(q) ||
        c.regionFa.toLowerCase().includes(q) ||
        c.bestFor.toLowerCase().includes(q) ||
        c.neighborhoods.some((n) => n.toLowerCase().includes(q))
      );
    });
    return [...list].sort((a, b) =>
      sortBy === 'cheapest'
        ? a.monthlySingleNum - b.monthlySingleNum
        : b.populationNum - a.populationNum
    );
  }, [category, query, sortBy]);

  const activeCity =
    RICH_CITIES.find((c) => c.id === selectedCityId) ?? RICH_CITIES[0];
  const cityA = RICH_CITIES.find((c) => c.id === compareA) ?? RICH_CITIES[0];
  const cityB = RICH_CITIES.find((c) => c.id === compareB) ?? RICH_CITIES[1];

  const categoryTabs: Array<{ id: CityCategory; label: string }> = [
    { id: 'all', label: 'همه شهرها (۸)' },
    { id: 'work', label: 'کار و فناوری' },
    { id: 'student', label: 'دانشجویی و اقتصادی' },
    { id: 'family', label: 'خانوادگی و آرام' },
    { id: 'coastal', label: 'ساحلی و جزیره‌ای' },
  ];

  return (
    <div className="bg-white dark:bg-greek-darkBg min-h-screen">
      {/* 1. Editorial Page Header */}
      <section className="bg-gradient-to-b from-[#F5FAFE] to-white dark:from-[#0B1B2B] dark:to-greek-darkBg border-b border-[#D6E4F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-14">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A6B7B] dark:text-slate-400 mb-5">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1 hover:text-greek-blue dark:hover:text-greek-darkAccent transition-colors font-semibold"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>خانه</span>
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-greek-navy dark:text-white">شهرهای یونان</span>
            <span aria-hidden="true">·</span>
            <span>پوشش ۱۳ منطقه اداری و ۳۲۵ شهرداری</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-2">
                راهنمای انتخاب محل سکونت در یونان · به‌روزرسانی ۱۴۰۵ / ۲۰۲۶
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-greek-navy dark:text-white leading-[1.35] mb-4 max-w-2xl">
                کدام شهر یونان برای زندگی، تحصیل یا اقامت شما مناسب‌تر است؟
              </h1>
              <p className="text-sm sm:text-base text-[#5A6B7B] dark:text-slate-300 leading-8 max-w-2xl mb-6">
                انتخاب شهر در یونان مستقیماً بر هزینه اجاره، سرعت صدور کارت اقامت در اداره مهاجرت
                منطقه‌ای، بازار کار و حتی سقف خرید ملک گلدن ویزا اثر می‌گذارد. در این صفحه ۸ شهر
                کلیدی یونان را با داده‌های واقعی هزینه، محله‌ها، دانشگاه‌ها و لینک رسمی شهرداری‌ها
                مقایسه کنید.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#city-comparator"
                  className="px-5 py-3 rounded-xl bg-greek-blue hover:bg-greek-navy text-white text-sm font-bold transition-colors whitespace-nowrap shrink-0"
                >
                  مقایسه رودرروی ۲ شهر
                </a>
                <button
                  type="button"
                  onClick={() => onSelectToolkitTab('cost')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-greek-blue text-greek-blue dark:text-greek-darkAccent dark:border-greek-darkAccent hover:bg-greek-blue hover:text-white text-sm font-bold transition-colors whitespace-nowrap shrink-0"
                >
                  <Calculator className="w-4 h-4" />
                  <span>محاسبه‌گر دقیق هزینه زندگی</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative h-full min-h-[250px] lg:min-h-[340px] rounded-2xl overflow-hidden border border-[#D6E4F0] dark:border-slate-800">
                <SafeImage
                  src={IMAGES.thessaloniki}
                  alt="نمای ساحلی شهرهای یونان و سبک زندگی مدیترانه‌ای"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-greek-navy/80 via-greek-navy/20 to-transparent" />
                <div className="absolute bottom-4 inset-x-4 text-white">
                  <p className="text-xs text-blue-200 mb-1">ساختار کشوری جمهوری یونان</p>
                  <p className="text-sm font-bold leading-6">
                    ۱۳ منطقه اداری (Περιφέρειες) · ۳۲۵ شهرداری (Δήμοι) · ۲۲۷ جزیره مسکونی
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column Quick Stats Bar */}
      <section className="border-b border-[#D6E4F0] dark:border-slate-800 bg-white dark:bg-greek-darkBg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x lg:divide-x-reverse divide-[#D6E4F0] dark:divide-slate-800">
          {[
            { num: '۸ شهر کلیدی', label: 'تحلیل محله، اجاره و بازار کار' },
            { num: '۳۵۰ تا ۹۵۰ €', label: 'بازه اجاره ماهانه آپارتمان یک‌خوابه' },
            { num: '۲۵۰ تا ۸۰۰ هزار €', label: 'سقف‌های منطقه‌ای گلدن ویزا ۵۱۰۰' },
            { num: '۱۳ منطقه اداری', label: 'ارجاع مستقیم به پورتال شهرداری‌ها' },
          ].map((stat) => (
            <div key={stat.label} className="px-4 py-3">
              <p className="text-xl sm:text-2xl font-black text-greek-navy dark:text-white tabular-nums">
                {stat.num}
              </p>
              <p className="text-xs text-[#5A6B7B] dark:text-slate-400 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Interactive Filter + 8 City Cards Grid + Detailed Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-1.5">
              اطلس شهری یونان‌نشین
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-greek-navy dark:text-white">
              بررسی تخصصی ۸ شهر برتر یونان برای ایرانیان
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="جستجوی شهر، منطقه یا محله..."
                className="w-56 sm:w-64 rounded-xl border border-[#D6E4F0] dark:border-slate-700 bg-slate-50 dark:bg-greek-darkCard pr-9 pl-3 py-2 text-xs text-slate-900 dark:text-white focus:border-greek-blue focus:outline-none"
              />
            </div>

            <select
              aria-label="مرتب‌سازی شهرها"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'population' | 'cheapest')}
              className="rounded-xl border border-[#D6E4F0] dark:border-slate-700 bg-slate-50 dark:bg-greek-darkCard px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100"
            >
              <option value="population">مرتب‌سازی: بیشترین جمعیت</option>
              <option value="cheapest">مرتب‌سازی: کمترین هزینه زندگی</option>
            </select>
          </div>
        </div>

        {/* Category Filter Segmented Controls */}
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-slate-100 dark:bg-greek-darkCard w-fit mb-8">
          {categoryTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategory(tab.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                category === tab.id
                  ? 'bg-greek-blue text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-greek-navy dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {filteredCities.length === 0 ? (
          <div className="rounded-2xl border border-[#D6E4F0] dark:border-slate-800 p-10 text-center">
            <p className="text-sm font-bold text-greek-navy dark:text-white mb-2">
              شهری با این فیلتر پیدا نشد.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setQuery('');
              }}
              className="text-xs font-bold text-greek-blue dark:text-greek-darkAccent hover:underline"
            >
              نمایش همه ۸ شهر یونان
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {filteredCities.map((city) => {
              const isSelected = city.id === activeCity.id;
              return (
                <article
                  key={city.id}
                  className={`rounded-2xl border transition-all flex flex-col justify-between overflow-hidden bg-white dark:bg-greek-darkCard ${
                    isSelected
                      ? 'border-greek-blue ring-2 ring-greek-blue/20'
                      : 'border-[#D6E4F0] dark:border-slate-800 hover:border-greek-blue/50'
                  }`}
                >
                  <div>
                    <div className="relative h-36 overflow-hidden">
                      <SafeImage
                        src={city.image}
                        alt={`نمایی از شهر ${city.name}`}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-greek-navy/85 via-greek-navy/25 to-transparent" />
                      <div className="absolute bottom-3 inset-x-3 text-white">
                        <p className="text-[11px] font-mono text-blue-200" dir="ltr">
                          {city.greekName}
                        </p>
                        <h3 className="text-base font-extrabold leading-snug">{city.name}</h3>
                      </div>
                    </div>

                    <div className="p-4 space-y-3">
                      <div className="flex items-center justify-between text-[11px] text-[#5A6B7B] dark:text-slate-400">
                        <span>{city.regionFa}</span>
                        <span>{city.sunnyDays}</span>
                      </div>

                      <p className="text-xs leading-6 text-slate-600 dark:text-slate-300 line-clamp-3">
                        {city.summary}
                      </p>

                      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="text-[#5A6B7B] dark:text-slate-400">اجاره یک‌خوابه:</span>
                          <span className="font-bold text-greek-navy dark:text-white tabular-nums" dir="ltr">
                            {city.rent1Bed}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[#5A6B7B] dark:text-slate-400">هزینه مجرد:</span>
                          <span className="font-bold text-greek-blue dark:text-greek-darkAccent tabular-nums" dir="ltr">
                            {city.monthlySingle}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[#5A6B7B] dark:text-slate-400">گلدن ویزا:</span>
                          <span className="font-bold text-slate-800 dark:text-slate-200 tabular-nums">
                            {city.goldenVisaBadge}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="px-4 pb-4 pt-1 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCityId(city.id);
                        document
                          .getElementById('city-spotlight')
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-colors ${
                        isSelected
                          ? 'bg-greek-blue text-white'
                          : 'bg-greek-light dark:bg-greek-darkBg text-greek-navy dark:text-white hover:bg-greek-blue hover:text-white'
                      }`}
                    >
                      {isSelected ? 'در حال مشاهده پرونده' : 'مشاهده جزئیات کامل'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Active City Deep-Dive Spotlight */}
        <div
          id="city-spotlight"
          className="scroll-mt-24 rounded-2xl border border-[#D6E4F0] dark:border-slate-800 bg-[#F8FBFE] dark:bg-greek-darkCard p-6 sm:p-8"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#D6E4F0] dark:border-slate-800">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A6B7B] dark:text-slate-400 mb-1.5">
                <span className="font-bold text-greek-blue dark:text-greek-darkAccent">
                  پرونده تخصصی شهر منتخب
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeCity.regionFa}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono" dir="ltr">
                  {activeCity.regionGr}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-greek-navy dark:text-white">
                {activeCity.name}{' '}
                <span className="text-base font-mono font-medium text-[#5A6B7B] dark:text-slate-400" dir="ltr">
                  ({activeCity.greekName})
                </span>
              </h3>
            </div>

            <a
              href={activeCity.municipalityUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#D6E4F0] dark:border-slate-700 bg-white dark:bg-greek-darkBg text-xs font-bold text-greek-navy dark:text-white hover:border-greek-blue transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>پورتال رسمی شهرداری ({activeCity.municipalityDomain})</span>
              <ExternalLink className="w-3.5 h-3.5 text-greek-blue dark:text-greek-darkAccent" />
            </a>
          </div>

          {/* 4 Key Metrics Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 py-6 border-b border-[#D6E4F0] dark:border-slate-800 text-xs">
            <div>
              <span className="text-[#5A6B7B] dark:text-slate-400 flex items-center gap-1.5 mb-1">
                <Users className="w-3.5 h-3.5 text-greek-blue dark:text-greek-darkAccent" />
                جمعیت کلان‌شهر
              </span>
              <strong className="text-base font-extrabold text-greek-navy dark:text-white">
                {activeCity.population}
              </strong>
            </div>
            <div>
              <span className="text-[#5A6B7B] dark:text-slate-400 flex items-center gap-1.5 mb-1">
                <Building2 className="w-3.5 h-3.5 text-greek-blue dark:text-greek-darkAccent" />
                اجاره یک‌خوابه ماهانه
              </span>
              <strong className="text-base font-extrabold text-greek-navy dark:text-white tabular-nums" dir="ltr">
                {activeCity.rent1Bed}
              </strong>
            </div>
            <div>
              <span className="text-[#5A6B7B] dark:text-slate-400 flex items-center gap-1.5 mb-1">
                <Compass className="w-3.5 h-3.5 text-greek-blue dark:text-greek-darkAccent" />
                هزینه ماهانه خانواده
              </span>
              <strong className="text-base font-extrabold text-greek-blue dark:text-greek-darkAccent tabular-nums" dir="ltr">
                {activeCity.monthlyFamily}
              </strong>
            </div>
            <div>
              <span className="text-[#5A6B7B] dark:text-slate-400 flex items-center gap-1.5 mb-1">
                <Sun className="w-3.5 h-3.5 text-greek-blue dark:text-greek-darkAccent" />
                اقلیم و آفتاب
              </span>
              <strong className="text-base font-extrabold text-greek-navy dark:text-white">
                {activeCity.sunnyDays}
              </strong>
            </div>
          </div>

          {/* Deep Dive 2-Column Details */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h4 className="text-sm font-extrabold text-greek-navy dark:text-white mb-2 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-greek-blue dark:text-greek-darkAccent" />
                  <span>محله‌های پیشنهادی برای سکونت</span>
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 dark:text-slate-300">
                  {activeCity.neighborhoods.map((hood) => (
                    <li
                      key={hood}
                      className="px-3 py-2 rounded-lg bg-white dark:bg-greek-darkBg border border-[#D6E4F0]/80 dark:border-slate-800"
                    >
                      {hood}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <h4 className="text-sm font-extrabold text-greek-navy dark:text-white mb-2 flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-greek-blue dark:text-greek-darkAccent" />
                    <span>دانشگاه‌ها و مراکز علمی</span>
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 leading-6">
                    {activeCity.universities.map((u) => (
                      <li key={u}>• {u}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-extrabold text-greek-navy dark:text-white mb-2 flex items-center gap-2">
                    <Train className="w-4 h-4 text-greek-blue dark:text-greek-darkAccent" />
                    <span>حمل‌ونقل و دسترسی</span>
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-6">
                    {activeCity.transport}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white dark:bg-greek-darkBg border border-[#D6E4F0] dark:border-slate-800 space-y-2 text-xs">
                <p className="text-slate-700 dark:text-slate-200 leading-6">
                  <strong className="text-greek-navy dark:text-white">بازار کار: </strong>
                  {activeCity.jobMarket}
                </p>
                <p className="text-slate-700 dark:text-slate-200 leading-6">
                  <strong className="text-greek-navy dark:text-white">وضعیت گلدن ویزا: </strong>
                  {activeCity.goldenVisaTier}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="p-5 rounded-xl bg-white dark:bg-greek-darkBg border border-[#D6E4F0] dark:border-slate-800">
                <h4 className="text-sm font-extrabold text-greek-navy dark:text-white mb-3">
                  مزایا و چالش‌های واقعی زندگی در {activeCity.name}
                </h4>
                <div className="space-y-2 mb-4">
                  {activeCity.pros.map((pro) => (
                    <p
                      key={pro}
                      className="text-xs text-slate-700 dark:text-slate-200 flex items-start gap-2 leading-6"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" />
                      <span>{pro}</span>
                    </p>
                  ))}
                </div>
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                  <p className="text-[11px] font-bold text-[#5A6B7B] dark:text-slate-400">
                    نکاتی که پیش از انتخاب باید بدانید:
                  </p>
                  {activeCity.cons.map((con) => (
                    <p key={con} className="text-xs text-slate-600 dark:text-slate-300 leading-6">
                      — {con}
                    </p>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-greek-navy text-white space-y-3">
                <p className="text-xs text-blue-200">مناسب‌ترین انتخاب برای:</p>
                <p className="text-sm font-bold leading-7">{activeCity.bestFor}</p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onSelectToolkitTab('cost')}
                    className="px-3.5 py-2 rounded-lg bg-white text-greek-navy text-xs font-bold hover:bg-greek-light transition-colors"
                  >
                    محاسبه بودجه این شهر
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenPillar('immigration-costs')}
                    className="px-3.5 py-2 rounded-lg border border-white/40 text-white text-xs font-semibold hover:bg-white/10 transition-colors"
                  >
                    راهنمای هزینه‌های یونان
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Side-by-Side City Comparator */}
      <section
        id="city-comparator"
        className="bg-greek-light/60 dark:bg-greek-darkCard/40 border-y border-[#D6E4F0] dark:border-slate-800 py-14 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-1.5 flex items-center gap-1.5">
                <Scale className="w-4 h-4" />
                <span>ابزار مقایسه مستقیم</span>
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-greek-navy dark:text-white">
                مقایسه رودرروی دو شهر یونان
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="text-xs flex items-center gap-2">
                <span className="font-bold text-slate-600 dark:text-slate-300">شهر اول:</span>
                <select
                  value={compareA}
                  onChange={(e) => setCompareA(e.target.value)}
                  className="rounded-xl border border-[#D6E4F0] dark:border-slate-700 bg-white dark:bg-greek-darkCard px-3 py-2 text-xs font-bold text-greek-navy dark:text-white"
                >
                  {RICH_CITIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="text-xs flex items-center gap-2">
                <span className="font-bold text-slate-600 dark:text-slate-300">شهر دوم:</span>
                <select
                  value={compareB}
                  onChange={(e) => setCompareB(e.target.value)}
                  className="rounded-xl border border-[#D6E4F0] dark:border-slate-700 bg-white dark:bg-greek-darkCard px-3 py-2 text-xs font-bold text-greek-navy dark:text-white"
                >
                  {RICH_CITIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#D6E4F0] dark:border-slate-800 bg-white dark:bg-greek-darkCard">
            <table className="w-full text-right text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-greek-navy text-white">
                  <th className="py-3.5 px-4 font-bold w-1/4">معیار مقایسه</th>
                  <th className="py-3.5 px-4 font-extrabold w-[37.5%]">{cityA.name}</th>
                  <th className="py-3.5 px-4 font-extrabold w-[37.5%]">{cityB.name}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {[
                  { label: 'منطقه اداری (Περιφέρεια)', a: cityA.regionFa, b: cityB.regionFa },
                  { label: 'جمعیت کلان‌شهر', a: cityA.population, b: cityB.population },
                  { label: 'اجاره یک‌خوابه ماهانه', a: cityA.rent1Bed, b: cityB.rent1Bed, ltr: true },
                  { label: 'هزینه زندگی مجرد (ماهانه)', a: cityA.monthlySingle, b: cityB.monthlySingle, ltr: true },
                  { label: 'هزینه زندگی خانواده (ماهانه)', a: cityA.monthlyFamily, b: cityB.monthlyFamily, ltr: true },
                  { label: 'سقف گلدن ویزا', a: cityA.goldenVisaTier, b: cityB.goldenVisaTier },
                  { label: 'اقلیم و روزهای آفتابی', a: cityA.sunnyDays, b: cityB.sunnyDays },
                  { label: 'بازار کار', a: cityA.jobMarket, b: cityB.jobMarket },
                  { label: 'مناسب‌تر برای', a: cityA.bestFor, b: cityB.bestFor },
                ].map((row) => (
                  <tr key={row.label} className="hover:bg-slate-50/70 dark:hover:bg-greek-darkBg/50">
                    <td className="py-3.5 px-4 font-bold text-greek-navy dark:text-white bg-slate-50/60 dark:bg-greek-darkBg/40">
                      {row.label}
                    </td>
                    <td className="py-3.5 px-4 text-slate-700 dark:text-slate-200 leading-6">
                      <span dir={row.ltr ? 'ltr' : 'rtl'} className={row.ltr ? 'tabular-nums font-bold inline-block' : ''}>
                        {row.a}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-700 dark:text-slate-200 leading-6">
                      <span dir={row.ltr ? 'ltr' : 'rtl'} className={row.ltr ? 'tabular-nums font-bold inline-block' : ''}>
                        {row.b}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. Interactive Map + 13 Administrative Regions Reference */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive SVG Map */}
          <div className="lg:col-span-5 bg-white dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800 rounded-2xl p-5">
            <h3 className="text-base font-extrabold text-greek-navy dark:text-white mb-1">
              موقعیت جغرافیایی شهرهای اصلی روی نقشه یونان
            </h3>
            <p className="text-xs text-[#5A6B7B] dark:text-slate-400 mb-4">
              روی هر شهر کلیک کنید تا پرونده کامل آن در بخش بالا انتخاب شود.
            </p>
            <div className="relative aspect-[4/3] rounded-xl bg-gradient-to-br from-[#EAF3FB] to-[#CFE6FA] dark:from-[#081523] dark:to-[#112F4E] overflow-hidden border border-greek-blue/15">
              <svg viewBox="0 0 400 320" className="w-full h-full">
                <path
                  d="M92,38 L155,34 L218,30 L248,45 L220,76 L195,78 L182,115 L208,148 L225,175 L198,192 L175,180 L158,204 L168,236 L138,246 L116,222 L124,185 L108,162 L92,126 L84,82 Z"
                  className="fill-white dark:fill-[#1A436E] stroke-greek-blue/35"
                  strokeWidth="2"
                />
                <path
                  d="M198,124 L232,162 L222,172 L188,134 Z"
                  className="fill-white dark:fill-[#1A436E] stroke-greek-blue/30"
                  strokeWidth="1.5"
                />
                <circle cx="272" cy="198" r="7" className="fill-white dark:fill-[#1A436E] stroke-greek-blue/30" />
                <circle cx="280" cy="248" r="8" className="fill-white dark:fill-[#1A436E] stroke-greek-blue/30" />
                <path
                  d="M188,280 L306,274 L302,296 L184,295 Z"
                  className="fill-white dark:fill-[#1A436E] stroke-greek-blue/35"
                  strokeWidth="2"
                />
              </svg>

              {GREECE_CITIES.map((city) => {
                const isMapActive = city.id === activeCity.id;
                return (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => {
                      if (RICH_CITIES.some((r) => r.id === city.id)) {
                        setSelectedCityId(city.id);
                      }
                    }}
                    style={{ left: `${city.x}%`, top: `${city.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 group"
                  >
                    <span
                      className={`block w-3.5 h-3.5 rounded-full border-2 border-white shadow transition-transform ${
                        isMapActive
                          ? 'bg-greek-navy scale-125 ring-4 ring-greek-cyan/35'
                          : 'bg-greek-blue hover:scale-115'
                      }`}
                    />
                    <span
                      className={`absolute top-4 right-1/2 translate-x-1/2 whitespace-nowrap px-1.5 py-0.5 rounded text-[10px] font-bold shadow-xs ${
                        isMapActive
                          ? 'bg-greek-navy text-white'
                          : 'bg-white/95 dark:bg-greek-darkBg text-greek-navy dark:text-slate-100'
                      }`}
                    >
                      {city.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 13 Regions Directory */}
          <div className="lg:col-span-7">
            <h3 className="text-xl font-extrabold text-greek-navy dark:text-white mb-2">
              فهرست کامل ۱۳ منطقه اداری یونان (Περιφέρειες)
            </h3>
            <p className="text-xs sm:text-sm text-[#5A6B7B] dark:text-slate-300 leading-7 mb-4">
              جمهوری یونان از نظر تقسیمات کشوری به ۱۳ منطقه اداری و ۳۲۵ شهرداری تقسیم می‌شود. امور
              مربوط به اداره مهاجرت منطقه‌ای (DAM) و مالیات (DOY) بر اساس منطقه محل سکونت شما تعریف
              می‌گردد.
            </p>
            <div className="overflow-x-auto rounded-2xl border border-[#D6E4F0] dark:border-slate-800">
              <table className="w-full text-right text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-greek-darkCard border-b border-[#D6E4F0] dark:border-slate-800 text-[#5A6B7B] dark:text-slate-400">
                    <th className="py-2.5 px-3 font-bold">منطقه اداری</th>
                    <th className="py-2.5 px-3 font-bold">نام یونانی</th>
                    <th className="py-2.5 px-3 font-bold">مرکز منطقه</th>
                    <th className="py-2.5 px-3 font-bold">ویژگی کلیدی</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {ADMINISTRATIVE_REGIONS.map((reg) => (
                    <tr key={reg.gr} className="hover:bg-slate-50/70 dark:hover:bg-greek-darkCard/60">
                      <td className="py-2.5 px-3 font-bold text-greek-navy dark:text-white whitespace-nowrap">
                        {reg.fa}
                      </td>
                      <td className="py-2.5 px-3 font-mono text-slate-600 dark:text-slate-300 whitespace-nowrap" dir="ltr">
                        {reg.gr}
                      </td>
                      <td className="py-2.5 px-3 text-slate-700 dark:text-slate-200 whitespace-nowrap">
                        {reg.capital}
                      </td>
                      <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300 leading-5">
                        {reg.note}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQ + Next Step CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h2 className="text-2xl font-extrabold text-greek-navy dark:text-white mb-6">
          پرسش‌های متداول درباره انتخاب شهر در یونان
        </h2>
        <div className="space-y-3 mb-10">
          {CITIES_FAQS.map((item, idx) => {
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

        <div className="rounded-2xl bg-greek-navy text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h3 className="text-lg font-extrabold mb-1">
              هنوز بین دو شهر برای شرایط خانوادگی یا تحصیلی خود تردید دارید؟
            </h3>
            <p className="text-xs sm:text-sm text-blue-100 leading-7">
              می‌توانید بودجه دقیق خود را در ابزار محاسبه‌گر بسنجید یا پرسش خود را در صفحه تماس با
              تیم تحریریه یونان‌نشین مطرح کنید.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-greek-navy hover:bg-greek-light text-sm font-bold transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <span>ارسال پرسش به یونان‌نشین</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
