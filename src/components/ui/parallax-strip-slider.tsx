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
  accent?: string;
  /** Full-bleed background visual (Image or rich gradient cover). */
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
  stripCount = 12,
  revealDuration = 0.5,
  stripStagger = 0.028,
  zoomFrom = 1.18,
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
  const accent = activeSlide.accent ?? "#ffffff";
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
      className={cn(
        "relative h-screen w-full overflow-hidden bg-zinc-950 text-white",
        className
      )}
    >
      {/* Settled base slide */}
      <div className="absolute inset-0">{baseSlide.media}</div>

      {/* Incoming 12-strip parallax slice overlay */}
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
                      duration: revealDuration + 0.35,
                      delay: delayIndex * (stripStagger * 0.6),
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

      {/* Atmospheric contrast scrims so overlaid copy and buttons stay crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 bg-[linear-gradient(to_bottom,rgba(9,9,11,0.58)_0%,rgba(9,9,11,0.12)_35%,rgba(9,9,11,0.28)_62%,rgba(9,9,11,0.88)_100%)]"
      />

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
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 px-6 pt-10 sm:pl-24 sm:pr-12 lg:pl-28 lg:pr-16">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
          <div className="flex items-center justify-between gap-4 pr-36 sm:pr-44">
            <div className="flex items-center gap-3">
              {eyebrow && (
                <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/70">
                  {eyebrow}
                </span>
              )}
              {eyebrow && activeSlide.chapter && (
                <span className="h-3 w-px bg-white/25" aria-hidden="true" />
              )}
              {activeSlide.chapter && (
                <AnimatePresence mode="wait">
                  <motion.span
                    key={`chapter-${activeSlide.id}`}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.25, ease: EASE_OUT }}
                    className="font-mono text-[11px] uppercase tracking-[0.18em]"
                    style={{ color: accent }}
                  >
                    {activeSlide.chapter}
                  </motion.span>
                </AnimatePresence>
              )}
            </div>
          </div>

          {/* Progress Track */}
          <div className="h-px w-full overflow-hidden bg-white/20">
            <motion.div
              animate={{ scaleX: (safeActive + 1) / total }}
              transition={{ duration: 0.65, ease: [0.65, 0, 0.35, 1] }}
              className="h-full w-full origin-left"
              style={{ backgroundColor: accent }}
            />
          </div>
        </div>
      </div>

      {/* Bottom Overlay: Title + Summary + Buttons + Counter/Nav */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 px-6 pb-10 sm:pl-24 sm:pr-12 sm:pb-12 lg:pl-28 lg:pr-16">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          {/* Left: Kinetic Title, Brief Summary, Action Buttons */}
          <div className="max-w-2xl" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={`copy-${activeSlide.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: EASE_OUT }}
                className="flex flex-col items-start gap-4"
              >
                <h3 className="flex flex-wrap text-[clamp(2.75rem,7.2vw,5.75rem)] font-bold leading-[0.95] tracking-[-0.04em] text-white">
                  {Array.from(activeSlide.title).map((char, idx) => (
                    <span
                      key={`${activeSlide.id}-${idx}`}
                      className="inline-block overflow-hidden"
                    >
                      <motion.span
                        className="inline-block will-change-transform"
                        initial={reduceMotion ? { y: "0%" } : { y: "108%" }}
                        animate={{ y: "0%" }}
                        transition={{
                          duration: 0.48,
                          delay: reduceMotion ? 0 : idx * 0.028,
                          ease: EASE_OUT,
                        }}
                      >
                        {char === " " ? "\u00A0" : char}
                      </motion.span>
                    </span>
                  ))}
                </h3>

                {activeSlide.description && (
                  <motion.p
                    initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.36, delay: 0.14, ease: EASE_OUT }}
                    className="max-w-lg text-sm leading-relaxed text-zinc-200/90 sm:text-base"
                  >
                    {activeSlide.description}
                  </motion.p>
                )}

                {activeSlide.actions && (
                  <motion.div
                    initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.36, delay: 0.22, ease: EASE_OUT }}
                    className="pointer-events-auto mt-1 flex flex-wrap items-center gap-2.5"
                  >
                    {activeSlide.actions}
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Counter + Prev/Next Controls */}
          <div className="pointer-events-auto flex w-full items-center justify-between gap-5 lg:w-auto lg:justify-end">
            <div className="flex items-center gap-1.5 font-mono text-xs tabular-nums text-white/75">
              <span className="inline-block h-[1.2em] w-[2.2ch] overflow-hidden text-right text-sm font-semibold text-white">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={`num-${safeActive}`}
                    initial={reduceMotion ? { y: 0 } : { y: "100%" }}
                    animate={{ y: "0%" }}
                    exit={reduceMotion ? { y: 0 } : { y: "-100%" }}
                    transition={{ duration: 0.32, ease: EASE_OUT }}
                    className="block"
                  >
                    {String(safeActive + 1).padStart(2, "0")}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="text-white/40">/</span>
              <span>{String(total).padStart(2, "0")}</span>
            </div>

            {onStep && total > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous project"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur-md transition-[background-color,border-color,transform] hover:border-white/50 hover:bg-white hover:text-zinc-950 active:scale-95"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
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
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur-md transition-[background-color,border-color,transform] hover:border-white/50 hover:bg-white hover:text-zinc-950 active:scale-95"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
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

        {/* Subtle interactive clue */}
        <p className="mt-5 hidden text-[11px] font-medium tracking-wide text-white/45 sm:block">
          Scroll to slice through projects · Click either side to step
        </p>
      </div>
    </div>
  );
}
