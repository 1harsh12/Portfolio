"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Counter from "@/components/ui/Counter";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { openCommandPalette } from "@/components/command-palette";
import { useIsDark } from "@/hooks/use-is-dark";
import { REI_URL, getReiUrl, isExternalReiUrl, openRei } from "@/lib/rei";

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
  background: "#262933",
  borderRadius: "6px",
  minWidth: "1.05em",
  border: "1px solid #313542",
};

const LIGHT_DIGIT_TILE_STYLE: React.CSSProperties = {
  background: "#eceae1",
  borderRadius: "6px",
  minWidth: "1.05em",
  border: "1px solid #d8d5ca",
};

const SECTION_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Stack", href: "#stack" },
  { label: "Projects", href: "#work" },
  { label: "Articles", href: "#articles" },
  { label: "Contact", href: "#contact" },
];

export function FooterSection() {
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
    <footer className="relative w-full overflow-hidden border-t border-[var(--line)] bg-[var(--background)] px-6 pt-20 pb-28 sm:px-20 sm:pb-8 lg:px-24">
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col gap-14">
        {/* Top Content */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.6fr_1fr_1fr] md:gap-10">
          <div className="flex flex-col items-start gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--foreground)]">
              <span className="h-2 w-2 rounded-full bg-[#47ab83]" aria-hidden="true" />
              Backend &amp; Agentic AI Engineer
            </span>

            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[var(--foreground)] sm:text-4xl">
              Harsh Kumar Chaurasia
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--muted)]">
              Building low-latency distributed backends, offline-first platforms, and
              reliable multi-agent LLM systems.
            </p>

            <div className="mt-2 flex flex-wrap items-center gap-2.5">
              <InteractiveHoverButton onClick={() => openRei()}>
                Ask REI
              </InteractiveHoverButton>
              <Link
                href="/resume"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--surface-muted)] active:scale-[0.98]"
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
            <p className="text-xs font-semibold text-[var(--muted)]">
              Sections
            </p>
            <nav aria-label="Footer sections" className="flex flex-col gap-2.5">
              {SECTION_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="w-fit rounded-md text-sm text-[var(--muted)] underline-offset-4 transition-colors hover:text-[var(--foreground)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex flex-col gap-3.5">
            <p className="text-xs font-semibold text-[var(--muted)]">
              Explore
            </p>
            <nav aria-label="Footer pages" className="flex flex-col gap-2.5">
              <a
                href={getReiUrl()}
                target={isExternalReiUrl() ? "_blank" : undefined}
                rel={isExternalReiUrl() ? "noopener noreferrer" : undefined}
                onClick={(e) => {
                  if (!REI_URL) {
                    e.preventDefault();
                    openRei();
                  }
                }}
                className="w-fit rounded-md text-sm text-[var(--muted)] underline-offset-4 transition-colors hover:text-[var(--foreground)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                Ask REI
              </a>
              <Link
                href="/resume"
                className="w-fit rounded-md text-sm text-[var(--muted)] underline-offset-4 transition-colors hover:text-[var(--foreground)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                Resume
              </Link>
              <button
                type="button"
                onClick={openCommandPalette}
                className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-md text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <span>Search</span>
                <kbd className="whitespace-nowrap rounded border border-[var(--line)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] font-medium leading-none text-[var(--muted)]">
                  ⌘&nbsp;K
                </kbd>
              </button>
            </nav>
          </div>
        </div>

        {/* Bottom Bar with Integrated Flat Visitor Counter */}
        <div className="flex flex-col items-center justify-between gap-5 border-t border-[var(--line)] pt-7 md:flex-row">
          <div className="flex flex-col items-center gap-1 text-center md:items-start md:text-left">
            <p className="text-xs font-medium text-[var(--foreground)]">
              © 2026 Harsh Kumar Chaurasia
            </p>
            <p className="text-[11px] text-[var(--muted)]">
              Built with Next.js, Tailwind CSS &amp; Framer Motion
            </p>
          </div>

          <div
            role="status"
            aria-live="polite"
            className="inline-flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2"
          >
            <div className="flex items-center gap-1.5">
              <span
                className={`h-2 w-2 rounded-full ${failed ? "bg-[var(--muted)]" : "bg-[#47ab83]"}`}
                aria-hidden="true"
              />
              <span className="text-[11px] font-medium text-[var(--muted)]">
                {failed ? "Offline" : "Visits"}
              </span>
            </div>

            <span className="h-5 w-px bg-[var(--line)]" aria-hidden="true" />

            <Counter
              value={count}
              minDigits={6}
              format={{ useGrouping: false }}
              direction="up"
              duration={0.55}
              bounce={0.08}
              stagger={0.03}
              fade={0.3}
              fontSize="1.05rem"
              fontWeight={600}
              className="font-mono"
              textColor={isDark ? "#f3f2ed" : "#17181c"}
              gap={4}
              padding={6}
              digitStyle={isDark ? DARK_DIGIT_TILE_STYLE : LIGHT_DIGIT_TILE_STYLE}
            />
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--surface-muted)] active:scale-[0.98]"
          >
            Back to top
            <svg
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-y-0.5"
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

      {/* Flat solid background wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden pt-12 text-center"
      >
        <span className="block text-[clamp(4.5rem,17vw,13.5rem)] font-bold leading-[0.8] tracking-[-0.055em] text-[var(--surface-muted)]">
          HARSH
        </span>
      </div>
    </footer>
  );
}
