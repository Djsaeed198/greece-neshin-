import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  Calculator,
  ChevronDown,
  Clock,
  Compass,
  FileText,
  Globe,
  Languages,
  ListChecks,
  MapPin,
  Menu,
  Moon,
  Scale,
  Search,
  ShieldCheck,
  Sun,
  Wallet,
  X,
} from 'lucide-react';
import { IMAGES } from '../data/articlesData';
import { PILLAR_PAGES } from '../data/pillarPagesData';
import type { ToolkitTab } from './ToolkitHub';
import {
  getPillarPath,
  getStaticPagePath,
  getToolPath,
  type ToolPageSlug,
} from '../utils/persianRoutes';
import { Counter, SafeImage } from './MotionPrimitives';

function useAthensClock() {
  const [info, setInfo] = useState<{ time: string; greeting: string }>({
    time: '۱۳:۰۰',
    greeting: 'روز بخیر',
  });

  useEffect(() => {
    const update = () => {
      try {
        const now = new Date();
        const parts = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Europe/Athens',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).formatToParts(now);

        const hourNum = Number(parts.find((p) => p.type === 'hour')?.value ?? 12);
        const minStr = parts.find((p) => p.type === 'minute')?.value ?? '00';
        const hourStr = String(hourNum).padStart(2, '0');
        const faDigits = `${hourStr}:${minStr}`.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);

        let greeting = 'روز بخیر';
        if (hourNum >= 5 && hourNum < 12) greeting = 'صبح بخیر';
        else if (hourNum >= 12 && hourNum < 17) greeting = 'روز بخیر';
        else if (hourNum >= 17 && hourNum < 21) greeting = 'عصر بخیر';
        else greeting = 'شب بخیر';

        setInfo({ time: faDigits, greeting });
      } catch {
        setInfo({ time: '۱۳:۲۹', greeting: 'روز بخیر' });
      }
    };

    update();
    const timer = setInterval(update, 30000);
    return () => clearInterval(timer);
  }, []);

  return info;
}

