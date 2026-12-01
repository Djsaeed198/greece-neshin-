import { useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { ArrowLeft, MapPin } from 'lucide-react';
import {
  GREECE_CITIES,
  MIGRATION_TIMELINE,
  RESIDENCY_TRACKS,
} from '../data/greeceToolsData';
import { FadeUp } from './MotionPrimitives';

const CITY_COST_BARS = [
  { city: 'پاتراس', rent: 420, living: 350, total: 770 },
  { city: 'تسالونیکی', rent: 510, living: 390, total: 900 },
  { city: 'کرت (هراکلیون)', rent: 540, living: 410, total: 950 },
  { city: 'آتن', rent: 700, living: 450, total: 1150 },
];

export function ResidencyTracksSection({
  onOpenArticle,
  onJumpToCalculator,
}: {
  onOpenArticle: (slug: string) => void;
  onJumpToCalculator: () => void;
}) {
  return (
    <section id="residency" className="max-w-7xl mx-auto px-4 sm:px-6 py-14 scroll-mt-20">
      <FadeUp>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-greek-blue dark:text-greek-darkAccent mb-1.5">
              قانون جدید مهاجرت یونان (۵۰۳۸ و ۵۱۰۰)
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-greek-navy dark:text-white">
              ۶ مسیر اصلی دریافت اقامت قانونی در یونان
            </h2>
          </div>
          <button
            type="button"
            onClick={onJumpToCalculator}
            className="text-sm font-semibold text-greek-blue dark:text-greek-darkAccent hover:underline whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            محاسبه هزینه دقیق مسیرها ←
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {RESIDENCY_TRACKS.map((track) => (
            <div
              key={track.id}
              className="group bg-white dark:bg-greek-darkCard border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:-translate-y-1 transition-all duration-200 hover:border-greek-blue/50"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-3">
                  <span className="font-mono font-bold text-greek-blue dark:text-greek-darkAccent">
                    {track.number}.
                  </span>
                  <span>
                    {track.lawRef} · {track.duration}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-greek-navy dark:text-white mb-1">
                  {track.title}
                </h3>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-3" dir="ltr">
                  {track.subtitle}
                </p>
                <p className="text-sm leading-7 text-slate-600 dark:text-slate-300 mb-4">
                  {track.summary}
                </p>
                <div className="space-y-1.5 text-xs pt-3 border-t border-slate-100 dark:border-slate-800">
                  <p className="text-slate-700 dark:text-slate-300">
                    <strong className="text-greek-navy dark:text-white">شرط اصلی: </strong>
                    {track.minRequirement}
                  </p>
                  <p className="text-slate-700 dark:text-slate-300">
                    <strong className="text-greek-navy dark:text-white">اجازه کار: </strong>
                    {track.workPermission}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenArticle(track.articleSlug)}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-greek-blue dark:text-greek-darkAccent group-hover:gap-2.5 transition-all"
              >
                <span>مطالعه راهنمای کامل</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </FadeUp>
    </section>
  );
}

export function CityMapAndChartSection() {
  const [selectedId, setSelectedId] = useState<string>('athens');
  const activeCity = GREECE_CITIES.find((c) => c.id === selectedId) ?? GREECE_CITIES[1];

  return (
    <section id="cities" className="max-w-7xl mx-auto px-4 sm:px-6 py-14 scroll-mt-20">
      <FadeUp>
        <div className="mb-8">
          <p className="text-xs font-semibold text-greek-blue dark:text-greek-darkAccent mb-1.5">
            مقایسه جغرافیایی و اقتصادی شهرها
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-greek-navy dark:text-white">
            نقشه تعاملی شهرهای یونان و مقایسه هزینه زندگی
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive SVG Map */}
          <div className="lg:col-span-7 bg-white dark:bg-greek-darkCard border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between">
            <div className="relative aspect-[4/3] rounded-xl bg-gradient-to-br from-[#EAF3FB] to-[#CFE6FA] dark:from-[#081523] dark:to-[#112F4E] overflow-hidden border border-greek-blue/15">
              <svg viewBox="0 0 400 320" className="w-full h-full">
                {/* Stylized Greece mainland & Peloponnese */}
                <path
                  d="M92,38 L155,34 L218,30 L248,45 L220,76 L195,78 L182,115 L208,148 L225,175 L198,192 L175,180 L158,204 L168,236 L138,246 L116,222 L124,185 L108,162 L92,126 L84,82 Z"
                  className="fill-white dark:fill-[#1A436E] stroke-greek-blue/35"
                  strokeWidth="2"
                />
                {/* Euboea */}
                <path
                  d="M198,124 L232,162 L222,172 L188,134 Z"
                  className="fill-white dark:fill-[#1A436E] stroke-greek-blue/30"
                  strokeWidth="1.5"
                />
                {/* Cyclades (Mykonos & Santorini area) */}
                <circle cx="272" cy="198" r="7" className="fill-white dark:fill-[#1A436E] stroke-greek-blue/30" />
                <circle cx="280" cy="248" r="8" className="fill-white dark:fill-[#1A436E] stroke-greek-blue/30" />
                {/* Crete */}
                <path
                  d="M188,280 L306,274 L302,296 L184,295 Z"
                  className="fill-white dark:fill-[#1A436E] stroke-greek-blue/35"
                  strokeWidth="2"
                />
                {/* Subtle sea grid lines */}
                <line x1="0" y1="160" x2="400" y2="160" className="stroke-greek-blue/10" strokeDasharray="4 4" />
                <line x1="200" y1="0" x2="200" y2="320" className="stroke-greek-blue/10" strokeDasharray="4 4" />
              </svg>

              {GREECE_CITIES.map((city) => {
                const isActive = city.id === activeCity.id;
                return (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => setSelectedId(city.id)}
                    style={{ left: `${city.x}%`, top: `${city.y}%` }}
                    aria-label={`مشاهده اطلاعات شهر ${city.name}`}
                    className="absolute -translate-x-1/2 -translate-y-1/2 focus-visible:outline-none group"
                  >
                    <span
                      className={`relative flex items-center justify-center w-4 h-4 rounded-full border-2 border-white shadow-md transition-transform ${
                        isActive
                          ? 'bg-greek-navy scale-125 ring-4 ring-greek-cyan/35'
                          : 'bg-greek-blue hover:scale-115'
                      }`}
                    />
                    <span
                      className={`absolute top-5 right-1/2 translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded-md text-[11px] font-bold shadow-sm transition-colors ${
                        isActive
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

            {/* Quick city selector buttons */}
            <div className="flex flex-wrap gap-2 mt-4">
              {GREECE_CITIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedId(c.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    c.id === activeCity.id
                      ? 'bg-greek-blue text-white'
                      : 'bg-slate-100 dark:bg-greek-darkBg text-slate-700 dark:text-slate-300 hover:bg-greek-light'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* Active City Card + Cost Comparison Chart */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="bg-white dark:bg-greek-darkCard border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex-1">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2 text-greek-blue dark:text-greek-darkAccent">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span className="text-xs font-bold">پروفایل شهر منتخب</span>
                </div>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400" dir="ltr">
                  {activeCity.greekName}
                </span>
              </div>

              <h3 className="text-2xl font-extrabold text-greek-navy dark:text-white mb-3">
                {activeCity.name}
              </h3>

              <p className="text-sm leading-7 text-slate-600 dark:text-slate-300 mb-5">
                {activeCity.highlights}
              </p>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-greek-darkBg">
                  <span className="text-slate-500 dark:text-slate-400 block">جمعیت کلان‌شهر</span>
                  <span className="font-bold text-slate-900 dark:text-white mt-1 block">
                    {activeCity.population}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-greek-darkBg">
                  <span className="text-slate-500 dark:text-slate-400 block">اجاره یک‌خوابه</span>
                  <span className="font-bold text-slate-900 dark:text-white mt-1 block tabular-nums" dir="ltr">
                    {activeCity.rent1Bed}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-greek-darkBg">
                  <span className="text-slate-500 dark:text-slate-400 block">هزینه ماهانه مجرد</span>
                  <span className="font-bold text-greek-blue dark:text-greek-darkAccent mt-1 block tabular-nums" dir="ltr">
                    {activeCity.monthlyCostSingle}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-greek-darkBg">
                  <span className="text-slate-500 dark:text-slate-400 block">هزینه ماهانه خانواده</span>
                  <span className="font-bold text-slate-900 dark:text-white mt-1 block tabular-nums" dir="ltr">
                    {activeCity.monthlyCostFamily}
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 space-y-1">
                <p>
                  <strong className="text-greek-navy dark:text-white">مناسب برای: </strong>
                  {activeCity.bestFor}
                </p>
                <p>
                  <strong className="text-greek-navy dark:text-white">گلدن ویزا: </strong>
                  {activeCity.goldenVisaTier}
                </p>
              </div>
            </div>

            {/* Interactive Bar Chart — Monthly Living Cost Comparison */}
            <div className="bg-white dark:bg-greek-darkCard border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-bold text-greek-navy dark:text-white">
                  نمودار مقایسه میانگین هزینه ماهانه (یورو)
                </h4>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  اجاره + خوراک و قبوض
                </span>
              </div>
              <div className="space-y-3">
                {CITY_COST_BARS.map((row) => {
                  const pct = Math.round((row.total / 1250) * 100);
                  const rentPct = Math.round((row.rent / row.total) * 100);
                  return (
                    <div key={row.city} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-700 dark:text-slate-200">
                          {row.city}
                        </span>
                        <span className="font-mono font-bold text-greek-blue dark:text-greek-darkAccent tabular-nums" dir="ltr">
                          ~{row.total.toLocaleString('fa-IR')} €
                        </span>
                      </div>
                      <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-greek-darkBg overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                          className="h-full rounded-full flex overflow-hidden"
                        >
                          <span
                            style={{ width: `${rentPct}%` }}
                            className="bg-greek-blue dark:bg-greek-darkAccent h-full"
                            title={`اجاره: ${row.rent} €`}
                          />
                          <span
                            style={{ width: `${100 - rentPct}%` }}
                            className="bg-greek-cyan/55 h-full"
                            title={`سایر مخارج: ${row.living} €`}
                          />
                        </motion.div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </FadeUp>
    </section>
  );
}

export function MigrationTimelineSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
      <FadeUp>
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-semibold text-greek-blue dark:text-greek-darkAccent mb-1.5">
            نقشه راه اجرایی از تهران تا آتن
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-greek-navy dark:text-white">
            مراحل گام‌به‌گام مهاجرت و دریافت کارت اقامت یونان
          </h2>
        </div>

        <div ref={containerRef} className="relative pr-8 sm:pr-10">
          {/* Background vertical line */}
          <div className="absolute top-2 bottom-2 right-3 sm:right-4 w-0.5 bg-slate-200 dark:bg-slate-800" />
          {/* Scroll-animated blue fill line */}
          <motion.div
            style={{ scaleY, transformOrigin: '50% 0%' }}
            className="absolute top-2 bottom-2 right-3 sm:right-4 w-0.5 bg-greek-blue dark:bg-greek-darkAccent"
          />

          <div className="space-y-6">
            {MIGRATION_TIMELINE.map((step, idx) => (
              <FadeUp key={step.number} delay={idx * 0.06}>
                <div className="relative bg-white dark:bg-greek-darkCard border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6">
                  <span className="absolute -right-[33px] sm:-right-[37px] top-6 w-7 h-7 rounded-full bg-greek-blue text-white text-xs font-bold flex items-center justify-center ring-4 ring-[#F8FAFC] dark:ring-greek-darkBg">
                    {step.number}
                  </span>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h3 className="text-base sm:text-lg font-extrabold text-greek-navy dark:text-white">
                      {step.title}
                    </h3>
                    <span className="text-xs font-semibold text-greek-blue dark:text-greek-darkAccent">
                      {step.duration}
                    </span>
                  </div>
                  <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">
                    {step.description}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <strong className="text-slate-700 dark:text-slate-200">خروجی این مرحله: </strong>
                    {step.deliverable}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </FadeUp>
    </section>
  );
}
