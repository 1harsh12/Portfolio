// Adapted from Hyperiux Vault ParallaxStripSlider using Framer Motion
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface StripSlide {
  id: string;
  title: string;
  chapter?: string;
  description?: string;
  tags?: string[];
  accent?: string;
  /** Solid flat surface tone for poster slides. */
  surface?: string;
  /** Foreground ink matching contrast of the slide surface. */
  ink?: string;
  /** True when the slide surface is light/bright and needs dark ink chrome. */
  lightInk?: boolean;
  /** Full-bleed background visual (Image or flat geometric poster). */
  media: React.ReactNode;
  /** Action buttons rendered cleanly over the slide. */
  actions?: React.ReactNode;
}

export interface ParallaxStripSliderProps {
  slides: StripSlide[];
  activeIndex: number;
  onStep?: (nextIndex: number) => void;
  eyebrow?: string;
  stripCount?: number;
  revealDuration?: number;
  stripStagger?: number;
  zoomFrom?: number;
  className?: string;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function ParallaxStripSlider({
  slides,
  activeIndex,
  onStep,
  eyebrow,
  stripCount = 10,
  revealDuration = 0.38,
  stripStagger = 0.018,
  zoomFrom = 1.04,
  className,
}: ParallaxStripSliderProps) {
  const total = slides.length;
  const safeActive = total ? Math.min(Math.max(0, activeIndex), total - 1) : 0;
  const reduceMotion = useReducedMotion();

  const [settledIndex, setSettledIndex] = useState(safeActive);
  const safeSettled = total ? Math.min(Math.max(0, settledIndex), total - 1) : 0;
  const isTransitioning = safeActive !== safeSettled;
  const direction: "next" | "prev" =
    safeActive >= safeSettled ? "next" : "prev";

  useEffect(() => {
    if (!isTransitioning) return;

    if (reduceMotion) {
      const raf = window.requestAnimationFrame(() => setSettledIndex(safeActive));
      return () => window.cancelAnimationFrame(raf);
    }

    const totalMs = Math.ceil(
      (revealDuration + stripStagger * Math.max(0, stripCount - 1) + 0.08) * 1000
    );
    const timer = window.setTimeout(() => setSettledIndex(safeActive), totalMs);
    return () => window.clearTimeout(timer);
  }, [isTransitioning, reduceMotion, revealDuration, safeActive, stripCount, stripStagger]);

  if (!total) return null;

  const baseSlide = slides[safeSettled];
  const incomingSlide = slides[safeActive];
  const activeSlide = incomingSlide;
  const useLightInk = activeSlide.lightInk ?? true;
  const fg = activeSlide.ink ?? (useLightInk ? "#ffffff" : "#17181c");
  const mutedFg = useLightInk ? "rgba(255,255,255,0.82)" : "rgba(20,20,23,0.78)";
  const ruleFg = useLightInk ? "rgba(255,255,255,0.28)" : "rgba(20,20,23,0.2)";
  const chipBg = useLightInk ? "rgba(255,255,255,0.16)" : "rgba(20,20,23,0.09)";
  const chipBorder = useLightInk ? "rgba(255,255,255,0.34)" : "rgba(20,20,23,0.22)";
  const stripWidth = 100 / stripCount;
  const isPrev = direction === "prev";

  const handlePrev = () => {
    if (!onStep || total < 2) return;
    onStep((safeActive - 1 + total) % total);
  };

  const handleNext = () => {
    if (!onStep || total < 2) return;
    onStep((safeActive + 1) % total);
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={eyebrow ?? "Projects"}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          handleNext();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          handlePrev();
        }
      }}
      className={cn(
        "relative h-screen w-full overflow-hidden focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current",
        className
      )}
      style={{ backgroundColor: baseSlide.surface ?? "#2649c4", color: fg }}
    >
      {/* Settled base slide */}
      <div className="absolute inset-0">{baseSlide.media}</div>

      {/* Incoming flat strip slice overlay */}
      {isTransitioning && !reduceMotion && (
        <div
          key={`strips-${safeActive}-${direction}`}
          className="pointer-events-none absolute inset-0 z-10"
          aria-hidden="true"
        >
          {Array.from({ length: stripCount }, (_, i) => {
            const delayIndex = isPrev ? stripCount - 1 - i : i;
            return (
              <motion.div
                key={i}
                initial={{
                  clipPath: isPrev
                    ? "inset(0 0 0 100%)"
                    : "inset(0 100% 0 0)",
                }}
                animate={{ clipPath: "inset(0 0% 0 0%)" }}
                transition={{
                  duration: revealDuration,
                  delay: delayIndex * stripStagger,
                  ease: EASE_OUT,
                }}
                className="absolute inset-y-0 overflow-hidden will-change-[clip-path]"
                style={{
                  left: `${i * stripWidth}%`,
                  width: `${stripWidth}%`,
                  marginLeft: i === 0 ? 0 : "-0.5px",
                  paddingLeft: i === 0 ? 0 : "0.5px",
                }}
              >
                <div
                  className="absolute inset-y-0"
                  style={{
                    left: `-${i * 100}%`,
                    width: `${stripCount * 100}%`,
                  }}
                >
                  <motion.div
                    initial={{ scale: zoomFrom }}
                    animate={{ scale: 1 }}
                    transition={{
                      duration: revealDuration + 0.16,
                      delay: delayIndex * (stripStagger * 0.5),
                      ease: EASE_OUT,
                    }}
                    className="relative h-full w-full will-change-transform"
                  >
                    {incomingSlide.media}
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Clickable halves (left = prev, right = next) */}
      {onStep && total > 1 && (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 cursor-pointer"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const isLeft = e.clientX < rect.left + rect.width / 2;
            if (isLeft) handlePrev();
            else handleNext();
          }}
        />
      )}

      {/* Top progress bar & section header */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 px-6 pt-6 sm:pl-24 sm:pr-12 sm:pt-10 lg:pl-28 lg:pr-16">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
          <div className="flex items-center justify-between gap-4 pr-32 sm:pr-44">
            <div className="flex items-center gap-3">
              {eyebrow && (
                <span className="text-xs font-semibold tracking-wide" style={{ color: fg }}>
                  {eyebrow}
                </span>
              )}
              {eyebrow && activeSlide.chapter && (
                <span className="h-3.5 w-px" style={{ backgroundColor: ruleFg }} aria-hidden="true" />
              )}
              {activeSlide.chapter && (
                <AnimatePresence mode="wait">
                  <motion.span
                    key={`chapter-${activeSlide.id}`}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                    className="font-mono text-xs font-medium tracking-wide"
                    style={{ color: mutedFg }}
                  >
                    {activeSlide.chapter}
                  </motion.span>
                </AnimatePresence>
              )}
            </div>
          </div>

          {/* Flat Progress Track */}
          <div className="h-[2px] w-full overflow-hidden" style={{ backgroundColor: ruleFg }}>
            <motion.div
              animate={{ scaleX: (safeActive + 1) / total }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="h-full w-full origin-left"
              style={{ backgroundColor: fg }}
            />
          </div>
        </div>
      </div>

      {/* Bottom Overlay: Title + Summary + Buttons + Counter/Nav */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 px-6 pb-24 sm:pb-12 sm:pl-24 sm:pr-12 lg:pl-28 lg:pr-16">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          {/* Left: Calm Title, Brief Summary, Action Buttons */}
          <div className="max-w-2xl" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={`copy-${activeSlide.id}`}
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: EASE_OUT }}
                className="flex flex-col items-start gap-4"
              >
                <h3
                  className="text-balance text-[clamp(2.75rem,7.2vw,5.5rem)] font-bold leading-[0.96] tracking-[-0.04em]"
                  style={{ color: fg }}
                >
                  {activeSlide.title}
                </h3>

                {activeSlide.description && (
                  <p
                    className="max-w-xl text-pretty text-sm font-medium leading-relaxed sm:text-base"
                    style={{ color: mutedFg }}
                  >
                    {activeSlide.description}
                  </p>
                )}

                {activeSlide.tags && activeSlide.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {activeSlide.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border px-3 py-1 font-mono text-[11px] font-medium"
                        style={{
                          backgroundColor: chipBg,
                          borderColor: chipBorder,
                          color: fg,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {activeSlide.actions && (
                  <div className="pointer-events-auto mt-1 flex flex-wrap items-center gap-2.5">
                    {activeSlide.actions}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Counter + Prev/Next Controls */}
          <div className="pointer-events-auto flex w-full items-center justify-between gap-5 lg:w-auto lg:justify-end">
            <div className="flex items-center gap-1.5 font-mono text-xs tabular-nums" style={{ color: mutedFg }}>
              <span className="text-sm font-bold" style={{ color: fg }}>
                {String(safeActive + 1).padStart(2, "0")}
              </span>
              <span>/</span>
              <span>{String(total).padStart(2, "0")}</span>
            </div>

            {onStep && total > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous project"
                  title="Previous project"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-[opacity,transform] hover:opacity-80 active:scale-95"
                  style={{
                    borderColor: chipBorder,
                    backgroundColor: chipBg,
                    color: fg,
                  }}
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next project"
                  title="Next project"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-[opacity,transform] hover:opacity-80 active:scale-95"
                  style={{
                    borderColor: chipBorder,
                    backgroundColor: chipBg,
                    color: fg,
                  }}
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Clickable step bar */}
        {onStep && total > 1 && (
          <div className="pointer-events-auto mx-auto mt-5 flex w-full max-w-6xl items-center gap-2" role="tablist" aria-label="Select project">
            {slides.map((slide, idx) => {
              const selected = idx === safeActive;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-label={`Jump to ${slide.title}`}
                  onClick={() => onStep(idx)}
                  className="group flex-1 cursor-pointer rounded-sm py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
                >
                  <span
                    className="block h-[3px] w-full rounded-full transition-colors duration-200"
                    style={{
                      backgroundColor: selected ? fg : ruleFg,
                    }}
                  />
                </button>
              );
            })}
          </div>
        )}
        <p className="mx-auto mt-2 hidden w-full max-w-6xl text-[11px] font-medium tracking-wide sm:block" style={{ color: mutedFg }}>
          Scroll, click either side, or use arrow keys to switch projects
        </p>
      </div>
    </div>
  );
}
