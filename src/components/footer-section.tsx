"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Counter from "@/components/ui/Counter";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { openCommandPalette } from "@/components/command-palette";
import { useIsDark } from "@/hooks/use-is-dark";

const SESSION_KEY = "portfolio_visit_counted";

let visitPromise: Promise<number> | null = null;

function fetchVisitorCount(): Promise<number> {
  if (visitPromise) return visitPromise;

  const alreadyCounted = sessionStorage.getItem(SESSION_KEY) === "1";
  if (!alreadyCounted) {
    sessionStorage.setItem(SESSION_KEY, "1");
  }

  visitPromise = fetch("/api/visitors", {
    method: alreadyCounted ? "GET" : "POST",
    cache: "no-store",
  })
    .then(async (response) => {
      if (!response.ok) {
        throw new Error(`Visitor API failed with status ${response.status}`);
      }
      const data = (await response.json()) as { count?: unknown };
      if (typeof data.count !== "number" || !Number.isFinite(data.count)) {
        throw new Error("Invalid visitor count payload");
      }
      return data.count;
    })
    .catch((error) => {
      if (!alreadyCounted) {
        sessionStorage.removeItem(SESSION_KEY);
      }
      visitPromise = null;
      throw error;
    });

  return visitPromise;
}

const DARK_DIGIT_TILE_STYLE: React.CSSProperties = {
  background: "rgba(255, 255, 255, 0.06)",
  borderRadius: "6px",
  minWidth: "1.05em",
  boxShadow: "inset 0 0 0 1px rgba(255, 255, 255, 0.08)",
};

const LIGHT_DIGIT_TILE_STYLE: React.CSSProperties = {
  background: "rgba(24, 24, 27, 0.055)",
  borderRadius: "6px",
  minWidth: "1.05em",
  boxShadow: "inset 0 0 0 1px rgba(24, 24, 27, 0.08)",
};

const SECTION_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Stack", href: "#stack" },
  { label: "Projects", href: "#work" },
  { label: "Articles", href: "#articles" },
  { label: "Contact", href: "#contact" },
];

