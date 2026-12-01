import { ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

export function FadeUp({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const shouldReduce = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Counter({
  target,
  prefix = '',
  suffix = '',
  duration = 1400,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const shouldReduce = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (shouldReduce) {
      setCount(target);
      return;
    }

    let start: number | null = null;
    let rafId = 0;

    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, duration, shouldReduce]);

  return (
    <span ref={ref} dir="ltr" className="tabular-nums inline-block">
      {prefix}
      {count.toLocaleString('fa-IR')}
      {suffix}
    </span>
  );
}

export function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
}: {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EAF3FB] to-[#D6E8FA] dark:from-[#0F2740] dark:to-[#083B6E] text-[#083B6E] dark:text-[#EAF3FB] p-6 text-center ${className}`}
      >
        <svg className="w-10 h-10 mb-2 opacity-60" viewBox="0 0 32 32" fill="none">
          <path
            d="M4 26h24M6 26V12m5 14V12m10 14V12m5 14V12M4 12h24L16 5 4 12Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="text-xs font-medium opacity-80 line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
    />
  );
}

export interface GalleryImageItem {
  src: string;
  alt: string;
  caption: string;
}

export function ImageWithCaption({
  src,
  alt,
  caption,
  gallery,
  index = 0,
}: {
  src: string;
  alt: string;
  caption: string;
  gallery?: GalleryImageItem[];
  index?: number;
}) {
  const items: GalleryImageItem[] = gallery?.length ? gallery : [{ src, alt, caption }];
  const [isOpen, setIsOpen] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(index);

  const goNext = useCallback(() => {
    setCurrentIdx((prev) => (prev + 1) % items.length);
  }, [items.length]);

  const goPrev = useCallback(() => {
    setCurrentIdx((prev) => (prev - 1 + items.length) % items.length);
  }, [items.length]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
      if (e.key === 'ArrowLeft') goNext();
      if (e.key === 'ArrowRight') goPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, goNext, goPrev]);

  const active = items[currentIdx];

  return (
    <>
      <figure className="my-7 group">
        <button
          type="button"
          onClick={() => {
            setCurrentIdx(index);
            setIsOpen(true);
          }}
          aria-label={`بزرگ‌نمایی تصویر: ${alt}`}
          className="relative block w-full aspect-video overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-greek-blue"
        >
          <SafeImage
            src={src}
            alt={alt}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-greek-navy/85 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <Maximize2 className="w-3.5 h-3.5" />
            بزرگ‌نمایی
          </span>
        </button>
        <figcaption className="mt-2.5 text-center text-sm text-slate-500 dark:text-slate-400">
          {caption}
        </figcaption>
      </figure>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.alt}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-[70] bg-greek-navy/95 backdrop-blur-md flex flex-col items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="بستن بزرگ‌نمایی"
            className="absolute top-5 left-5 w-10 h-10 rounded-lg bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl aspect-video rounded-xl overflow-hidden shadow-2xl bg-black/40"
          >
            <SafeImage
              src={active.src}
              alt={active.alt}
              loading="eager"
              className="w-full h-full object-contain"
            />
          </div>

          <p className="mt-4 text-sm text-blue-100 text-center max-w-2xl">{active.caption}</p>

          {items.length > 1 && (
            <div onClick={(e) => e.stopPropagation()} className="mt-4 flex items-center gap-4">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-sm transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
                قبلی
              </button>
              <span className="text-xs text-blue-200 tabular-nums">
                {currentIdx + 1} / {items.length}
              </span>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-sm transition-colors"
              >
                بعدی
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
