import type { Article, ArticleSection } from '../data/articlesData';

export interface RelatedPostMatch {
  article: Article;
  sharedTags: string[];
  intersectionCount: number;
  jaccardScore: number;
}

export interface OfficialGreeceReference {
  name: string;
  url: string;
  domain: string;
}

export interface AnalyzedArticleContent {
  enrichedSections: ArticleSection[];
  originalWordCount: number;
  finalWordCount: number;
  wasExpanded: boolean;
  addedWordCount: number;
  officialReferences: OfficialGreeceReference[];
  lawCitations: string[];
  legalScope: string;
  blufSummary: string;
  lastReviewedFa: string;
  dateModifiedIso: string;
}

/* -------------------------------------------------------------------------- */
/* Tag Normalization & Set-Intersection Related Posts Ranking Algorithm       */
/* -------------------------------------------------------------------------- */
export function normalizeTopicTag(raw: string): string {
  return raw
    .trim()
    .replace(/^#+/, '')
    .replace(/[\u200c\s_-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .toLowerCase();
}

export function getNormalizedArticleTags(article: Article, minTags = 7, maxTags = 10): string[] {
  const seen = new Set<string>();
  const tags: string[] = [];

  const push = (raw: string) => {
    const cleaned = raw.trim().replace(/^#+/, '').replace(/\s+/g, '_');
    if (!cleaned) return;
    const norm = normalizeTopicTag(cleaned);
    if (!norm || seen.has(norm)) return;
    seen.add(norm);
    tags.push(cleaned);
  };

  for (const tag of article.tags) push(tag);

  if (tags.length < minTags) {
    const fallbackTags = [
      article.keyword,
      article.category,
      'مهاجرت_به_یونان',
      'اقامت_یونان',
      'زندگی_در_یونان',
      'قوانین_یونان',
      'یونان_نشین',
      'راهنمای_یونان',
    ];
    for (const fb of fallbackTags) {
      if (tags.length >= minTags) break;
      push(fb);
    }
  }

  return tags.slice(0, maxTags);
}

/**
 * Ranks candidate articles strictly by Tag Intersection (|A ∩ B|),
 * breaking ties with Jaccard overlap (|A ∩ B| / |A ∪ B|), same category, and views.
 */
export function rankRelatedPostsByTagIntersection(
  currentArticle: Article,
  allArticles: Article[],
  overrideTags?: string[]
): RelatedPostMatch[] {
  const sourceTags = overrideTags ?? getNormalizedArticleTags(currentArticle);
  const currentTagMap = new Map<string, string>();

  for (const tag of sourceTags) {
    const norm = normalizeTopicTag(tag);
    if (norm && !currentTagMap.has(norm)) {
      currentTagMap.set(norm, tag);
    }
  }

  return allArticles
    .filter((candidate) => candidate.slug !== currentArticle.slug)
    .map((candidate) => {
      const candidateNormSet = new Set<string>();
      const sharedTags: string[] = [];

      for (const ct of candidate.tags) {
        const norm = normalizeTopicTag(ct);
        if (!norm || candidateNormSet.has(norm)) continue;
        candidateNormSet.add(norm);
        const matchedOriginal = currentTagMap.get(norm);
        if (matchedOriginal) {
          sharedTags.push(matchedOriginal);
        }
      }

      const intersectionCount = sharedTags.length;
      const unionSize = new Set([...currentTagMap.keys(), ...candidateNormSet]).size;
      const jaccardScore = unionSize > 0 ? intersectionCount / unionSize : 0;

      return {
        article: candidate,
        sharedTags,
        intersectionCount,
        jaccardScore,
      };
    })
    .sort((a, b) => {
      if (b.intersectionCount !== a.intersectionCount) {
        return b.intersectionCount - a.intersectionCount;
      }
      if (Math.abs(b.jaccardScore - a.jaccardScore) > 0.0001) {
        return b.jaccardScore - a.jaccardScore;
      }
      const aSameCat = a.article.category === currentArticle.category ? 1 : 0;
      const bSameCat = b.article.category === currentArticle.category ? 1 : 0;
      if (bSameCat !== aSameCat) {
        return bSameCat - aSameCat;
      }
      return b.article.views - a.article.views;
    });
}

/* -------------------------------------------------------------------------- */
/* Content Analysis & Automatic Official Greek Context Enrichment (< 500 w)   */
/* Aligned with Greece-Iran.ir SEO & GEO 2026 Standard                        */
/* -------------------------------------------------------------------------- */
export function countWords(text: string): number {
  const cleaned = text.replace(/[^\p{L}\p{N}\u200c]+/gu, ' ').trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
}

export function countArticleBodyWords(intro: string[], sections: ArticleSection[]): number {
  let total = 0;
  for (const p of intro) total += countWords(p);

  for (const sec of sections) {
    total += countWords(sec.title);
    for (const p of sec.paragraphs) total += countWords(p);
    if (sec.bullets) {
      for (const b of sec.bullets) total += countWords(b);
    }
    if (sec.callout) {
      total += countWords(sec.callout.title) + countWords(sec.callout.text);
    }
    if (sec.quote) {
      total += countWords(sec.quote.text);
    }
  }

  return total;
}

interface ContextTemplate {
  references: OfficialGreeceReference[];
  lawCitations: string[];
  legalScope: string;
  buildPrimarySection: (article: Article) => ArticleSection;
  buildSecondarySection: (article: Article) => ArticleSection;
}

const OFFICIAL_GREECE_CONTEXTS: Record<string, ContextTemplate> = {
  residency: {
    references: [
      {
        name: 'وزارت مهاجرت و پناهندگی یونان',
        url: 'https://migration.gov.gr',
        domain: 'migration.gov.gr',
      },
      {
        name: 'وزارت امور خارجه یونان (بخش ویزا)',
        url: 'https://www.mfa.gr/en/visas',
        domain: 'mfa.gr',
      },
      {
        name: 'پورتال ملی خدمات دولتی یونان',
        url: 'https://www.gov.gr',
        domain: 'gov.gr',
      },
      {
        name: 'پایگاه رسمی قوانین یونان (ΦΕΚ)',
        url: 'https://www.et.gr',
        domain: 'et.gr',
      },
    ],
    lawCitations: [
      'Νόμος 5038/2023 (کد مهاجرتی جدید یونان)',
      'Νόμος 4251/2014 (قانون مهاجرت و ادغام)',
      'Κώδικας Ελληνικής Ιθαγένειας (قانون تابعیت یونان)',
    ],
    legalScope:
      'قوانین ملی جمهوری یونان؛ اجرای نوبت‌دهی بیومتریک و برخی رویه‌های اداری بسته به ۱۳ منطقه اداری (Περιφέρειες) و شهرداری محل سکونت متفاوت است.',
    buildPrimarySection: (article) => ({
      id: 'official-greece-legal-context',
      title: `چارچوب قانونی و الزامات رسمی یونان درباره ${article.keyword}`,
      paragraphs: [
        `مطابق کد مهاجرتی جدید یونان (Νόμος 5038/2023 و اصلاحیه‌های منتشرشده در روزنامه رسمی ΦΕΚ و پورتال وزارت مهاجرت migration.gov.gr)، تمامی درخواست‌های مرتبط با «${article.keyword}» باید به‌صورت الکترونیکی از طریق سامانه یکپارچه خدمات مهاجرتی ثبت شوند. پس از بارگذاری مدارک و پرداخت قبض دولتی e-Paravolo، رسید ثبت درخواست یا برگه آبی (Βεβαίωση Κατάθεσης) صادر می‌شود که اقامت قانونی متقاضی را تا مرحله انگشت‌نگاری و صدور کارت بیومتریک (Άδεια Διαμονής) تضمین می‌کند.`,
        `باید توجه داشت که در نظام حقوقی یونان، «ویزای ملی نوع D» (Εθνική Θεώρηση) تنها مجوز ورود از طریق سفارت است و با «اجازه اقامت» (Άδεια Διαμονής) تفاوت دارد. همچنین اگرچه قوانین مهاجرتی در سطح ملی تصویب می‌شوند، زمان‌بندی وقت بیومتریک و جزئیات رویه اجرایی در ادارات غیرمتمرکز ۱۳ منطقه اداری (Περιφέρειες) و ۳۲۵ شهرداری یونان (Δήμοι) یکسان نیست و نباید تجربه یک شهر را به کل کشور تعمیم داد.`,
      ],
      bullets: [
        'استعلام آخرین فهرست مدارک، نرخ‌های رسمی e-Paravolo و وضعیت پرونده صرفاً از طریق migration.gov.gr معتبر است.',
        'پیش از مراجعه نهایی، اخذ کد مالیاتی ۹ رقمی (ΑΦΜ) از سازمان ΑΑΔΕ و ثبت قرارداد رسمی اجاره (Μισθωτήριο Συμβόλαιο) در TAXISnet ضروری است.',
        'مدارک صادرشده خارج از یونان نیازمند ترجمه رسمی، تأییدیه‌های قانونی و در موارد مقرر Apostille یا تأییدیه کنسولی هستند.',
        'مبلغ تمکن مالی، آستانه سرمایه‌گذاری یا حقوق قانونی ممکن است در هر سال با ابلاغیه جدید تغییر کند و باید در زمان اقدام از مرجع رسمی بررسی شود.',
      ],
      callout: {
        title: 'تفکیک متن قانون (Νόμος) از رویه اداری (Διοικητική Πρακτική)',
        text: 'در بررسی پرونده‌های اقامتی یونان، همواره متن قانون در et.gr و migration.gov.gr را مبنا قرار دهید و تجربه شخصی متقاضیان در یک اداره خاص را به‌عنوان قاعده سراسری تلقی نکنید.',
      },
    }),
    buildSecondarySection: (article) => ({
      id: 'official-greece-post-arrival-checklist',
      title: `گام‌های اداری پس از ورود به یونان مرتبط با ${article.keyword}`,
      paragraphs: [
        `پس از ورود به یونان و تکمیل گام نخست در موضوع «${article.title}»، هماهنگی میان اداره مالیات (ΔΟΥ / ΑΑΔΕ)، سازمان بیمه اجتماعی (ΕΦΚΑ) و مرکز خدمات شهروندی (ΚΕΠ) روند استقرار شما را تسریع می‌کند. فعال‌سازی کلیداریتموس (Κλειδάριθμος) در TAXISnet امکان استفاده رایگان از بیش از ۱٬۵۰۰ خدمت دیجیتال در پورتال gov.gr از جمله صدور اقرارنامه رسمی (Υπεύθυνη Δήλωση) و گواهی اقامتگاه دائم (Βεβαίωση Μόνιμης Κατοικίας) را فراهم می‌آورد.`,
        `نگهداری منظم قرارداد اجاره ثبت‌شده، اظهارنامه مالیاتی سالانه (Φορολογική Δήλωση) و مدارک بیمه درمانی برای تمدید کارت اقامت، تبدیل به اقامت دائم (Άδεια Διαμονής Αόριστης Διάρκειας) یا اقامت بلندمدت اتحادیه اروپا (Μακράς Διαρκείας) نقشی کلیدی دارد.`,
      ],
      bullets: [
        'دریافت شماره مالیاتی ΑΦΜ و فعال‌سازی حساب کاربری TAXISnet از طریق aade.gr.',
        'دریافت شماره بیمه اجتماعی ΑΜΚΑ از طریق دفاتر ΚΕΠ یا سامانه ΕΦΚΑ برای دسترسی به سیستم سلامت ΕΣΥ و ΕΟΠΥΥ.',
        'بررسی دقیق شرط حضور فیزیکی و آزمون زبان Ελληνομάθεια پیش از برنامه‌ریزی برای تابعیت (Πολιτογράφηση).',
      ],
    }),
  },

  business: {
    references: [
      {
        name: 'ثبت تجاری عمومی یونان (ΓΕΜΗ / GEMI)',
        url: 'https://www.businessportal.gr',
        domain: 'businessportal.gr',
      },
      {
        name: 'سازمان سرمایه‌گذاری Enterprise Greece',
        url: 'https://www.enterprisegreece.gov.gr',
        domain: 'enterprisegreece.gov.gr',
      },
      {
        name: 'سازمان درآمدهای عمومی یونان (ΑΑΔΕ)',
        url: 'https://www.aade.gr',
        domain: 'aade.gr',
      },
      {
        name: 'سازمان بیمه اجتماعی یونان (ΕΦΚΑ)',
        url: 'https://www.efka.gov.gr',
        domain: 'efka.gov.gr',
      },
    ],
    lawCitations: [
      'Νόμος 4072/2012 (قانون شرکت‌های ΙΚΕ)',
      'Νόμος 4548/2018 (قانون شرکت‌های سهامی ΑΕ)',
      'Νόμος 4172/2013 (قانون مالیات بر درآمد شرکت‌ها)',
    ],
    legalScope:
      'قوانین ثبت شرکت و مالیات در سطح ملی تنظیم می‌شوند؛ مجوزهای صنفی، اتاق بازرگانی (Επιμελητήριο) و پروانه‌های بهره‌برداری تابع شهرداری (Δήμος) محل ثبت شرکت هستند.',
    buildPrimarySection: (article) => ({
      id: 'official-greece-business-context',
      title: `الزامات رسمی ثبت شرکت، ΓΕΜΗ و مالیات کسب‌وکار درباره ${article.keyword}`,
      paragraphs: [
        `در ساختار حقوقی و اقتصادی یونان، ثبت و راه‌اندازی کسب‌وکار مرتبط با «${article.keyword}» معمولاً در قالب شرکت خصوصی سرمایه‌ای ΙΚΕ (طبق قانون Νόμος 4072/2012)، شرکت با مسئولیت محدود ΕΠΕ، شرکت سهامی ΑΕ یا فعالیت انفرادی (Ατομική Επιχείρηση / Ελεύθερος Επαγγελματίας) انجام می‌شود. تمامی مراحل ثبت اساسنامه، دریافت شماره ثبت تجاری در سامانه ΓΕΜΗ (businessportal.gr)، انتخاب کد فعالیت اقتصادی (ΚΑΔ) و صدور ΑΦΜ شرکتی به‌صورت یکپارچه از طریق سرویس الکترونیکی e-YMS پیگیری می‌گردد.`,
        `نکته حقوقی بسیار مهم آن است که صرف ثبت شرکت در یونان به‌تنهایی به معنای دریافت اجازه اقامت (Άδεια Διαμονής) یا اجازه کار (Άδεια Εργασίας) برای مؤسس غیراروپایی نیست. وضعیت مهاجرتی سهامدار و مدیرعامل، مجوز فعالیت اقتصادی، عضویت در اتاق بازرگانی (Επιμελητήριο) و تکالیف بیمه مدیران در صندوق ΕΦΚΑ باید جداگانه و مطابق آخرین مقررات وزارت توسعه و وزارت مهاجرت بررسی شود.`,
      ],
      bullets: [
        'انتخاب دقیق کد فعالیت (ΚΑΔ) در اداره مالیات (ΔΟΥ / ΑΑΔΕ) تعیین‌کننده تکالیف مالیات بر ارزش افزوده (ΦΠΑ) و مجوزهای صنفی است.',
        'ثبت فاکتورهای رسمی در سامانه الکترونیکی myDATA سازمان ΑΑΔΕ برای تمامی شرکت‌ها و مشاغل آزاد یونان الزامی است.',
        'افتتاح حساب بانکی تجاری در بانک‌های یونان (NBG، Piraeus، Alpha، Eurobank) منوط به ارائه مدارک ΓΕΜΗ و احراز هویت سهامداران است.',
      ],
      callout: {
        title: 'هشدار حقوقی درباره تفکیک ثبت شرکت و اقامت یونان',
        text: 'ثبت شرکت ΙΚΕ یا کسب‌وکار انفرادی جایگزین مسیرهای قانونی اقامت نیست. پیش از هر سرمایه‌گذاری، تطابق وضعیت اقامتی خود با اجازه مدیریت یا فعالیت اقتصادی را از مراجع رسمی بررسی کنید.',
      },
    }),
    buildSecondarySection: (article) => ({
      id: 'official-greece-business-compliance',
      title: `تکالیف حسابداری، مالیاتی و بیمه‌ای مرتبط با ${article.keyword}`,
      paragraphs: [
        `پس از آغاز فعالیت رسمی در حوزه «${article.title}»، همکاری با حسابدار رسمی دارای مجوز (Λογιστής) برای ارسال دوره‌ای گزارش‌های ΦΠΑ، اظهارنامه مالیاتی سالانه شرکت و لیست بیمه کارکنان در سامانه ΕΦΚΑ اهمیت حیاتی دارد. همچنین کارآفرینان می‌توانند برنامه‌های حمایتی و مشوق‌های سرمایه‌گذاری را در پورتال رسمی Enterprise Greece رصد کنند.`,
      ],
      bullets: [
        'ثبت‌نام اجباری مدیرعامل و کارکنان در سامانه ΕΦΚΑ و سامانه قراردادهای کاری Ergani پیش از شروع به کار.',
        'بررسی نرخ مالیات بر درآمد شرکتی، مالیات سود سهام و تعهدات حسابرسی سالانه بر اساس آخرین اصلاحیه قانون مالیات یونان.',
      ],
    }),
  },

  tax: {
    references: [
      {
        name: 'سازمان درآمدهای عمومی یونان (ΑΑΔΕ)',
        url: 'https://www.aade.gr',
        domain: 'aade.gr',
      },
      {
        name: 'سامانه اظهارنامه مالیاتی TAXISnet',
        url: 'https://www1.aade.gr',
        domain: 'www1.aade.gr',
      },
      {
        name: 'وزارت دارایی یونان',
        url: 'https://www.minfin.gr',
        domain: 'minfin.gr',
      },
      {
        name: 'اداره آمار یونان (ΕΛΣΤΑΤ)',
        url: 'https://www.statistics.gr',
        domain: 'statistics.gr',
      },
    ],
    lawCitations: [
      'Νόμος 4172/2013 (قانون مالیات بر درآمد یونان)',
      'Νόμος 2859/2000 (قانون مالیات بر ارزش افزوده ΦΠΑ)',
      'Νόμος 4223/2013 (قانون مالیات املاک ΕΝΦΙΑ)',
    ],
    legalScope:
      'نرخ‌ها و پایه‌های مالیاتی (Φόρος Εισοδήματος، ΦΠΑ، ΕΝΦΙΑ) در سطح ملی تصویب می‌شوند، اما عوارض شهری و ضرایب منطقه‌ای املاک به شهرداری و منطقه وابسته‌اند.',
    buildPrimarySection: (article) => ({
      id: 'official-greece-tax-context',
      title: `ساختار رسمی نظام مالیاتی یونان و تکالیف ΑΑΔΕ درباره ${article.keyword}`,
      paragraphs: [
        `نظام مالیاتی یونان بر پایه قانون مالیات بر درآمد (Νόμος 4172/2013) و تحت نظارت مرجع مستقل درآمد عمومی (ΑΑΔΕ) عمل می‌کند. برای هرگونه فعالیت اقتصادی، اجاره ملک، دریافت حقوق یا خرید ملک مرتبط با «${article.keyword}»، دریافت کد مالیاتی ۹ رقمی (ΑΦΜ) و دسترسی به سامانه آنلاین TAXISnet الزامی است. نباید ΑΦΜ (شماره مالیاتی) را با ΑΜΚΑ (شماره بیمه اجتماعی و درمانی) اشتباه گرفت؛ این دو شناسه در دو نهاد مجزا (ΑΑΔΕ و ΕΦΚΑ) صادر می‌شوند.`,
        `علاوه بر مالیات تصاعدی بر درآمد (Φόρος Εισοδήματος)، مالکان املاک مشمول مالیات سالانه املاک (ΕΝΦΙΑ طبق قانون Νόμος 4223/2013) و فعالان اقتصادی مشمول مقررات مالیات بر ارزش افزوده (ΦΠΑ) هستند. وضعیت اقامت مالیاتی فرد (Tax Residency — عموماً بیش از ۱۸۳ روز حضور در سال)، منبع درآمد داخلی یا خارجی، وضعیت تأهل و سال مالیاتی بر رقم نهایی مالیات اثر مستقیم دارد.`,
      ],
      bullets: [
        'ارسال اظهارنامه مالیاتی سالانه (Φορολογική Δήλωση - فرم E1) برای مقیمان مالیاتی یونان از طریق سامانه myAADE / TAXISnet اجباری است.',
        'برای انتقال اقامت مالیاتی به یونان (برنامه‌های Non-Dom و معافیت ۵۰٪ ماده ۵C)، ثبت درخواست رسمی در بازه زمانی مقرر قانونی ضروری است.',
        'نرخ‌ها، معافیت‌ها و پله‌های مالیاتی باید همواره با آخرین بخشنامه سال جاری سازمان ΑΑΔΕ تطبیق داده شوند.',
      ],
      callout: {
        title: 'منبع رسمی مالیاتی یونان (aade.gr و minfin.gr)',
        text: 'مبلغ دقیق مالیات بر درآمد، ΕΝΦΙΑ یا معافیت‌های مالیاتی به وضعیت فردی و سال مالیاتی بستگی دارد و پیش از تصمیم مالی باید از طریق سامانه رسمی myAADE یا مشاور مالیاتی مجاز بررسی شود.',
      },
    }),
    buildSecondarySection: (article) => ({
      id: 'official-greece-tax-practical',
      title: `نکات اجرایی سامانه TAXISnet و کاهش خطاهای مالیاتی در ${article.keyword}`,
      paragraphs: [
        `بخش بزرگی از جریمه‌های اداری مقیمان جدید در ارتباط با «${article.title}» ناشی از تأیید نکردن به‌موقع قرارداد اجاره (Μισθωτήριο) یا فراموشی اعلام تغییر آدرس در پرونده مالیاتی myAADE است. ثبت هزینه‌های الکترونیکی با کارت بانکی یونانی نیز در نظام مالیاتی یونان برای جلوگیری از جریمه کسر رسید الکترونیکی اهمیت زیادی دارد.`,
      ],
      bullets: [
        'تأیید الکترونیکی قرارداد اجاره ظرف مهلت مقرر در حساب کاربری TAXISnet مستأجر.',
        'بررسی منظم صندوق پیام‌های رسمی (e-Κοινοποιήσεις) در پورتال myAADE برای مشاهده قبوض مالیاتی.',
      ],
    }),
  },

  study: {
    references: [
      {
        name: 'وزارت آموزش و پرورش یونان',
        url: 'https://www.minedu.gov.gr',
        domain: 'minedu.gov.gr',
      },
      {
        name: 'مرجع معادل‌سازی مدارک (ΔΟΑΤΑΠ)',
        url: 'https://www.doatap.gr',
        domain: 'doatap.gr',
      },
      {
        name: 'بنیاد بورسیه‌های دولتی یونان (ΙΚΥ)',
        url: 'https://www.iky.gr',
        domain: 'iky.gr',
      },
      {
        name: 'مرکز زبان یونانی (Ελληνομάθεια)',
        url: 'https://www.greek-language.gr',
        domain: 'greek-language.gr',
      },
    ],
    lawCitations: [
      'Νόμος 4957/2022 (قانون آموزش عالی و دانشگاه‌های یونان)',
      'Νόμος 5038/2023 (مقررات اقامت تحصیلی و پس از تحصیل)',
    ],
    legalScope:
      'سیاست‌های کلان آموزشی در سطح ملی (وزارت آموزش minedu.gov.gr) تعیین می‌شوند، اما شهریه، تقویم پذیرش و نمره زبان هر دانشگاه و دانشکده مستقل است.',
    buildPrimarySection: (article) => ({
      id: 'official-greece-study-context',
      title: `مقررات رسمی دانشگاه‌ها، ΔΟΑΤΑΠ و ویزای تحصیلی یونان درباره ${article.keyword}`,
      paragraphs: [
        `بر اساس آیین‌نامه‌های وزارت آموزش و پرورش یونان (minedu.gov.gr)، پذیرش دانشجویان غیراتحادیه اروپا در مقاطع کارشناسی، کارشناسی ارشد و دکتری (به زبان یونانی یا انگلیسی) تابع شرایط اختصاصی هر دانشگاه است. برای دوره‌های یونانی‌زبان ارائه گواهی مهارت زبان یونانی (Ελληνομάθεια از مرکز زبان یونانی greek-language.gr) و برای دوره‌های انگلیسی‌زبان ارائه مدرک معتبر مانند IELTS یا TOEFL الزامی است. همچنین نباید عبارت «تحصیل رایگان در یونان» را بدون توضیح استثناها، شهریه دوره‌های انگلیسی‌زبان و هزینه‌های زندگی به کار برد.`,
        `برای معادل‌سازی مدارک تحصیلی خارجی جهت ادامه تحصیل یا اشتغال در مشاغل تخصصی، سازمان رسمی ΔΟΑΤΑΠ (doatap.gr) مرجع اصلی است و برای صلاحیت‌های حرفه‌ای، سازمان ΕΟΠΠΕΠ مسئولیت دارد. پس از ورود با ویزای ملی نوع D و ثبت‌نام در دانشکده، دانشجویان با دریافت کارت اقامت تحصیلی می‌توانند طبق قانون تا ۲۰ ساعت در هفته کار پاره‌وقت قانونی انجام دهند.`,
      ],
      bullets: [
        'بررسی شرایط بورسیه‌های دولتی یونان صرفاً از طریق بنیاد رسمی ΙΚΥ (iky.gr) و صفحات مالی هر دانشگاه انجام می‌شود.',
        'پس از ثبت‌نام، دریافت کارت دانشجویی (Πάσο) امکان تخفیف ۵۰ درصدی حمل‌ونقل و بهره‌مندی از خدمات رفاهی دانشگاه را فراهم می‌کند.',
        'تبدیل اقامت دانشجویی به اقامت کاری پس از فارغ‌التحصیلی تابع شرایط قرارداد شغلی و کد مهاجرتی جدید یونان است.',
      ],
      callout: {
        title: 'منبع رسمی دانشگاهی یونان (minedu.gov.gr و doatap.gr)',
        text: 'شهریه دقیق، مهلت ارسال مدارک و الزامات زبان هر رشته انگلیسی‌زبان یا یونانی‌زبان را مستقیماً از وب‌سایت رسمی همان دانشکده بررسی کنید.',
      },
    }),
    buildSecondarySection: (article) => ({
      id: 'official-greece-student-admin-steps',
      title: `اقدامات ضروری دانشجویی پس از ثبت‌نام مرتبط با ${article.keyword}`,
      paragraphs: [
        `دانشجویان بین‌المللی مرتبط با «${article.title}» باید بلافاصله پس از امضای قرارداد خوابگاه یا اجاره خانه، کد مالیاتی ΑΦΜ را از ΑΑΔΕ دریافت کرده و درخواست کارت اقامت دانشجویی را در سامانه migration.gov.gr ثبت کنند. حفظ حداقل واحدهای گذرانده‌شده در هر سال تحصیلی شرط تمدید بدون مشکل کارت اقامت است.`,
      ],
      bullets: [
        'ارائه گواهی اشتغال به تحصیل و ریزنمرات رسمی دانشکده هنگام تمدید سالانه کارت اقامت.',
        'فعال‌سازی پوشش بیمه درمانی معتبر دانشجویی و استعلام نحوه استفاده از خدمات مرکز سلامت دانشگاه.',
      ],
    }),
  },

  work: {
    references: [
      {
        name: 'سازمان خدمات اشتغال یونان (ΔΥΠΑ)',
        url: 'https://www.dypa.gov.gr',
        domain: 'dypa.gov.gr',
      },
      {
        name: 'وزارت کار و امور اجتماعی یونان',
        url: 'https://www.ypakp.gr',
        domain: 'ypakp.gr',
      },
      {
        name: 'سازمان بیمه اجتماعی یونان (ΕΦΚΑ)',
        url: 'https://www.efka.gov.gr',
        domain: 'efka.gov.gr',
      },
      {
        name: 'مرجع صلاحیت‌های حرفه‌ای (ΕΟΠΠΕΠ)',
        url: 'https://www.eoppep.gr',
        domain: 'eoppep.gr',
      },
    ],
    lawCitations: [
      'Εργατική Νομοθεσία (قانون کار و قراردادهای یونان)',
      'Νόμος 5038/2023 (مقررات بلوکارت Μπλε Κάρτα و نیروی متخصص)',
      'Νόμος 4387/2016 و 4670/2020 (قانون بیمه اجتماعی ΕΦΚΑ)',
    ],
    legalScope:
      'حداقل دستمزد قانونی (Κατώτατος Μισθός) و قوانین کار در سطح ملی تعیین می‌شوند؛ اما تقاضای بازار کار، سطح حقوق واقعی و فرصت‌های شغلی بین آتن، تسالونیکی و جزایر گردشگری تفاوت چشمگیری دارد.',
    buildPrimarySection: (article) => ({
      id: 'official-greece-work-context',
      title: `قوانین رسمی کار، بلوکارت و بیمه ΕΦΚΑ یونان درباره ${article.keyword}`,
      paragraphs: [
        `مطابق قوانین کار یونان (Εργατική Νομοθεσία) و مقررات سازمان خدمات اشتغال (ΔΥΠΑ)، در ارزیابی هر پیشنهاد شغلی مرتبط با «${article.keyword}» باید میان حقوق ناخالص (Μικτός Μισθός) و حقوق خالص (Καθαρός Μισθός) تفکیک دقیق قائل شد. کارکنان بخش خصوصی در یونان مشمول ساختار پرداخت ۱۴ ماهه در سال هستند که شامل ۱۲ حقوق ماهانه، یک حقوق کامل عیدی کریسمس، نصف حقوق عیدی عید پاک و نصف حقوق حق مرخصی تابستانی است.`,
        `برای اشتغال متخصصان غیراتحادیه اروپا، مسیرهایی مانند کارت آبی اتحادیه اروپا (Μπλε Κάρτα / EU Blue Card)، مجوز نیروی متخصص با پیشنهاد شغلی و ویزای دیجیتال نومد (Βίζα Ψηφιακού Νομάδα) وجود دارد. آستانه حداقل حقوق بلوکارت و حداقل دستمزد قانونی ممکن است سالانه تغییر کند و باید در زمان اقدام از وزارت کار و وزارت مهاجرت بررسی شود.`,
      ],
      bullets: [
        'استعلام سوابق بیمه ماهانه (Ένσημα)، بیمه بیکاری (Επίδομα Ανεργίας) و وضعیت بازنشستگی به‌صورت آنلاین در efka.gov.gr و dypa.gov.gr انجام می‌شود.',
        'تمامی قراردادهای کار (Σύμβαση Εργασίας)، ساعات کار، دوره آزمایشی و اضافه‌کاری در سامانه رسمی Ergani ثبت می‌گردند.',
        'برای مشاغل نظام‌مند مانند پزشکی، پرستاری و برخی مهندسی‌ها، شناسایی مدرک در ΔΟΑΤΑΠ یا ΕΟΠΠΕΠ پیش‌شرط قانونی اشتغال است.',
      ],
      callout: {
        title: 'مرجع رسمی حقوق و بیمه کار در یونان (ypakp.gr و efka.gov.gr)',
        text: 'پیش از امضای قرارداد شغلی، مبلغ دقیق حقوق ناخالص (Μικτός) و خالص (Καθαρός)، تعداد ماه‌های پرداخت (۱۴ ماه) و عنوان شغلی ثبت‌شده در Ergani را مکتوب بررسی کنید.',
      },
    }),
    buildSecondarySection: (article) => ({
      id: 'official-greece-work-tax-notes',
      title: `الزامات تکمیلی مالیاتی و اقامتی برای شاغلان در ${article.keyword}`,
      paragraphs: [
        `افراد شاغل مرتبط با «${article.title}» موظف به ارسال اظهارنامه سالانه مالیاتی در سامانه TAXISnet هستند. همچنین در صورت تغییر کارفرما، باید پیش از پایان قرارداد قبلی شرایط اطلاع‌رسانی یا دریافت تأییدیه لازم را مطابق نوع کارت اقامت (به‌ویژه در ۱۲ ماه نخست بلوکارت) رعایت کرد.`,
      ],
      bullets: [
        'حفظ پیوستگی سوابق بیمه ΕΦΚΑ برای تمدید بدون وقفه کارت اقامت کاری و احراز شرایط اقامت دائم ۵ ساله.',
        'آشنایی با مقررات خاتمه قرارداد (Απόλυση) و حقوق قانونی کارمند در صورت تعدیل نیرو.',
      ],
    }),
  },

  living: {
    references: [
      {
        name: 'پورتال ملی خدمات دولتی یونان',
        url: 'https://www.gov.gr',
        domain: 'gov.gr',
      },
      {
        name: 'مراکز خدمات شهروندی (ΚΕΠ)',
        url: 'https://www.kep.gov.gr',
        domain: 'kep.gov.gr',
      },
      {
        name: 'سازمان ملی خدمات بهداشتی (ΕΟΠΥΥ)',
        url: 'https://www.eopyy.gov.gr',
        domain: 'eopyy.gov.gr',
      },
      {
        name: 'دفتر بازرسی و حمایت از شهروندان یونان',
        url: 'https://www.synigoros.gr',
        domain: 'synigoros.gr',
      },
    ],
    lawCitations: [
      'قوانین مدنی اجاره مسکن یونان (حداقل حمایت ۳ ساله مستأجر)',
      'مقررات نظام سلامت ملی (ΕΣΥ) و بیمه ΕΟΠΥΥ',
    ],
    legalScope:
      'ساختار اجرایی یونان شامل ۱۳ منطقه اداری (Περιφέρειες) و ۳۲۵ شهرداری (Δήμοι) است؛ خدمات شهری، مهدکودک، مدارس و عوارض محلی در هر شهرداری شرایط خاص خود را دارند.',
    buildPrimarySection: (article) => ({
      id: 'official-greece-living-context',
      title: `نکات رسمی زندگی روزمره، مسکن و خدمات شهری یونان درباره ${article.keyword}`,
      paragraphs: [
        `در زندگی روزمره در شهرهای یونان (از جمله آتن، تسالونیکی، پاتراس، هراکلیون، لاریسا و رودس)، بخش عمده خدمات اداری مرتبط با «${article.keyword}» از طریق پورتال ملی gov.gr و مراکز خدمات شهروندی (ΚΕΠ) ارائه می‌شود. داشتن سه پایه اداری شامل شماره مالیاتی (ΑΦΜ)، شماره بیمه اجتماعی (ΑΜΚΑ) و ثبت رسمی قرارداد اجاره (Μισθωτήριο Συμβόλαιο) در TAXISnet، دسترسی شما به حساب بانکی، اینترنت خانگی، پزشک عمومی (Γενικός Γιατρός) و خدمات شهرداری (Δήμος) را هموار می‌کند.`,
        `در حوزه مسکن، علاوه بر اجاره ماهانه و ودیعه (Εγγύηση)، بررسی هزینه‌های مشترک ساختمان (Κοινόχρηστα)، سیستم گرمایش و انتقال قبوض برق (ΔΕΗ) و آب (ΕΥΔΑΠ) اهمیت زیادی دارد. همچنین برای خرید ملک، حضور دفتر اسناد رسمی (Συμβολαιογράφος)، وکیل مستقل و استعلام ثبت املاک (Κτηματολόγιο) ضروری است.`,
      ],
      bullets: [
        'برای خدمات شهری، ثبت‌نام مهدکودک دولتی (Παιδικός Σταθμός) و گواهی سکونت (Βεβαίωση Μόνιμης Κατοικίας)، وب‌سایت شهرداری (Δήμος) محل سکونت مرجع اصلی است.',
        'با فعال بودن بیمه در ΕΦΚΑ و داشتن ΑΜΚΑ، دسترسی به شبکه درمانی دولتی ΕΣΥ و خدمات طرف قرارداد ΕΟΠΥΥ فراهم می‌شود.',
        'در صورت بروز اختلاف مصرف‌کننده یا مشکل اداری، نهاد رسمی میانجیگری (Συνήγορος του Πολίτη — synigoros.gr) مرجع قانونی پیگیری است.',
      ],
      callout: {
        title: 'توجه به ساختار محلی در ۱۳ منطقه و ۳۲۵ شهرداری یونان',
        text: 'ظرفیت مدارس، نرخ کرایه مسکن، زمان نوبت ادارات ΚΕΠ و هزینه‌های شهری میان شهرهایی مانند آتن، تسالونیکی، هراکلیون و پاتراس تفاوت محسوس دارد.',
      },
    }),
    buildSecondarySection: (article) => ({
      id: 'official-greece-living-checklist',
      title: `چک‌لیست کاربردی ساکنان یونان در زمینه ${article.keyword}`,
      paragraphs: [
        `برنامه‌ریزی دقیق هزینه‌های ماهانه و مدارک دیجیتال در موضوع «${article.title}» از بروز هزینه‌های غافلگیرکننده در سال اول زندگی در یونان جلوگیری می‌کند. نگهداری نسخه‌های دیجیتال تمامی قراردادها، قبوض و گواهی‌های gov.gr در یک آرشیو منظم، روند امور بانکی و تمدید اقامت را بسیار ساده‌تر می‌سازد.`,
      ],
      bullets: [
        'فعال‌سازی نسخه الکترونیکی (Άυλη Συνταγογράφηση) در gov.gr برای دریافت آسان دارو و خدمات پزشکی.',
        'ثبت شماره‌های اضطراری اروپا (112)، پلیس (100)، آمبولانس (166) و پشتیبانی بیمه (1555) در تلفن همراه.',
      ],
    }),
  },
};

function selectContextKey(article: Article): keyof typeof OFFICIAL_GREECE_CONTEXTS {
  const haystack = `${article.category} ${article.keyword} ${article.title}`.toLowerCase();

  if (
    haystack.includes('شرکت') ||
    haystack.includes('کسب‌وکار') ||
    haystack.includes('کارآفرینی') ||
    haystack.includes('استارتاپ') ||
    haystack.includes('سرمایه‌گذاری')
  ) {
    return 'business';
  }
  if (
    haystack.includes('مالیات') ||
    haystack.includes('afm') ||
    haystack.includes('αφμ') ||
    haystack.includes('تکسیس') ||
    haystack.includes('تراکنش')
  ) {
    return 'tax';
  }
  if (
    haystack.includes('تحصیل') ||
    haystack.includes('دانشگاه') ||
    haystack.includes('دانشجو') ||
    haystack.includes('بورسیه') ||
    haystack.includes('پزشکی')
  ) {
    return 'study';
  }
  if (
    haystack.includes('کار') ||
    haystack.includes('شغل') ||
    haystack.includes('دستمزد') ||
    haystack.includes('حقوق') ||
    haystack.includes('نومد') ||
    haystack.includes('بلوکارت')
  ) {
    return 'work';
  }
  if (
    haystack.includes('زندگی') ||
    haystack.includes('شهر') ||
    haystack.includes('مسکن') ||
    haystack.includes('مترو') ||
    haystack.includes('درمان') ||
    haystack.includes('مدرسه') ||
    haystack.includes('حمل‌ونقل') ||
    haystack.includes('فرهنگ') ||
    haystack.includes('اجاره')
  ) {
    return 'living';
  }
  return 'residency';
}

function buildBlufSummary(article: Article): string {
  const firstIntro = article.intro[0]?.trim() ?? article.excerpt;
  const words = firstIntro.split(/\s+/);
  if (words.length <= 58) return firstIntro;
  return `${words.slice(0, 55).join(' ')}…`;
}

/**
 * Automatically audits an article's pure body word count.
 * If it is under `minWords` (default 500), dynamically enriches the sections
 * with official Greek institutional context (SEO & GEO 2026) until >= `minWords`.
 */
export function analyzeAndEnrichArticleContent(
  article: Article,
  minWords = 500
): AnalyzedArticleContent {
  const originalWordCount = countArticleBodyWords(article.intro, article.sections);
  const contextKey = selectContextKey(article);
  const template = OFFICIAL_GREECE_CONTEXTS[contextKey];
  const blufSummary = buildBlufSummary(article);

  if (originalWordCount >= minWords) {
    return {
      enrichedSections: article.sections,
      originalWordCount,
      finalWordCount: originalWordCount,
      wasExpanded: false,
      addedWordCount: 0,
      officialReferences: template.references,
      lawCitations: template.lawCitations,
      legalScope: template.legalScope,
      blufSummary,
      lastReviewedFa: 'آخرین بررسی حقوقی و محتوایی: ۲۰۲۶',
      dateModifiedIso: '2026-04-01',
    };
  }

  const enrichedSections: ArticleSection[] = [...article.sections];
  enrichedSections.push(template.buildPrimarySection(article));

  let currentCount = countArticleBodyWords(article.intro, enrichedSections);

  if (currentCount < minWords) {
    enrichedSections.push(template.buildSecondarySection(article));
    currentCount = countArticleBodyWords(article.intro, enrichedSections);
  }

  if (currentCount < minWords) {
    const fallbackTemplate =
      contextKey === 'residency'
        ? OFFICIAL_GREECE_CONTEXTS.living
        : OFFICIAL_GREECE_CONTEXTS.residency;
    enrichedSections.push(fallbackTemplate.buildPrimarySection(article));
    currentCount = countArticleBodyWords(article.intro, enrichedSections);
  }

  return {
    enrichedSections,
    originalWordCount,
    finalWordCount: currentCount,
    wasExpanded: true,
    addedWordCount: Math.max(0, currentCount - originalWordCount),
    officialReferences: template.references,
    lawCitations: template.lawCitations,
    legalScope: template.legalScope,
    blufSummary,
    lastReviewedFa: 'آخرین بررسی حقوقی و محتوایی: ۲۰۲۶',
    dateModifiedIso: '2026-04-01',
  };
}
