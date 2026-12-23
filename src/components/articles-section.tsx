"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { PixelatedReveal, type PixelatedSlide } from "@/components/ui/pixelated-reveal";

interface ArticleEntry {
  id: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  accent: string;
  /** Optional local or remote cover image path. */
  image?: string;
  /** Replace with your published article URL. */
  url?: string;
  motif: "rings" | "grid" | "wave" | "prism";
}

const ARTICLES: ArticleEntry[] = [
  {
    id: "tactile-motion",
    title: "Designing Tactile Motion",
    category: "UI Engineering",
    readTime: "5 min read",
    excerpt:
      "How damped springs, velocity handoffs, and restrained timing turn static layouts into responsive interfaces.",
    accent: "#3d8bff",
    motif: "rings",
    url: "#",
  },
  {
    id: "spatial-interfaces",
    title: "Building Spatial Interfaces",
    category: "Interaction",
    readTime: "6 min read",
    excerpt:
      "Structuring depth, perspective, and layered focus cues so complex views stay effortless to navigate.",
    accent: "#46bfa6",
    motif: "grid",
    url: "#",
  },
  {
    id: "design-tokens",
    title: "Type-Safe Design Tokens",
    category: "Architecture",
    readTime: "4 min read",
    excerpt:
      "Keeping light and dark themes, typography scales, and surface borders synchronized without CSS drift.",
    accent: "#a689ff",
    motif: "wave",
    url: "#",
  },
  {
    id: "shaders-for-ui",
    title: "Shaders for Everyday UI",
    category: "WebGL",
    readTime: "7 min read",
    excerpt:
      "Practical patterns for subtle refraction, masking, and motion blur that stay crisp at 60 frames per second.",
    accent: "#fc995c",
    motif: "prism",
    url: "#",
  },
];

