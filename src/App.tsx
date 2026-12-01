import { useCallback, useEffect, useMemo, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { ARTICLES } from './data/articlesData';
import { PILLAR_PAGES } from './data/pillarPagesData';
import {
  Header,
  HeroSection,
  TrustStatsBar,
} from './components/HeaderAndHero';
import {
  BookmarksDrawer,
  NewsTrackerBar,
  useBookmarks,
} from './components/NewsTrackerBar';
import { GreecePracticalUpgrades } from './components/GreecePracticalUpgrades';
import {
  HomeFaqSection,
  KnowledgeCenterSection,
  PrivacyNoticeBanner,
  QuickGuidesSection,
  WhyGreeceIranSection,
} from './components/HomeBlocks';
import { LiveSearchModal } from './components/LiveSearchModal';
import { ToolkitHub, ToolkitTab } from './components/ToolkitHub';
import {
  CityMapAndChartSection,
  MigrationTimelineSection,
  ResidencyTracksSection,
} from './components/CityMapAndTimeline';
import { ArticlesSection } from './components/ArticlesSection';
import {
  AdminDirectorySection,
  BackToTopButton,
  ConsultationAndFooter,
  SiteFooter,
  TestimonialsSection,
} from './components/AdminDirectoryAndFooter';
import { PostLayoutView } from './components/PostLayoutView';
import { PillarPageManager } from './components/PillarPageManager';
import { PillarPagesHubSection } from './components/PillarPagesHubSection';
import { CitiesPage } from './components/CitiesPage';
import { ContactPage } from './components/ContactPage';
import { ArticlesArchivePage } from './components/ArticlesArchivePage';
import { ToolPageView } from './components/ToolPageView';
import {
  getArticlePath,
  getPillarPath,
  getStaticPagePath,
  getToolPath,
  resolveArticleSlugFromPath,
  resolvePillarSlugFromPath,
  resolveStaticPageFromPath,
  resolveToolSlugFromPath,
  safeDecodePath,
  StaticPageKey,
  ToolPageSlug,
} from './utils/persianRoutes';

const DEFAULT_TITLE = 'یونان‌نشین | راهنمای جامع زندگی، اقامت و امور اداری در یونان';

const VALID_ARTICLE_SLUGS = new Set(ARTICLES.map((a) => a.slug));

const TOOLKIT_TAB_TO_SLUG: Record<ToolkitTab, ToolPageSlug> = {
  eligibility: 'eligibility',
  cost: 'cost-calculator',
  checklist: 'checklist',
  salary: 'salary',
  letter: 'greek-letter',
};

function parseRouteFromPath(pathname: string): {
  pillarSlug: string | null;
  articleSlug: string | null;
  staticPage: StaticPageKey | null;
  toolSlug: ToolPageSlug | null;
  canonicalPath: string;
} {
  const staticPage = resolveStaticPageFromPath(pathname);
  if (staticPage) {
    return {
      pillarSlug: null,
      articleSlug: null,
      staticPage,
      toolSlug: null,
      canonicalPath: getStaticPagePath(staticPage),
    };
  }

  const toolSlug = resolveToolSlugFromPath(pathname);
  if (toolSlug) {
    return {
      pillarSlug: null,
      articleSlug: null,
      staticPage: null,
      toolSlug,
      canonicalPath: getToolPath(toolSlug),
    };
  }

  const articleSlug = resolveArticleSlugFromPath(pathname, VALID_ARTICLE_SLUGS);
  if (articleSlug) {
    const art = ARTICLES.find((a) => a.slug === articleSlug);
    return {
      pillarSlug: null,
      articleSlug,
      staticPage: null,
      toolSlug: null,
      canonicalPath: getArticlePath(articleSlug, art?.title),
    };
  }

  const pillarSlug = resolvePillarSlugFromPath(pathname);
  if (pillarSlug && PILLAR_PAGES.some((p) => p.slug === pillarSlug)) {
    return {
      pillarSlug,
      articleSlug: null,
      staticPage: null,
      toolSlug: null,
      canonicalPath: getPillarPath(pillarSlug),
    };
  }

  return {
    pillarSlug: null,
    articleSlug: null,
    staticPage: null,
    toolSlug: null,
    canonicalPath: '/',
  };
}

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      const saved = localStorage.getItem('younan_theme');
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
    } catch {
      // ignore storage access issues
    }
    return false;
  });

  const initialRoute = useMemo(() => {
    if (typeof window === 'undefined') {
      return {
        pillarSlug: null,
        articleSlug: null,
        staticPage: null,
        toolSlug: null,
        canonicalPath: '/',
      };
    }
    return parseRouteFromPath(window.location.pathname);
  }, []);

  const [searchOpen, setSearchOpen] = useState(false);
  const [bookmarksOpen, setBookmarksOpen] = useState(false);
  const [activeToolkitTab, setActiveToolkitTab] = useState<ToolkitTab>('eligibility');
  const [activePillarSlug, setActivePillarSlug] = useState<string | null>(initialRoute.pillarSlug);
  const [activeArticleSlug, setActiveArticleSlug] = useState<string | null>(
    initialRoute.articleSlug
  );
  const [activeStaticPage, setActiveStaticPage] = useState<StaticPageKey | null>(
    initialRoute.staticPage
  );
  const [activeToolSlug, setActiveToolSlug] = useState<ToolPageSlug | null>(
    initialRoute.toolSlug
  );
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [consultSummary, setConsultSummary] = useState('');
  const { savedSlugs, toggleBookmark, isBookmarked, clearBookmarks } = useBookmarks();

  const { scrollYProgress } = useScroll();
  const scrollScaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30 });

  // Normalize initial legacy English URLs to canonical Persian URLs
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const decoded = safeDecodePath(window.location.pathname);
    if (initialRoute.canonicalPath !== '/' && decoded !== initialRoute.canonicalPath) {
      window.history.replaceState({}, '', initialRoute.canonicalPath);
    }
  }, [initialRoute.canonicalPath]);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('younan_theme', darkMode ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [darkMode]);

  // Listen for browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      const parsed = parseRouteFromPath(window.location.pathname);
      setActivePillarSlug(parsed.pillarSlug);
      setActiveArticleSlug(parsed.articleSlug);
      setActiveStaticPage(parsed.staticPage);
      setActiveToolSlug(parsed.toolSlug);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Global Ctrl+K / Cmd+K search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const activeArticle = useMemo(
    () => (activeArticleSlug ? ARTICLES.find((a) => a.slug === activeArticleSlug) ?? null : null),
    [activeArticleSlug]
  );

  // Reset homepage title when no subpage is open
  useEffect(() => {
    if (!activePillarSlug && !activeArticle && !activeStaticPage && !activeToolSlug) {
      document.title = DEFAULT_TITLE;
    }
  }, [activePillarSlug, activeArticle, activeStaticPage, activeToolSlug]);

  const pushUrl = useCallback((path: string) => {
    if (typeof window !== 'undefined' && safeDecodePath(window.location.pathname) !== path) {
      window.history.pushState({}, '', path);
    }
  }, []);

  const handleGoHome = useCallback(() => {
    setActivePillarSlug(null);
    setActiveArticleSlug(null);
    setActiveStaticPage(null);
    setActiveToolSlug(null);
    pushUrl('/');
  }, [pushUrl]);

  const handleOpenPillar = useCallback(
    (slug: string) => {
      setActiveArticleSlug(null);
      setActiveStaticPage(null);
      setActiveToolSlug(null);
      setActivePillarSlug(slug);
      pushUrl(getPillarPath(slug));
    },
    [pushUrl]
  );

  const handleOpenArticle = useCallback(
    (slug: string) => {
      const art = ARTICLES.find((a) => a.slug === slug);
      setActivePillarSlug(null);
      setActiveStaticPage(null);
      setActiveToolSlug(null);
      setActiveArticleSlug(slug);
      pushUrl(getArticlePath(slug, art?.title));
    },
    [pushUrl]
  );

  const handleOpenStaticPage = useCallback(
    (page: StaticPageKey) => {
      setActivePillarSlug(null);
      setActiveArticleSlug(null);
      setActiveToolSlug(null);
      setActiveStaticPage(page);
      pushUrl(getStaticPagePath(page));
    },
    [pushUrl]
  );

  const handleOpenToolPage = useCallback(
    (slug: ToolPageSlug) => {
      setActivePillarSlug(null);
      setActiveArticleSlug(null);
      setActiveStaticPage(null);
      setActiveToolSlug(slug);
      pushUrl(getToolPath(slug));
    },
    [pushUrl]
  );

  const jumpToToolkit = useCallback(
    (tab: ToolkitTab) => {
      setActiveToolkitTab(tab);
      handleOpenToolPage(TOOLKIT_TAB_TO_SLUG[tab]);
    },
    [handleOpenToolPage]
  );

  const scrollToSection = useCallback(
    (id: string) => {
      setActivePillarSlug(null);
      setActiveArticleSlug(null);
      setActiveStaticPage(null);
      setActiveToolSlug(null);
      pushUrl('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    },
    [pushUrl]
  );

  const handleRequestConsult = useCallback(
    (summary: string) => {
      setConsultSummary(summary);
      setActivePillarSlug(null);
      setActiveArticleSlug(null);
      setActiveToolSlug(null);
      setActiveStaticPage('contact');
      pushUrl(getStaticPagePath('contact'));
    },
    [pushUrl]
  );

  const handleSelectTag = useCallback(
    (tag: string) => {
      setSelectedTag(tag);
      setActivePillarSlug(null);
      setActiveArticleSlug(null);
      setActiveToolSlug(null);
      setActiveStaticPage('articles');
      pushUrl(getStaticPagePath('articles'));
    },
    [pushUrl]
  );

  const isSubPageOpen = Boolean(
    activePillarSlug || activeArticle || activeStaticPage || activeToolSlug
  );

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-white dark:bg-greek-darkBg text-[#1A1A1A] dark:text-slate-100 transition-colors duration-300"
    >
      {/* Top Scroll Reading Progress Bar */}
      {!isSubPageOpen && (
        <motion.div
          style={{ scaleX: scrollScaleX, transformOrigin: '100% 50%' }}
          className="fixed top-0 inset-x-0 h-[3px] bg-greek-blue dark:bg-greek-darkAccent z-50 pointer-events-none"
        />
      )}

      {/* Block 1: Slider News & Articles Tracker Bar (Above Main Menu) */}
      <NewsTrackerBar
        articles={ARTICLES}
        onSelectArticle={handleOpenArticle}
        onViewAllNews={() => handleOpenStaticPage('articles')}
      />

      {/* Block 2: Upgraded Sticky Shrinking Header with Mega-Menu & Bookmarks */}
      <Header
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        onOpenSearch={() => setSearchOpen(true)}
        onStartAssessment={() => handleOpenToolPage('eligibility')}
        onGoHome={handleGoHome}
        onSelectPillar={handleOpenPillar}
        onOpenStaticPage={handleOpenStaticPage}
        onOpenToolPage={handleOpenToolPage}
        onSelectToolkitTab={jumpToToolkit}
        onJumpToSection={scrollToSection}
        onOpenBookmarks={() => setBookmarksOpen(true)}
        bookmarksCount={savedSlugs.length}
        activePillarSlug={activePillarSlug}
        activeStaticPage={activeStaticPage}
        activeToolSlug={activeToolSlug}
        isSubPageOpen={isSubPageOpen}
      />

      {activeToolSlug ? (
        <main>
          <ToolPageView
            toolSlug={activeToolSlug}
            onSelectTool={handleOpenToolPage}
            onBackHome={handleGoHome}
            onOpenArticle={handleOpenArticle}
            onOpenPillar={handleOpenPillar}
            onRequestConsult={handleRequestConsult}
            onOpenCities={() => handleOpenStaticPage('cities')}
          />
          <SiteFooter
            onSelectToolkitTab={jumpToToolkit}
            onOpenArticle={handleOpenArticle}
            onSelectPillar={handleOpenPillar}
          />
        </main>
      ) : activeStaticPage === 'cities' ? (
        <main>
          <CitiesPage
            onBackHome={handleGoHome}
            onSelectToolkitTab={jumpToToolkit}
            onOpenPillar={handleOpenPillar}
            onOpenContact={() => handleOpenStaticPage('contact')}
          />
          <SiteFooter
            onSelectToolkitTab={jumpToToolkit}
            onOpenArticle={handleOpenArticle}
            onSelectPillar={handleOpenPillar}
          />
        </main>
      ) : activeStaticPage === 'contact' ? (
        <main>
          <ContactPage
            prefilledSummary={consultSummary}
            onBackHome={handleGoHome}
            onSelectToolkitTab={jumpToToolkit}
            onOpenCities={() => handleOpenStaticPage('cities')}
          />
          <SiteFooter
            onSelectToolkitTab={jumpToToolkit}
            onOpenArticle={handleOpenArticle}
            onSelectPillar={handleOpenPillar}
          />
        </main>
      ) : activeStaticPage === 'articles' ? (
        <main>
          <ArticlesArchivePage
            articles={ARTICLES}
            selectedTag={selectedTag}
            onClearTag={() => setSelectedTag(null)}
            onSelectTag={handleSelectTag}
            onSelectArticle={handleOpenArticle}
            onBackHome={handleGoHome}
            onOpenCities={() => handleOpenStaticPage('cities')}
            onOpenContact={() => handleOpenStaticPage('contact')}
            isBookmarked={isBookmarked}
            onToggleBookmark={toggleBookmark}
          />
          <SiteFooter
            onSelectToolkitTab={jumpToToolkit}
            onOpenArticle={handleOpenArticle}
            onSelectPillar={handleOpenPillar}
          />
        </main>
      ) : activePillarSlug ? (
        <main>
          <PillarPageManager
            slug={activePillarSlug}
            onBackHome={handleGoHome}
            onSelectPillar={handleOpenPillar}
            onSelectArticle={handleOpenArticle}
            onSelectTag={handleSelectTag}
            onOpenTool={jumpToToolkit}
            onRequestConsult={handleRequestConsult}
          />
          <SiteFooter
            onSelectToolkitTab={jumpToToolkit}
            onOpenArticle={handleOpenArticle}
            onSelectPillar={handleOpenPillar}
          />
        </main>
      ) : activeArticle ? (
        <main>
          <PostLayoutView
            article={activeArticle}
            allArticles={ARTICLES}
            onBack={handleGoHome}
            onSelectArticle={handleOpenArticle}
            onRequestConsult={handleRequestConsult}
            onSelectTag={handleSelectTag}
            isBookmarked={isBookmarked(activeArticle.slug)}
            onToggleBookmark={() => toggleBookmark(activeArticle.slug)}
          />
          <SiteFooter
            onSelectToolkitTab={jumpToToolkit}
            onOpenArticle={handleOpenArticle}
            onSelectPillar={handleOpenPillar}
          />
        </main>
      ) : (
        <main>
          {/* Block 3: Hero + CountUp Stats Bar */}
          <HeroSection
            onStartAssessment={() => jumpToToolkit('eligibility')}
            onOpenGuides={() => scrollToSection('pillar-pages')}
            onOpenSearch={() => setSearchOpen(true)}
          />
          <TrustStatsBar />

          {/* Dedicated 8 Standalone Pillar Pages Hub */}
          <PillarPagesHubSection onSelectPillar={handleOpenPillar} />

          {/* Block 4: Why Greece-Iran? (6 Features) */}
          <WhyGreeceIranSection />

          {/* Block 5: 6 Residency Routes */}
          <ResidencyTracksSection
            onOpenArticle={handleOpenArticle}
            onJumpToCalculator={() => jumpToToolkit('cost')}
          />

          {/* Upgraded Practical Tools: Residency Route Comparator, Greek Phrasebook & Emergency Numbers */}
          <GreecePracticalUpgrades
            onOpenArticle={handleOpenArticle}
            onOpenToolPage={handleOpenToolPage}
          />

          {/* Block 6: 6 Practical Guides with Official Greek Gov Links */}
          <QuickGuidesSection
            onOpenArticle={handleOpenArticle}
            onOpenChecklist={() => jumpToToolkit('checklist')}
          />

          {/* Interactive 5-Tool Hub (Eligibility, Cost/Golden Visa, 100-Day Checklist, 14-Salary, Greek Letter) */}
          <ToolkitHub
            activeTab={activeToolkitTab}
            onTabChange={setActiveToolkitTab}
            onOpenArticle={handleOpenArticle}
            onRequestConsult={handleRequestConsult}
            onOpenToolPage={handleOpenToolPage}
          />

          {/* Block 7: Knowledge Center (4 Photo Cards + Interactive Modals) */}
          <KnowledgeCenterSection onScrollToArticles={() => scrollToSection('articles')} />

          {/* 36 Seeded News & Articles Catalog */}
          <ArticlesSection
            articles={ARTICLES}
            onSelectArticle={handleOpenArticle}
            onOpenSearch={() => setSearchOpen(true)}
            selectedTag={selectedTag}
            onClearTag={() => setSelectedTag(null)}
            onSelectTag={handleSelectTag}
            isBookmarked={isBookmarked}
            onToggleBookmark={toggleBookmark}
          />

          {/* Interactive City Map + Cost Chart + Migration Timeline + Admin Directory + Testimonials */}
          <CityMapAndChartSection />
          <MigrationTimelineSection />
          <AdminDirectorySection onOpenLetterGenerator={() => jumpToToolkit('letter')} />
          <TestimonialsSection />

          {/* Block 8: Homepage 5-Question FAQ */}
          <HomeFaqSection />

          {/* Block 9 & 10: Final Wave CTA + 4-Column Navy Footer */}
          <ConsultationAndFooter
            prefilledSummary={consultSummary}
            onSelectToolkitTab={jumpToToolkit}
            onOpenArticle={handleOpenArticle}
            onSelectPillar={handleOpenPillar}
          />
        </main>
      )}

      <LiveSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        articles={ARTICLES}
        pillarPages={PILLAR_PAGES}
        onSelectArticle={handleOpenArticle}
        onSelectPillar={handleOpenPillar}
      />

      <BookmarksDrawer
        open={bookmarksOpen}
        onClose={() => setBookmarksOpen(false)}
        savedSlugs={savedSlugs}
        articles={ARTICLES}
        onSelectArticle={handleOpenArticle}
        onRemoveBookmark={toggleBookmark}
        onClearAll={clearBookmarks}
      />

      <PrivacyNoticeBanner />
      <BackToTopButton />
    </div>
  );
}
