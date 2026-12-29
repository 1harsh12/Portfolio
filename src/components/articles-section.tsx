"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { PixelatedReveal, type PixelatedSlide } from "@/components/ui/pixelated-reveal";
import { showStatusToast } from "@/components/ui/status-toast";

interface ArticleEntry {
  id: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  surface: string;
  ink: string;
  accent: string;
  /** Optional local or remote cover image path. */
  image?: string;
  /** Replace with your published article URL. */
  url?: string;
  motif: "rings" | "grid" | "wave" | "prism";
}

const ARTICLES: ArticleEntry[] = [
  {
    id: "go-python-dual-backend",
    title: "Splitting Go Routing & Python AI",
    category: "Backend Systems",
    readTime: "5 min read",
    excerpt:
      "Why isolating high-concurrency Go API routing from Python/FastAPI ML and Gemini inference keeps tail latency predictable.",
    surface: "#2649c4",
    ink: "#f6f5f0",
    accent: "#ebbf47",
    motif: "grid",
    url: "#",
  },
  {
    id: "offline-first-civic-ai",
    title: "Offline-First Disaster Intelligence",
    category: "Systems & ML",
    readTime: "6 min read",
    excerpt:
      "Combining automatic offline-to-SMS fallback, geo-tagging, and lightweight Random Forest classifiers for resilient triage.",
    surface: "#df6649",
    ink: "#17181c",
    accent: "#17181c",
    motif: "rings",
    url: "#",
  },
  {
    id: "stateful-langgraph-agents",
    title: "Stateful Multi-Agent Workflows",
    category: "Agentic AI",
    readTime: "6 min read",
    excerpt:
      "Architecting LangGraph StateGraphs with PostgreSQL checkpointers, Pydantic tool validation, HITL checkpoints, and LangSmith.",
    surface: "#47ab83",
    ink: "#17181c",
    accent: "#17181c",
    motif: "wave",
    url: "#",
  },
  {
    id: "self-correcting-harnesses",
    title: "Self-Correcting Agent Harnesses",
    category: "Reliability & Eval",
    readTime: "5 min read",
    excerpt:
      "Pairing Writer, Reviewer, and Reviser loops with deterministic routing and regression evaluation suites to curb hallucinations.",
    surface: "#b33d65",
    ink: "#f6f5f0",
    accent: "#ebbf47",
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

  const muted = article.ink === "#ffffff" ? "rgba(255,255,255,0.82)" : "rgba(23,24,28,0.72)";

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden p-7"
      style={{ backgroundColor: article.surface, color: article.ink }}
    >
      {/* Flat geometric cover motif */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-90"
      >
        {article.motif === "rings" && (
          <svg viewBox="0 0 240 240" className="h-60 w-60" fill="none">
            <circle cx="120" cy="120" r="88" stroke={article.ink} strokeOpacity="0.2" strokeWidth="2" />
            <circle cx="120" cy="120" r="56" stroke={article.ink} strokeWidth="3" />
            <circle cx="120" cy="120" r="24" fill="#ebbf47" />
          </svg>
        )}
        {article.motif === "grid" && (
          <svg viewBox="0 0 240 240" className="h-60 w-60" fill="none">
            {[40, 80, 120, 160, 200].map((pos) => (
              <g key={pos}>
                <line x1={pos} y1="24" x2={pos} y2="216" stroke="#f6f5f0" strokeOpacity="0.22" strokeWidth="1.5" />
                <line x1="24" y1={pos} x2="216" y2={pos} stroke="#f6f5f0" strokeOpacity="0.22" strokeWidth="1.5" />
              </g>
            ))}
            <rect x="80" y="80" width="80" height="80" fill="#f6f5f0" fillOpacity="0.18" rx="12" />
            <rect x="92" y="92" width="56" height="56" fill="#ebbf47" rx="8" />
          </svg>
        )}
        {article.motif === "wave" && (
          <svg viewBox="0 0 240 240" className="h-60 w-60" fill="none">
            {[0, 24, 48].map((offset, idx) => (
              <path
                key={offset}
                d={`M20 ${96 + offset} C 74 ${54 + offset}, 166 ${138 + offset}, 220 ${96 + offset}`}
                stroke={idx === 1 ? "#f6f5f0" : "#17181c"}
                strokeWidth={idx === 1 ? 6 : 2.5}
                strokeLinecap="round"
              />
            ))}
          </svg>
        )}
        {article.motif === "prism" && (
          <svg viewBox="0 0 240 240" className="h-60 w-60" fill="none">
            <polygon
              points="120,30 212,190 28,190"
              stroke="#f6f5f0"
              strokeOpacity="0.45"
              strokeWidth="2.5"
            />
            <polygon points="120,76 178,176 62,176" fill="#ebbf47" />
          </svg>
        )}
      </div>

      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] font-medium tracking-wide" style={{ color: muted }}>
        <span>Essay {String(index + 1).padStart(2, "0")}</span>
        <span>{article.readTime}</span>
      </div>

      <div className="relative z-10">
        <span
          className="mb-3 inline-block h-1.5 w-10 rounded-full"
          style={{ backgroundColor: article.accent }}
          aria-hidden="true"
        />
        <p className="text-xs font-semibold" style={{ color: muted }}>
          {article.category}
        </p>
        <p className="mt-1 text-2xl font-bold leading-tight tracking-tight" style={{ color: article.ink }}>
          {article.title}
        </p>
      </div>
    </div>
  );
}

