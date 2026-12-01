import { ArrowLeft } from 'lucide-react';
import { PILLAR_PAGES } from '../data/pillarPagesData';
import { FadeUp } from './MotionPrimitives';

export function PillarPagesHubSection({
  onSelectPillar,
}: {
  onSelectPillar: (slug: string) => void;
}) {
  return (
    <section
      id="pillar-pages"
      className="bg-white dark:bg-greek-darkBg py-14 sm:py-20 border-b border-[#D6E4F0] dark:border-slate-800 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <FadeUp>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-bold text-greek-blue dark:text-greek-darkAccent mb-2">
                صفحات تخصصی و جامع یونان‌نشین (۸ صفحه مستقل)
              </p>
              <h2 className="text-2xl sm:text-[32px] font-bold text-greek-navy dark:text-white tracking-[-0.02em]">
                راهنمای جامع مهاجرت، قوانین، هزینه‌ها و پاسپورت یونان
              </h2>
              <p className="text-sm sm:text-base text-[#5A6B7B] dark:text-slate-300 mt-2 leading-7">
                برای هر موضوع کلیدی یک صفحه اختصاصی پرمحتوا همراه با جدول مقایسه، منابع رسمی دولت
                یونان و پرسش‌های متداول آماده شده است.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PILLAR_PAGES.map((page) => (
              <button
                key={page.slug}
                type="button"
                onClick={() => onSelectPillar(page.slug)}
                className="group text-right bg-white dark:bg-greek-darkCard border border-[#D6E4F0] dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between shadow-[0_4px_20px_rgba(13,94,175,0.06)] hover:shadow-[0_12px_32px_rgba(13,94,175,0.13)] hover:border-greek-blue/60 hover:-translate-y-1 transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#5A6B7B] dark:text-slate-400 mb-3">
                    <span className="font-mono font-bold text-greek-blue dark:text-greek-darkAccent">
                      {page.number}.
                    </span>
                    <span>{page.readingTime}</span>
                  </div>

                  <h3 className="text-base sm:text-lg font-extrabold text-greek-navy dark:text-white leading-snug mb-2">
                    <span className="link-underline">{page.title}</span>
                  </h3>

                  <p className="text-xs sm:text-sm leading-6 text-[#5A6B7B] dark:text-slate-300 line-clamp-3">
                    {page.subtitle}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#D6E4F0]/60 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-greek-blue dark:text-greek-darkAccent">
                  <span>ورود به صفحه اختصاصی</span>
                  <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                </div>
              </button>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