function ArticleCover({ article, index }: { article: ArticleEntry; index: number }) {
  if (article.image) {
    return (
      <div className="relative h-full w-full">
        <Image
          src={article.image}
          alt={article.title}
          fill
          sizes="(max-width: 768px) 100vw, 440px"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0c0c10] p-7 text-white"
      style={{
        backgroundImage: `radial-gradient(circle at 78% 22%, ${article.accent}55, transparent 58%), radial-gradient(circle at 18% 85%, ${article.accent}28, transparent 52%)`,
      }}
    >
      {/* Decorative Geometric Motif */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-50"
      >
        {article.motif === "rings" && (
          <svg viewBox="0 0 240 240" className="h-64 w-64" fill="none">
            <circle cx="120" cy="120" r="46" stroke={article.accent} strokeWidth="1.2" />
            <circle cx="120" cy="120" r="76" stroke="white" strokeOpacity="0.22" strokeWidth="1" />
            <circle cx="120" cy="120" r="106" stroke="white" strokeOpacity="0.12" strokeWidth="1" />
          </svg>
        )}
        {article.motif === "grid" && (
          <svg viewBox="0 0 240 240" className="h-64 w-64" fill="none">
            {[40, 80, 120, 160, 200].map((pos) => (
              <g key={pos}>
                <line x1={pos} y1="20" x2={pos} y2="220" stroke="white" strokeOpacity="0.14" />
                <line x1="20" y1={pos} x2="220" y2={pos} stroke="white" strokeOpacity="0.14" />
              </g>
            ))}
            <rect x="80" y="80" width="80" height="80" stroke={article.accent} strokeWidth="1.5" rx="10" />
          </svg>
        )}
        {article.motif === "wave" && (
          <svg viewBox="0 0 240 240" className="h-64 w-64" fill="none">
            {[0, 18, 36, 54].map((offset) => (
              <path
                key={offset}
                d={`M16 ${96 + offset} C 72 ${54 + offset}, 168 ${138 + offset}, 224 ${96 + offset}`}
                stroke={offset === 18 ? article.accent : "white"}
                strokeOpacity={offset === 18 ? 0.9 : 0.2}
                strokeWidth={offset === 18 ? 1.8 : 1.1}
              />
            ))}
          </svg>
        )}
        {article.motif === "prism" && (
          <svg viewBox="0 0 240 240" className="h-64 w-64" fill="none">
            <polygon
              points="120,28 212,188 28,188"
              stroke="white"
              strokeOpacity="0.24"
              strokeWidth="1.2"
            />
            <polygon
              points="120,66 178,172 62,172"
              stroke={article.accent}
              strokeWidth="1.5"
            />
            <circle cx="120" cy="136" r="14" fill={article.accent} fillOpacity="0.35" />
          </svg>
        )}
      </div>

      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-white/65">
        <span>{String(index + 1).padStart(2, "0")} · Essay</span>
        <span>{article.readTime}</span>
      </div>

      <div className="relative z-10">
        <span
          className="mb-3 inline-block h-1 w-10 rounded-full"
          style={{ backgroundColor: article.accent }}
          aria-hidden="true"
        />
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/60">
          {article.category}
        </p>
        <p className="mt-1.5 text-2xl font-semibold leading-tight tracking-tight text-white">
          {article.title}
        </p>
      </div>
    </div>
  );
}

export function ArticlesSection() {
  const trackRef = useRef<HTMLElement>(null);
  const lockedRef = useRef(false);
  const lockTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = useMemo<PixelatedSlide[]>(
    () =>
      ARTICLES.map((article, index) => ({
        id: article.id,
        color: article.accent,
        content: <ArticleCover article={article} index={index} />,
      })),
    []
  );

  useEffect(() => {
    const updateFromScroll = () => {
      if (window.innerWidth < 768) return;
      if (lockedRef.current) return;
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const scrollable = track.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      const next = Math.min(
        ARTICLES.length - 1,
        Math.floor(progress * ARTICLES.length)
      );
      setActiveIndex(next);
    };

    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("resize", updateFromScroll, { passive: true });
    return () => {
      clearTimeout(lockTimerRef.current);
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("resize", updateFromScroll);
    };
  }, []);

  const selectArticle = (index: number) => {
    setActiveIndex(index);

    if (window.innerWidth < 768) return;
    const track = trackRef.current;
    if (!track) return;
    const scrollable = track.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;

    lockedRef.current = true;
    clearTimeout(lockTimerRef.current);
    lockTimerRef.current = setTimeout(() => {
      lockedRef.current = false;
    }, 700);
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const targetProgress = (index + 0.5) / ARTICLES.length;
    window.scrollTo({
      top: trackTop + targetProgress * scrollable,
      behavior: "smooth",
    });
  };

  const current = ARTICLES[activeIndex];

  return (
    <section
      ref={trackRef}
      id="articles"
      className="relative w-full border-t border-zinc-200 dark:border-white/10 md:h-[290vh]"
    >
      <div className="flex w-full items-center justify-center px-6 py-24 sm:px-20 md:sticky md:top-0 md:h-screen md:py-16 lg:px-24">
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-16">
          {/* Left: Pixelated Reveal Thumbnail */}
          <div className="flex flex-col items-center gap-4 md:items-start">
            <div className="relative w-full max-w-[390px]">
              <PixelatedReveal
                slides={slides}
                activeIndex={activeIndex}
                gridSize={7}
                stepDuration={260}
              />
            </div>

            <div className="flex w-full max-w-[390px] items-center justify-between px-1 text-xs text-zinc-500">
              <span>Scroll to switch · Click to preview</span>
              <span className="font-mono tabular-nums text-zinc-700 dark:text-zinc-300">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(ARTICLES.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          {/* Right: Heading + Active Article Title + Selector List */}
          <div className="flex flex-col gap-7">
            <div className="flex flex-col gap-2">
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-500">
                03 · Articles
              </span>
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-3xl">
                Notes &amp; Writing
              </h2>
            </div>

            {/* Featured Active Article Details */}
            <div
              className="min-h-[142px] border-l-2 pl-5 transition-colors duration-300"
              style={{ borderColor: current.accent }}
              aria-live="polite"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-start gap-3"
                >
                  <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                    <span>{current.category}</span>
                    <span>·</span>
                    <span>{current.readTime}</span>
                  </div>

                  <h3 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-3xl">
                    {current.title}
                  </h3>

                  <p className="max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {current.excerpt}
                  </p>

                  <a
                    href={current.url ?? "#"}
                    onClick={(e) => {
                      if (!current.url || current.url === "#") e.preventDefault();
                    }}
                    className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-4 py-2 text-xs font-medium text-white transition-[opacity,transform] hover:scale-[1.02] hover:opacity-90 active:scale-[0.98] dark:bg-white dark:text-zinc-950"
                  >
                    Read article
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M7 17 17 7" />
                      <path d="M7 7h10v10" />
                    </svg>
                  </a>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Interactive Article Index */}
            <div className="flex flex-col border-t border-zinc-200 dark:border-white/10" role="tablist" aria-label="Articles">
              {ARTICLES.map((article, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={article.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => selectArticle(index)}
                    className={`group flex cursor-pointer items-center justify-between gap-4 border-b border-zinc-200 py-3.5 text-left transition-colors dark:border-white/10 ${
                      isActive
                        ? "text-zinc-950 dark:text-white"
                        : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full transition-transform duration-200"
                        style={{
                          backgroundColor: isActive ? article.accent : "currentColor",
                          opacity: isActive ? 1 : 0.3,
                          transform: isActive ? "scale(1.3)" : "scale(1)",
                        }}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-xs tabular-nums opacity-60">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="truncate text-sm font-medium tracking-tight">
                        {article.title}
                      </span>
                    </div>

                    <span className="shrink-0 text-[11px] opacity-60">
                      {article.readTime}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