export function ArticlesSection() {
  const trackRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lockedRef = useRef(false);
  const lockTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = useMemo<PixelatedSlide[]>(
    () =>
      ARTICLES.map((article, index) => ({
        id: article.id,
        color: article.surface,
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
      className="relative w-full border-t border-[var(--line)] bg-[var(--background)] md:h-[290vh]"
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
                stepDuration={210}
              />
            </div>

            <div className="flex w-full max-w-[390px] items-center justify-between px-1 text-xs text-[var(--muted)]">
              <span>Scroll to switch or click to preview</span>
              <span className="font-mono tabular-nums text-[var(--foreground)]">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(ARTICLES.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          {/* Right: Heading + Active Article Title + Selector List */}
          <div className="flex flex-col gap-7">
            <div className="flex flex-col gap-1.5">
              <h2 className="text-balance text-3xl font-semibold tracking-[-0.03em] text-[var(--foreground)] sm:text-4xl">
                Notes &amp; writing
              </h2>
              <p className="text-sm text-[var(--muted)]">
                Essays on distributed backends, offline-first systems, and agent reliability.
              </p>
            </div>

            {/* Featured Active Article Details */}
            <div
              className="min-h-[142px] border-l-4 pl-5 transition-colors duration-200"
              style={{ borderColor: current.surface }}
              aria-live="polite"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-start gap-3"
                >
                  <div className="flex items-center gap-3 text-xs text-[var(--muted)]">
                    <span className="font-semibold text-[var(--foreground)]">
                      {current.category}
                    </span>
                    <span className="h-3 w-px bg-[var(--line)]" aria-hidden="true" />
                    <span className="font-mono text-[11px]">{current.readTime}</span>
                  </div>

                  <h3 className="text-balance text-2xl font-semibold tracking-[-0.025em] text-[var(--foreground)] sm:text-3xl">
                    {current.title}
                  </h3>

                  <p className="max-w-md text-pretty text-sm leading-relaxed text-[var(--muted)]">
                    {current.excerpt}
                  </p>

                  <a
                    href={current.url ?? "#"}
                    onClick={(e) => {
                      if (!current.url || current.url === "#") {
                        e.preventDefault();
                        showStatusToast("Full article coming soon.");
                      }
                    }}
                    className="group/btn mt-1 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-[opacity,transform] hover:opacity-88 active:scale-[0.98]"
                    style={{
                      backgroundColor: current.surface,
                      color: current.ink,
                    }}
                  >
                    Read article
                    <svg
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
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
            <div
              className="isolate flex flex-col border-t border-[var(--line)]"
              role="tablist"
              aria-label="Articles"
              onKeyDown={(e) => {
                if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
                e.preventDefault();
                const next =
                  e.key === "Home"
                    ? 0
                    : e.key === "End"
                      ? ARTICLES.length - 1
                      : e.key === "ArrowDown"
                        ? (activeIndex + 1) % ARTICLES.length
                        : (activeIndex - 1 + ARTICLES.length) % ARTICLES.length;
                selectArticle(next);
                tabRefs.current[next]?.focus();
              }}
            >
              {ARTICLES.map((article, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={article.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    tabIndex={isActive ? 0 : -1}
                    aria-selected={isActive}
                    onClick={() => selectArticle(index)}
                    className={`group relative flex cursor-pointer items-center justify-between gap-4 border-b border-[var(--line)] px-3 py-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)] ${isActive
                      ? "text-[var(--foreground)]"
                      : "text-[var(--muted)] hover:text-[var(--foreground)]"
                      }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="article-active-row"
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 bg-[var(--surface-muted)]"
                      />
                    )}
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full transition-opacity duration-150"
                        style={{
                          backgroundColor: article.surface,
                          opacity: isActive ? 1 : 0.45,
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

                    <div className="flex shrink-0 items-center gap-2">
                      <span className="font-mono text-[11px] opacity-65">
                        {article.readTime}
                      </span>
                      <svg
                        className={`h-3.5 w-3.5 transition-[opacity,transform] duration-150 ${
                          isActive
                            ? "translate-x-0 opacity-80"
                            : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
                        }`}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </div>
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