export function FooterSection() {
  const router = useRouter();
  const isDark = useIsDark();
  const [count, setCount] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    fetchVisitorCount()
      .then((next) => {
        if (active) setCount(next);
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.history.replaceState(null, "", "#home");
  };

  return (
    <footer className="relative w-full overflow-hidden border-t border-zinc-200 bg-[#fafafa] bg-[radial-gradient(ellipse_60%_45%_at_50%_0%,rgba(61,139,255,0.06),transparent_72%)] px-6 pt-20 pb-8 dark:border-white/10 dark:bg-[#09090b] dark:bg-[radial-gradient(ellipse_60%_45%_at_50%_0%,rgba(61,139,255,0.09),transparent_72%)] sm:px-20 lg:px-24">
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col gap-14">
        {/* Top Content Card */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.6fr_1fr_1fr] md:gap-10">
          <div className="flex flex-col items-start gap-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/80 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500 backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-400">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3d8bff]" aria-hidden="true" />
              Portfolio · 2026
            </div>

            <h2 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
              Your Name
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Crafting minimal, responsive interfaces with thoughtful motion and clean engineering.
            </p>

            <div className="mt-2 flex flex-wrap items-center gap-2.5">
              <InteractiveHoverButton onClick={() => router.push("/rei")}>
                Ask REI
              </InteractiveHoverButton>
              <Link
                href="/resume"
                className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-white/80 px-4 py-2.5 text-sm font-medium text-zinc-800 backdrop-blur-sm transition-[background-color,border-color,transform] hover:bg-zinc-100 active:scale-[0.97] dark:border-white/15 dark:bg-zinc-950/60 dark:text-zinc-200 dark:hover:bg-white/10"
              >
                Resume
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
              Sections
            </p>
            <nav aria-label="Footer sections" className="flex flex-col gap-2.5">
              {SECTION_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="group inline-flex w-fit items-center gap-1.5 text-sm text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                >
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className="opacity-0 transition-[opacity,transform] duration-150 group-hover:translate-x-0.5 group-hover:opacity-60"
                  >
                    →
                  </span>
                </a>
              ))}
            </nav>
          </div>

          <div className="flex flex-col gap-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
              Explore
            </p>
            <nav aria-label="Footer pages" className="flex flex-col gap-2.5">
              <Link
                href="/rei"
                className="group inline-flex w-fit items-center gap-1.5 text-sm text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
              >
                <span>Ask REI</span>
                <span
                  aria-hidden="true"
                  className="opacity-0 transition-[opacity,transform] duration-150 group-hover:translate-x-0.5 group-hover:opacity-60"
                >
                  ↗
                </span>
              </Link>
              <Link
                href="/resume"
                className="group inline-flex w-fit items-center gap-1.5 text-sm text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
              >
                <span>Resume</span>
                <span
                  aria-hidden="true"
                  className="opacity-0 transition-[opacity,transform] duration-150 group-hover:translate-x-0.5 group-hover:opacity-60"
                >
                  ↗
                </span>
              </Link>
              <button
                type="button"
                onClick={openCommandPalette}
                className="group inline-flex w-fit cursor-pointer items-center gap-2 text-sm text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
              >
                <span>Search</span>
                <kbd className="rounded border border-zinc-200 bg-white px-1.5 py-0.5 font-sans text-[10px] font-medium leading-none text-zinc-500 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-400">
                  ⌘K
                </kbd>
              </button>
            </nav>
          </div>
        </div>

        {/* Bottom Bar with Integrated Visitor Counter */}
        <div className="flex flex-col items-center justify-between gap-5 border-t border-zinc-200 pt-7 dark:border-white/10 md:flex-row">
          <div className="flex flex-col items-center gap-1 text-center md:items-start md:text-left">
            <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
              © 2026 Your Name
            </p>
            <p className="text-[11px] text-zinc-500">
              Built with Next.js, Tailwind CSS &amp; Framer Motion
            </p>
          </div>

          {/* Compact Integrated Odometer Counter */}
          <div
            role="status"
            aria-live="polite"
            className="inline-flex items-center gap-3 rounded-2xl border border-zinc-200/90 bg-white/90 px-4 py-2 shadow-[0_8px_24px_-16px_rgba(0,0,0,0.18)] backdrop-blur-sm transition-colors duration-300 dark:border-white/10 dark:bg-zinc-950/85 dark:shadow-[0_12px_30px_-16px_rgba(0,0,0,0.75)]"
          >
            <div className="flex items-center gap-1.5">
              <span
                className={`h-1.5 w-1.5 rounded-full ${failed ? "bg-zinc-400" : "bg-emerald-500"}`}
                aria-hidden="true"
              />
              <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                {failed ? "Offline" : "Visits"}
              </span>
            </div>

            <span className="h-5 w-px bg-zinc-200 dark:bg-white/10" aria-hidden="true" />

            <Counter
              value={count}
              minDigits={6}
              format={{ useGrouping: false }}
              direction="up"
              duration={0.7}
              bounce={0.2}
              stagger={0.04}
              fade={0.3}
              fontSize="1.05rem"
              fontWeight={700}
              textColor={isDark ? "#f4f4f5" : "#09090b"}
              gap={4}
              padding={6}
              digitStyle={isDark ? DARK_DIGIT_TILE_STYLE : LIGHT_DIGIT_TILE_STYLE}
            />
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-700 transition-[background-color,border-color,color,transform] hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 active:scale-[0.97] dark:border-white/10 dark:bg-zinc-900/70 dark:text-zinc-300 dark:hover:border-white/20 dark:hover:bg-white/10 dark:hover:text-white"
          >
            Back to top
            <svg
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m18 15-6-6-6 6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Subtle oversized background wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden pt-10 text-center"
      >
        <span className="block bg-gradient-to-b from-zinc-900/[0.055] to-transparent bg-clip-text text-[clamp(4.5rem,18vw,14rem)] font-bold leading-[0.82] tracking-[-0.05em] text-transparent dark:from-white/[0.055] dark:to-transparent">
          PORTFOLIO
        </span>
      </div>
    </footer>
  );
}