function GreekFlagIcon() {
  return (
    <svg viewBox="0 0 27 18" className="w-4 h-3 rounded-[2px] shrink-0" aria-hidden="true">
      <rect width="27" height="18" fill="#0D5EAF" />
      <rect y="2" width="27" height="2" fill="#FFFFFF" />
      <rect y="6" width="27" height="2" fill="#FFFFFF" />
      <rect y="10" width="27" height="2" fill="#FFFFFF" />
      <rect y="14" width="27" height="2" fill="#FFFFFF" />
      <rect width="10" height="10" fill="#0D5EAF" />
      <rect x="4" width="2" height="10" fill="#FFFFFF" />
      <rect y="4" width="10" height="2" fill="#FFFFFF" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Block 1: Top Bar (Live Athens Clock - exported for compatibility)          */
/* -------------------------------------------------------------------------- */
export function AthensTopBar() {
  const { time, greeting } = useAthensClock();

  return (
    <div className="h-9 bg-greek-navy text-white text-xs border-b border-white/10">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <Clock className="w-3.5 h-3.5 text-blue-300 shrink-0" />
          <span className="tabular-nums">
            ساعت آتن <strong className="font-bold">{time}</strong> — {greeting}
          </span>
        </div>

        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="hidden sm:inline text-blue-100">
            همیار مستقل فارسی‌زبانان مقیم یونان
          </span>
          <GreekFlagIcon />
          <Globe className="w-3.5 h-3.5 text-blue-200 sm:hidden" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Block 2: Upgraded Sticky Header with Mega-Menu, Tools Menu & Bookmarks     */
/* -------------------------------------------------------------------------- */
export function Header({
  darkMode,
  onToggleDarkMode,
  onOpenSearch,
  onStartAssessment,
  onGoHome,
  onSelectPillar,
  onOpenStaticPage,
  onOpenToolPage,
  onSelectToolkitTab,
  onJumpToSection,
  onOpenBookmarks,
  bookmarksCount = 0,
  activePillarSlug,
  activeStaticPage,
  activeToolSlug,
  isSubPageOpen,
}: {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenSearch: () => void;
  onStartAssessment: () => void;
  onGoHome: () => void;
  onSelectPillar: (slug: string) => void;
  onOpenStaticPage?: (page: 'cities' | 'contact' | 'articles') => void;
  onOpenToolPage?: (slug: ToolPageSlug) => void;
  onSelectToolkitTab?: (tab: ToolkitTab) => void;
  onJumpToSection?: (sectionId: string) => void;
  onOpenBookmarks?: () => void;
  bookmarksCount?: number;
  activePillarSlug: string | null;
  activeStaticPage?: 'cities' | 'contact' | 'articles' | null;
  activeToolSlug?: ToolPageSlug | null;
  isSubPageOpen: boolean;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'pillars' | 'tools' | null>(null);
  const [mobileSection, setMobileSection] = useState<'pillars' | 'tools' | null>('pillars');
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleOpenToolSlug = (slug: ToolPageSlug, fallbackTab?: ToolkitTab, fallbackSection?: string) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    if (onOpenToolPage) {
      onOpenToolPage(slug);
      return;
    }
    if (fallbackTab && onSelectToolkitTab) {
      onSelectToolkitTab(fallbackTab);
      return;
    }
    if (fallbackSection) {
      handleJump(fallbackSection);
    }
  };

  const toolItems: Array<{
    slug: ToolPageSlug;
    label: string;
    desc: string;
    icon: typeof Compass;
    action: () => void;
  }> = [
    {
      slug: 'eligibility',
      label: 'ارزیابی هوشمند مسیر اقامت',
      desc: 'پیشنهاد بهترین مسیر بر اساس بودجه و هدف',
      icon: Compass,
      action: () => handleOpenToolSlug('eligibility', 'eligibility'),
    },
    {
      slug: 'cost-calculator',
      label: 'محاسبه‌گر هزینه زندگی و گلدن ویزا',
      desc: 'برآورد واقعی اجاره، مالیات و هزینه‌های ماهانه',
      icon: Calculator,
      action: () => handleOpenToolSlug('cost-calculator', 'cost'),
    },
    {
      slug: 'checklist',
      label: 'چک‌لیست ۱۰۰ روز اول ورود',
      desc: 'مراحل AFM، AMKA، بانک و ثبت قرارداد',
      icon: ListChecks,
      action: () => handleOpenToolSlug('checklist', 'checklist'),
    },
    {
      slug: 'salary',
      label: 'محاسبه حقوق ۱۴ ماهه یونان',
      desc: 'تبدیل حقوق ناخالص به خالص و عیدی‌ها',
      icon: Wallet,
      action: () => handleOpenToolSlug('salary', 'salary'),
    },
    {
      slug: 'greek-letter',
      label: 'نامه‌نگار اداری یونانی',
      desc: 'تولید متن آماده یونانی برای ادارات و صاحبخانه',
      icon: FileText,
      action: () => handleOpenToolSlug('greek-letter', 'letter'),
    },
    {
      slug: 'route-comparator',
      label: 'مقایسه رودرروی مسیرهای اقامت',
      desc: 'مقایسه همزمان ۲ تا ۳ ویزا در جدول شفاف',
      icon: Scale,
      action: () => handleOpenToolSlug('route-comparator', undefined, 'route-comparator'),
    },
    {
      slug: 'phrasebook',
      label: 'واژه‌نامه و تلفظ اداری یونانی',
      desc: 'اصطلاحات ضروری اداری با پخش تلفظ یونانی',
      icon: Languages,
      action: () => handleOpenToolSlug('phrasebook', undefined, 'greek-phrasebook'),
    },
  ];

  const handleJump = (sectionId: string) => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
    if (onJumpToSection) {
      onJumpToSection(sectionId);
      return;
    }
    if (isSubPageOpen) {
      onGoHome();
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenPillar = (slug: string) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    onSelectPillar(slug);
  };

  const handleOpenTool = (action: () => void) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    action();
  };

  const handleOpenPage = (page: 'cities' | 'contact' | 'articles') => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    if (onOpenStaticPage) {
      onOpenStaticPage(page);
    } else {
      handleJump(page);
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'h-[60px] bg-white/94 dark:bg-greek-darkBg/94 backdrop-blur-md border-b border-[#D6E4F0] dark:border-slate-800 shadow-[0_2px_16px_rgba(8,59,110,0.08)]'
          : 'h-[68px] sm:h-[72px] bg-white dark:bg-greek-darkBg border-b border-[#D6E4F0]/75 dark:border-slate-800/75'
      }`}
    >
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setOpenDropdown(null);
            onGoHome();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2.5 text-lg font-black tracking-tight text-greek-navy dark:text-white whitespace-nowrap shrink-0"
        >
          <span
            aria-hidden="true"
            className="w-8 h-8 rounded-lg bg-greek-blue text-white flex items-center justify-center shrink-0"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
              <path
                d="M4 19h16M6 19v-8m4 8v-8m4 8v-8m4 8v-8M4 11h16L12 5 4 11Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span>یونان‌نشین</span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation with Mega-Menus */}
        <nav
          ref={navRef}
          aria-label="منوی اصلی"
          className="hidden lg:flex items-center gap-4 xl:gap-5 text-[13px] xl:text-sm font-medium text-[#1A1A1A] dark:text-slate-200"
        >
          {/* 1. Home */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              setOpenDropdown(null);
              setMobileMenuOpen(false);
              onGoHome();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`link-underline transition-colors whitespace-nowrap shrink-0 py-1.5 ${
              !isSubPageOpen
                ? 'text-greek-blue dark:text-greek-darkAccent font-bold'
                : 'hover:text-greek-blue dark:hover:text-greek-darkAccent'
            }`}
          >
            خانه
          </a>

          {/* 2. Mega-Menu: 8 Dedicated Pillar Pages */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'pillars'}
              onClick={() => setOpenDropdown((prev) => (prev === 'pillars' ? null : 'pillars'))}
              className={`inline-flex items-center gap-1 py-1.5 transition-colors whitespace-nowrap shrink-0 ${
                (activePillarSlug && activePillarSlug !== 'why-greece-iran') ||
                openDropdown === 'pillars'
                  ? 'text-greek-blue dark:text-greek-darkAccent font-bold'
                  : 'hover:text-greek-blue dark:hover:text-greek-darkAccent'
              }`}
            >
              <span>مهاجرت به یونان</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  openDropdown === 'pillars' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openDropdown === 'pillars' && (
              <div className="absolute top-full right-0 mt-3 w-[640px] rounded-2xl bg-white dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-700 shadow-2xl p-4 z-50 grid grid-cols-12 gap-4">
                <div className="col-span-7 border-l border-[#D6E4F0] dark:border-slate-800 pl-4">
                  <p className="px-2 pb-2 text-[11px] font-bold text-[#5A6B7B] dark:text-slate-400">
                    ۸ صفحه جامع راهنمای مهاجرت و پاسپورت یونان
                  </p>
                  <ul className="space-y-0.5">
                    {PILLAR_PAGES.map((item) => {
                      const isCurrent = activePillarSlug === item.slug;
                      return (
                        <li key={item.slug}>
                          <a
                            href={getPillarPath(item.slug)}
                            onClick={(e) => {
                              e.preventDefault();
                              handleOpenPillar(item.slug);
                            }}
                            className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-xs transition-colors ${
                              isCurrent
                                ? 'bg-greek-blue text-white font-bold'
                                : 'text-[#1A1A1A] dark:text-slate-200 hover:bg-greek-light dark:hover:bg-greek-darkBg font-semibold'
                            }`}
                          >
                            <span className="truncate">
                              <span className="font-mono opacity-75 ml-1.5">{item.number}.</span>
                              {item.title}
                            </span>
                            <span
                              className={`text-[11px] shrink-0 ${
                                isCurrent ? 'text-blue-100' : 'text-[#5A6B7B] dark:text-slate-400'
                              }`}
                            >
                              {item.readingTime}
                            </span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="col-span-5 flex flex-col justify-between">
                  <div>
                    <p className="pb-2 text-[11px] font-bold text-greek-blue dark:text-greek-darkAccent">
                      شروع سریع بر اساس هدف شما
                    </p>
                    <div className="space-y-1.5">
                      <a
                        href={getToolPath('route-comparator')}
                        onClick={(e) => {
                          e.preventDefault();
                          handleOpenToolSlug('route-comparator', undefined, 'route-comparator');
                        }}
                        className="block w-full text-right p-2.5 rounded-xl bg-greek-light/70 dark:bg-greek-darkBg hover:bg-greek-light dark:hover:bg-slate-800 transition-colors"
                      >
                        <span className="block text-xs font-bold text-greek-navy dark:text-white">
                          مقایسه رودرروی ویزاها
                        </span>
                        <span className="block text-[11px] text-[#5A6B7B] dark:text-slate-400 mt-0.5">
                          گلدن ویزا، FIP، دیجیتال نومد و کار
                        </span>
                      </a>

                      <a
                        href={getPillarPath('immigration-methods')}
                        onClick={(e) => {
                          e.preventDefault();
                          handleOpenPillar('immigration-methods');
                        }}
                        className="block w-full text-right p-2.5 rounded-xl bg-slate-50 dark:bg-greek-darkBg hover:bg-greek-light dark:hover:bg-slate-800 transition-colors"
                      >
                        <span className="block text-xs font-bold text-greek-navy dark:text-white">
                          ۶ مسیر قانونی اقامت یونان
                        </span>
                        <span className="block text-[11px] text-[#5A6B7B] dark:text-slate-400 mt-0.5">
                          جزئیات مدارک و شرایط ۲۰۲۵–۲۰۲۶
                        </span>
                      </a>

                      <a
                        href={getToolPath('phrasebook')}
                        onClick={(e) => {
                          e.preventDefault();
                          handleOpenToolSlug('phrasebook', undefined, 'greek-phrasebook');
                        }}
                        className="block w-full text-right p-2.5 rounded-xl bg-slate-50 dark:bg-greek-darkBg hover:bg-greek-light dark:hover:bg-slate-800 transition-colors"
                      >
                        <span className="block text-xs font-bold text-greek-navy dark:text-white">
                          واژه‌نامه اداری و تلفظ یونانی
                        </span>
                        <span className="block text-[11px] text-[#5A6B7B] dark:text-slate-400 mt-0.5">
                          AFM، AMKA، KEP و شماره‌های اضطراری
                        </span>
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenToolSlug('eligibility', 'eligibility')}
                    className="mt-3 w-full inline-flex items-center justify-between px-3 py-2.5 rounded-xl bg-greek-navy text-white text-xs font-bold hover:bg-greek-blue transition-colors"
                  >
                    <span>تست رایگان انتخاب مسیر</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 3. Cities (Standalone Page /شهرها) */}
          <a
            href={getStaticPagePath('cities')}
            onClick={(e) => {
              e.preventDefault();
              handleOpenPage('cities');
            }}
            className={`link-underline transition-colors whitespace-nowrap shrink-0 py-1.5 ${
              activeStaticPage === 'cities'
                ? 'text-greek-blue dark:text-greek-darkAccent font-bold'
                : 'hover:text-greek-blue dark:hover:text-greek-darkAccent'
            }`}
          >
            شهرها
          </a>

          {/* 4. Interactive Tools Dropdown (7 Standalone Tool Pages) */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'tools'}
              onClick={() => setOpenDropdown((prev) => (prev === 'tools' ? null : 'tools'))}
              className={`inline-flex items-center gap-1 py-1.5 transition-colors whitespace-nowrap shrink-0 ${
                activeToolSlug || openDropdown === 'tools'
                  ? 'text-greek-blue dark:text-greek-darkAccent font-bold'
                  : 'hover:text-greek-blue dark:hover:text-greek-darkAccent'
              }`}
            >
              <span>ابزارهای کاربردی</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  openDropdown === 'tools' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openDropdown === 'tools' && (
              <div className="absolute top-full right-0 mt-3 w-[480px] rounded-2xl bg-white dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-700 shadow-2xl p-3 z-50">
                <p className="px-2.5 pt-1 pb-2 text-[11px] font-bold text-[#5A6B7B] dark:text-slate-400">
                  ۷ صفحه اختصاصی ابزارهای محاسبه، مقایسه و زندگی در یونان
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {toolItems.map((tool) => {
                    const Icon = tool.icon;
                    const isCurrent = activeToolSlug === tool.slug;
                    return (
                      <a
                        key={tool.slug}
                        href={getToolPath(tool.slug)}
                        onClick={(e) => {
                          e.preventDefault();
                          handleOpenTool(tool.action);
                        }}
                        className={`text-right p-2.5 rounded-xl transition-colors flex items-start gap-2.5 ${
                          isCurrent
                            ? 'bg-greek-blue text-white'
                            : 'hover:bg-greek-light dark:hover:bg-greek-darkBg'
                        }`}
                      >
                        <span
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                            isCurrent
                              ? 'bg-white/20 text-white'
                              : 'bg-greek-light dark:bg-slate-800 text-greek-blue dark:text-greek-darkAccent'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <span className="min-w-0">
                          <span
                            className={`block text-xs font-bold leading-snug ${
                              isCurrent ? 'text-white' : 'text-greek-navy dark:text-white'
                            }`}
                          >
                            {tool.label}
                          </span>
                          <span
                            className={`block text-[11px] mt-0.5 leading-4 ${
                              isCurrent ? 'text-blue-100' : 'text-[#5A6B7B] dark:text-slate-400'
                            }`}
                          >
                            {tool.desc}
                          </span>
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* 5. News & Articles (Standalone Page /اخبار-و-مقالات) */}
          <a
            href={getStaticPagePath('articles')}
            onClick={(e) => {
              e.preventDefault();
              handleOpenPage('articles');
            }}
            className={`link-underline transition-colors whitespace-nowrap shrink-0 py-1.5 ${
              activeStaticPage === 'articles'
                ? 'text-greek-blue dark:text-greek-darkAccent font-bold'
                : 'hover:text-greek-blue dark:hover:text-greek-darkAccent'
            }`}
          >
            اخبار و مقالات
          </a>

          {/* 6. About Younan-Neshin (/درباره-یونان-نشین) */}
          <a
            href={getPillarPath('why-greece-iran')}
            onClick={(e) => {
              e.preventDefault();
              handleOpenPillar('why-greece-iran');
            }}
            className={`link-underline transition-colors whitespace-nowrap shrink-0 py-1.5 ${
              activePillarSlug === 'why-greece-iran'
                ? 'text-greek-blue dark:text-greek-darkAccent font-bold'
                : 'hover:text-greek-blue dark:hover:text-greek-darkAccent'
            }`}
          >
            درباره یونان‌نشین
          </a>

          {/* 7. Contact Us (Standalone Page /تماس-با-ما) */}
          <a
            href={getStaticPagePath('contact')}
            onClick={(e) => {
              e.preventDefault();
              handleOpenPage('contact');
            }}
            className={`link-underline transition-colors whitespace-nowrap shrink-0 py-1.5 ${
              activeStaticPage === 'contact'
                ? 'text-greek-blue dark:text-greek-darkAccent font-bold'
                : 'hover:text-greek-blue dark:hover:text-greek-darkAccent'
            }`}
          >
            تماس با ما
          </a>
        </nav>

        {/* Zone 3: Utilities + Primary CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="جستجو در صفحات و مقالات (Ctrl+K)"
            title="جستجو (Ctrl+K)"
            className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#D6E4F0] dark:border-slate-700 text-[#5A6B7B] dark:text-slate-300 hover:border-greek-blue hover:text-greek-blue dark:hover:text-greek-darkAccent transition-colors"
          >
            <Search className="w-4 h-4" />
          </button>

          {onOpenBookmarks && (
            <button
              type="button"
              onClick={onOpenBookmarks}
              aria-label={`لیست مطالعه من (${bookmarksCount} مقاله)`}
              title="لیست مطالعه من"
              className="relative inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#D6E4F0] dark:border-slate-700 text-[#5A6B7B] dark:text-slate-300 hover:border-greek-blue hover:text-greek-blue dark:hover:text-greek-darkAccent transition-colors"
            >
              <Bookmark className="w-4 h-4" />
              {bookmarksCount > 0 && (
                <span className="absolute -top-1 -left-1 min-w-[18px] h-[18px] px-1 rounded-full bg-greek-blue text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {bookmarksCount.toLocaleString('fa-IR')}
                </span>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={darkMode ? 'تغییر به حالت روشن' : 'تغییر به حالت تیره'}
            className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#D6E4F0] dark:border-slate-700 text-[#5A6B7B] dark:text-slate-300 hover:border-greek-blue hover:text-greek-blue dark:hover:text-greek-darkAccent transition-colors"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => {
              onStartAssessment();
              setMobileMenuOpen(false);
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-bold text-white bg-greek-blue hover:bg-greek-navy hover:-translate-y-0.5 rounded-full transition-all whitespace-nowrap shrink-0"
          >
            ارزیابی مسیر
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="باز کردن منو"
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#D6E4F0] dark:border-slate-700 text-slate-700 dark:text-slate-200"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Upgraded Mobile Accordion Slide Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[60px] bottom-0 z-50 bg-greek-navy/40 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white dark:bg-greek-darkBg border-b border-[#D6E4F0] dark:border-slate-800 px-4 py-4 space-y-2 shadow-xl">
            {/* Top Primary Mobile Links */}
            <div className="grid grid-cols-2 gap-1.5 border-b border-[#D6E4F0] dark:border-slate-800 pb-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setOpenDropdown(null);
                  onGoHome();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`text-right px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                  !isSubPageOpen
                    ? 'bg-greek-blue text-white'
                    : 'text-[#1A1A1A] dark:text-slate-100 bg-slate-50 dark:bg-greek-darkCard hover:bg-greek-light'
                }`}
              >
                خانه
              </button>
              <button
                type="button"
                onClick={() => handleOpenPage('cities')}
                className={`text-right px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                  activeStaticPage === 'cities'
                    ? 'bg-greek-blue text-white'
                    : 'text-[#1A1A1A] dark:text-slate-100 bg-slate-50 dark:bg-greek-darkCard hover:bg-greek-light'
                }`}
              >
                شهرها
              </button>
              <button
                type="button"
                onClick={() => handleOpenPage('articles')}
                className={`text-right px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                  activeStaticPage === 'articles'
                    ? 'bg-greek-blue text-white'
                    : 'text-[#1A1A1A] dark:text-slate-100 bg-slate-50 dark:bg-greek-darkCard hover:bg-greek-light'
                }`}
              >
                اخبار و مقالات
              </button>
              <button
                type="button"
                onClick={() => handleOpenPillar('why-greece-iran')}
                className={`text-right px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                  activePillarSlug === 'why-greece-iran'
                    ? 'bg-greek-blue text-white'
                    : 'text-[#1A1A1A] dark:text-slate-100 bg-slate-50 dark:bg-greek-darkCard hover:bg-greek-light'
                }`}
              >
                درباره یونان‌نشین
              </button>
              <button
                type="button"
                onClick={() => handleOpenPage('contact')}
                className={`col-span-2 text-right px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                  activeStaticPage === 'contact'
                    ? 'bg-greek-blue text-white'
                    : 'text-[#1A1A1A] dark:text-slate-100 bg-slate-50 dark:bg-greek-darkCard hover:bg-greek-light'
                }`}
              >
                تماس با ما
              </button>
            </div>

            {/* Group 1: 8 Pillar Pages Accordion */}
            <div className="border-b border-[#D6E4F0] dark:border-slate-800 pb-2">
              <button
                type="button"
                onClick={() =>
                  setMobileSection((prev) => (prev === 'pillars' ? null : 'pillars'))
                }
                className="w-full flex items-center justify-between px-3 py-2 text-xs font-extrabold text-greek-blue dark:text-greek-darkAccent"
              >
                <span>۸ صفحه تخصصی مهاجرت به یونان</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileSection === 'pillars' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileSection === 'pillars' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 mt-1">
                  {PILLAR_PAGES.map((item) => (
                    <a
                      key={item.slug}
                      href={getPillarPath(item.slug)}
                      onClick={(e) => {
                        e.preventDefault();
                        handleOpenPillar(item.slug);
                      }}
                      className={`block px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                        activePillarSlug === item.slug
                          ? 'bg-greek-blue text-white'
                          : 'text-[#1A1A1A] dark:text-slate-100 hover:bg-greek-light dark:hover:bg-greek-darkCard'
                      }`}
                    >
                      {item.number}. {item.title}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Group 2: Tools Accordion */}
            <div className="border-b border-[#D6E4F0] dark:border-slate-800 pb-2">
              <button
                type="button"
                onClick={() => setMobileSection((prev) => (prev === 'tools' ? null : 'tools'))}
                className="w-full flex items-center justify-between px-3 py-2 text-xs font-extrabold text-greek-navy dark:text-white"
              >
                <span>ابزارهای محاسبه و مقایسه ({toolItems.length.toLocaleString('fa-IR')})</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileSection === 'tools' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileSection === 'tools' && (
                <div className="space-y-1 mt-1">
                  {toolItems.map((tool) => (
                    <a
                      key={tool.slug}
                      href={getToolPath(tool.slug)}
                      onClick={(e) => {
                        e.preventDefault();
                        handleOpenTool(tool.action);
                      }}
                      className={`block w-full text-right px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                        activeToolSlug === tool.slug
                          ? 'bg-greek-blue text-white'
                          : 'text-[#1A1A1A] dark:text-slate-200 hover:bg-greek-light dark:hover:bg-greek-darkCard'
                      }`}
                    >
                      {tool.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Secondary quick links */}
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => handleOpenPillar('immigration-methods')}
                className="text-right px-3 py-2.5 rounded-xl text-xs font-bold text-[#1A1A1A] dark:text-slate-100 bg-slate-50 dark:bg-greek-darkCard hover:bg-greek-light"
              >
                مسیرهای اقامت
              </button>
              <button
                type="button"
                onClick={() => handleOpenToolSlug('route-comparator', undefined, 'route-comparator')}
                className="text-right px-3 py-2.5 rounded-xl text-xs font-bold text-[#1A1A1A] dark:text-slate-100 bg-slate-50 dark:bg-greek-darkCard hover:bg-greek-light"
              >
                مقایسه ویزاها
              </button>
              <button
                type="button"
                onClick={() => handleOpenToolSlug('phrasebook', undefined, 'greek-phrasebook')}
                className="text-right px-3 py-2.5 rounded-xl text-xs font-bold text-[#1A1A1A] dark:text-slate-100 bg-slate-50 dark:bg-greek-darkCard hover:bg-greek-light"
              >
                واژه‌نامه و پورتال‌ها
              </button>
              <button
                type="button"
                onClick={() => handleOpenPillar('greece-passport')}
                className="text-right px-3 py-2.5 rounded-xl text-xs font-bold text-[#1A1A1A] dark:text-slate-100 bg-slate-50 dark:bg-greek-darkCard hover:bg-greek-light"
              >
                اخذ پاسپورت یونان
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onStartAssessment();
                setMobileMenuOpen(false);
              }}
              className="w-full mt-2 px-5 py-3 rounded-full bg-greek-blue text-white text-sm font-bold"
            >
              شروع ارزیابی مسیر
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

/* -------------------------------------------------------------------------- */
/* Block 3: Two-Column Hero Section + 4-Column CountUp Stats Bar              */
/* -------------------------------------------------------------------------- */
export function HeroSection({
  onStartAssessment,
  onOpenGuides,
  onOpenSearch,
}: {
  onStartAssessment: () => void;
  onOpenGuides: () => void;
  onOpenSearch: () => void;
}) {
  const shouldReduce = useReducedMotion();
  const { time, greeting } = useAthensClock();
  const headline = 'راهنمای صادقانهٔ زندگی در یونان — بدون دفتر مهاجرتی، بدون تعارف';
  const words = headline.split(' ');

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#F5FAFE] to-greek-light dark:from-greek-darkBg dark:via-[#0D2136] dark:to-greek-darkCard"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-20 lg:pt-14 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Right Column (RTL Start): Text & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-greek-blue dark:text-greek-darkAccent mb-4">
              <span>راهنمای مستقل و رایگان</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[#5A6B7B] dark:text-slate-400">greece-iran.ir</span>
            </div>

            <h1 className="text-[32px] sm:text-[38px] lg:text-[44px] font-black text-greek-navy dark:text-white leading-[1.42] tracking-[-0.02em] mb-5 flex flex-wrap gap-x-2.5 gap-y-1">
              {words.map((word, idx) => (
                <span key={`${word}-${idx}`} className="overflow-hidden inline-block">
                  <motion.span
                    initial={shouldReduce ? { opacity: 0 } : { y: '100%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.45,
                      delay: shouldReduce ? 0 : idx * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={shouldReduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: shouldReduce ? 0 : 0.38 }}
              className="text-base sm:text-[17px] text-[#5A6B7B] dark:text-slate-300 leading-[1.9] max-w-2xl mb-7"
            >
              ما نه دفتر مهاجرتی هستیم، نه مشاور فروش. یک راهنمای مستقل که همهٔ مسیرهای اقامت،
              هزینه‌های واقعی و قوانین یونان را شفاف در اختیارتان می‌گذارد.
            </motion.p>

            <motion.div
              initial={shouldReduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: shouldReduce ? 0 : 0.6 }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={onStartAssessment}
                className="px-6 py-3.5 rounded-xl bg-greek-blue hover:bg-greek-navy text-white font-bold text-sm sm:text-base shadow-[0_8px_24px_rgba(13,94,175,0.22)] hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0"
              >
                شروع ارزیابی مسیر
              </button>

              <button
                type="button"
                onClick={onOpenGuides}
                className="px-6 py-3.5 rounded-xl border border-greek-blue text-greek-blue dark:text-greek-darkAccent dark:border-greek-darkAccent hover:bg-greek-blue hover:text-white font-bold text-sm sm:text-base transition-colors whitespace-nowrap shrink-0"
              >
                مشاهده راهنماها
              </button>

              <button
                type="button"
                onClick={onOpenSearch}
                className="inline-flex items-center gap-2 px-3.5 py-3 text-xs sm:text-sm font-medium text-[#5A6B7B] dark:text-slate-300 hover:text-greek-blue dark:hover:text-greek-darkAccent transition-colors whitespace-nowrap shrink-0"
              >
                <Search className="w-4 h-4" />
                <span>جستجو</span>
                <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[11px] font-mono rounded border border-[#D6E4F0] dark:border-slate-700">
                  Ctrl+K
                </kbd>
              </button>
            </motion.div>

            {/* Quiet inline trust metadata */}
            <div className="mt-6 flex flex-wrap items-center gap-2 text-xs font-medium text-[#5A6B7B] dark:text-slate-400">
              <span>۱۰۰٪ منابع رسمی</span>
              <span aria-hidden="true">·</span>
              <span>بدون ثبت‌نام</span>
              <span aria-hidden="true">·</span>
              <span>بدون تبلیغ دفتر مهاجرتی</span>
            </div>
          </div>

          {/* Left Column (RTL End): Rounded 24px Editorial Photo with Ken Burns + Live Athens Clock */}
          <motion.div
            initial={shouldReduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: shouldReduce ? 0 : 0.25 }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[280px] lg:min-h-[400px] rounded-[24px] overflow-hidden border border-[#D6E4F0] dark:border-slate-700 shadow-[0_12px_36px_rgba(13,94,175,0.14)]">
              <SafeImage
                src={IMAGES.heroAthens}
                alt="نمای مدرن آتن و آکروپولیس در نور طلایی مدیترانه زیر آسمان آبی یونان"
                loading="eager"
                className={`w-full h-full object-cover ${
                  shouldReduce ? '' : 'animate-ken-burns'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-greek-navy/85 via-greek-navy/15 to-transparent" />

              {/* Floating Live Athens Clock Card */}
              <div className="absolute bottom-4 inset-x-4 p-3.5 rounded-2xl bg-white/94 dark:bg-greek-darkBg/92 backdrop-blur-md border border-white/60 dark:border-slate-700 flex items-center justify-between gap-3 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-greek-light dark:bg-greek-darkCard text-greek-blue dark:text-greek-darkAccent flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-medium text-[#5A6B7B] dark:text-slate-400">
                      ساعت زنده آتن ({greeting})
                    </p>
                    <p className="text-base font-black text-greek-navy dark:text-white tabular-nums">
                      {time}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-mono text-[#5A6B7B] dark:text-slate-400" dir="ltr">
                  Europe/Athens
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle Mediterranean SVG Wave */}
      <div className="absolute bottom-0 inset-x-0 overflow-hidden leading-none pointer-events-none">
        <div className={`flex w-[200%] ${shouldReduce ? '' : 'animate-wave'}`}>
          {[0, 1].map((i) => (
            <svg
              key={i}
              viewBox="0 0 1440 72"
              className="w-1/2 h-10 md:h-14 text-white dark:text-greek-darkBg fill-current"
              preserveAspectRatio="none"
            >
              <path d="M0,32 C240,72 480,0 720,36 C960,72 1200,8 1440,40 L1440,72 L0,72 Z" />
            </svg>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Block 3B: Full-Width 4-Column Stats Bar (CountUp)                          */
/* -------------------------------------------------------------------------- */
export function TrustStatsBar() {
  const stats = [
    {
      value: 6,
      suffix: ' مسیر',
      label: 'مسیرهای اصلی اقامت',
      sub: 'گلدن ویزا، FIP، دانشجویی، کاری و نومد',
      icon: Compass,
    },
    {
      value: 8,
      suffix: ' راهنما',
      label: 'راهنماهای کاربردی زندگی',
      sub: 'AFM، AMKA، مسکن، کار، مدرسه و زبان',
      icon: BookOpen,
    },
    {
      value: 6,
      suffix: ' شهر',
      label: 'پوشش شهرهای یونان',
      sub: 'آتن، سالونیک، پاتراس، هراکلیون، یوانینا و رودس',
      icon: MapPin,
    },
    {
      value: 100,
      suffix: '٪',
      label: 'منابع رسمی یونان',
      sub: 'لینک مستقیم به gov.gr و migration.gov.gr',
      icon: ShieldCheck,
    },
  ];

  return (
    <section
      aria-label="آمار کلیدی یونان‌نشین"
      className="bg-white dark:bg-greek-darkBg border-b border-[#D6E4F0] dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x lg:divide-x-reverse divide-[#D6E4F0] dark:divide-slate-800">
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="px-4 py-4 lg:py-2 flex flex-col items-start gap-1.5"
              >
                <Icon className="w-5 h-5 text-greek-blue dark:text-greek-darkAccent mb-1" />
                <div className="text-2xl sm:text-3xl font-black text-greek-navy dark:text-white">
                  <Counter target={item.value} suffix={item.suffix} />
                </div>
                <div className="text-sm font-bold text-[#1A1A1A] dark:text-slate-100">
                  {item.label}
                </div>
                <div className="text-xs text-[#5A6B7B] dark:text-slate-400 leading-5">
                  {item.sub}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
