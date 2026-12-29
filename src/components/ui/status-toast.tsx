"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const TOAST_EVENT = "portfolio-status-toast";

export function showStatusToast(message: string): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<string>(TOAST_EVENT, { detail: message }));
}

export function StatusToastHost() {
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const idRef = useRef(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const handleToast = (event: Event) => {
      const detail = (event as CustomEvent<unknown>).detail;
      if (typeof detail !== "string" || !detail.trim()) return;
      idRef.current += 1;
      setToast({ id: idRef.current, message: detail.trim() });
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setToast(null), 2800);
    };

    window.addEventListener(TOAST_EVENT, handleToast);
    return () => {
      clearTimeout(timerRef.current);
      window.removeEventListener(TOAST_EVENT, handleToast);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-20 z-[120] flex justify-center px-4 print:hidden sm:bottom-6"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence mode="wait">
        {toast && (
          <motion.div
            key={toast.id}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full border border-[#2d303a] bg-[#17181c] px-4 py-2 text-xs font-medium text-[#f6f5f0] dark:border-[#d8d5ca] dark:bg-[#f3f2ed] dark:text-[#14151a]"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-[#ebbf47]"
            />
            <span>{toast.message}</span>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss message"
              className="ml-0.5 cursor-pointer rounded-full p-0.5 opacity-65 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ebbf47]"
            >
              <svg
                className="h-3 w-3"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
