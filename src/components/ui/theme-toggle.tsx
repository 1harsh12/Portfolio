"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Theme = "dark" | "light";

const STORAGE_KEY = "portfolio_theme";

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
}

export function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const buttonRef = useRef<HTMLButtonElement>(null);
  const toggleRef = useRef<((el: HTMLButtonElement) => void) | null>(null);
  const transitioningRef = useRef(false);
  const delayRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    const initial: Theme = saved === "light" ? "light" : "dark";
    applyTheme(initial);
    // Defer sync so we don't trigger a synchronous cascading render inside useEffect.
    const id = window.requestAnimationFrame(() => setTheme(initial));
    return () => {
      window.cancelAnimationFrame(id);
      clearTimeout(delayRef.current);
    };
  }, []);

  const runToggle = (el: HTMLButtonElement) => {
    if (transitioningRef.current) return;

    const next: Theme = theme === "dark" ? "light" : "dark";
    window.localStorage.setItem(STORAGE_KEY, next);

    // 1. Slide the circular thumb immediately.
    setTheme(next);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as Document & {
      startViewTransition?: (callback: () => void) => {
        finished: Promise<void>;
      };
    };

    if (!doc.startViewTransition || reducedMotion) {
      applyTheme(next);
      return;
    }

    // Origin is the exact pixel center of the destination thumb circle.
    const rect = el.getBoundingClientRect();
    const x = next === "light" ? rect.right - 18 : rect.left + 18;
    const y = rect.top + rect.height / 2;
    const endRadius =
      Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) + 160;

    const root = document.documentElement;
    root.style.setProperty("--theme-origin-x", `${x.toFixed(1)}px`);
    root.style.setProperty("--theme-origin-y", `${y.toFixed(1)}px`);
    root.style.setProperty("--theme-end-radius", `${Math.ceil(endRadius)}px`);

    transitioningRef.current = true;

    // 2. Once the thumb glides across (~160ms), grow the soft wash from that thumb to fill the viewport.
    delayRef.current = setTimeout(() => {
      try {
        const transition = doc.startViewTransition!(() => {
          applyTheme(next);
        });
        transition.finished.finally(() => {
          transitioningRef.current = false;
        });
      } catch {
        applyTheme(next);
        transitioningRef.current = false;
      }
    }, 160);
  };

  useEffect(() => {
    toggleRef.current = runToggle;
  });

  useEffect(() => {
    const onExternalToggle = (event: Event) => {
      if (!buttonRef.current || !toggleRef.current) return;
      event.preventDefault();
      toggleRef.current(buttonRef.current);
    };
    window.addEventListener("portfolio-toggle-theme", onExternalToggle);
    return () => window.removeEventListener("portfolio-toggle-theme", onExternalToggle);
  }, []);

  const isLight = theme === "light";

  return (
    <button
      ref={buttonRef}
      type="button"
      role="switch"
      aria-checked={isLight}
      aria-label={`Switch to ${isLight ? "dark" : "light"} mode`}
      onClick={(event) => runToggle(event.currentTarget)}
      className={cn(
        "relative inline-flex h-9 w-[72px] shrink-0 cursor-pointer items-center justify-between rounded-full border p-1 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400",
        isLight
          ? "border-zinc-200 bg-white shadow-[0_6px_18px_-8px_rgba(0,0,0,0.2)]"
          : "border-white/15 bg-zinc-900/90 shadow-[0_10px_24px_-10px_rgba(0,0,0,0.8)]",
        className
      )}
    >
      {/* Sliding circular thumb */}
      <motion.span
        aria-hidden="true"
        animate={{ x: isLight ? 34 : 0 }}
        transition={{ type: "spring", stiffness: 420, damping: 32 }}
        className={cn(
          "pointer-events-none absolute left-1 top-1 h-7 w-7 rounded-full transition-colors duration-300",
          isLight ? "bg-zinc-200/85" : "bg-zinc-800"
        )}
      />

      {/* Moon icon (left) */}
      <span
        className={cn(
          "relative z-10 flex h-7 w-7 items-center justify-center transition-colors duration-300",
          isLight ? "text-zinc-800" : "text-zinc-100"
        )}
      >
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      </span>

      {/* Sun icon (right) */}
      <span
        className={cn(
          "relative z-10 flex h-7 w-7 items-center justify-center transition-colors duration-300",
          isLight ? "text-zinc-800" : "text-zinc-500"
        )}
      >
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.41 1.41" />
          <path d="m17.66 17.66 1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m6.34 17.66-1.41 1.41" />
          <path d="m19.07 4.93-1.41 1.41" />
        </svg>
      </span>
    </button>
  );
}
