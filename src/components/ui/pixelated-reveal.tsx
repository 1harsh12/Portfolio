"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface PixelatedSlide {
  id: string;
  color: string;
  content: React.ReactNode;
}

export interface PixelatedRevealProps {
  slides: PixelatedSlide[];
  activeIndex: number;
  gridSize?: number;
  /** Duration in ms for the cover pass (and again for the uncover pass). */
  stepDuration?: number;
  className?: string;
}

function buildOrder(count: number, seed: number): number[] {
  const arr = Array.from({ length: count }, (_, i) => i);
  let state = seed >>> 0;
  const rand = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function PixelatedReveal({
  slides,
  activeIndex,
  gridSize = 7,
  stepDuration = 280,
  className,
}: PixelatedRevealProps) {
  const safeActive = slides.length
    ? Math.min(Math.max(0, activeIndex), slides.length - 1)
    : 0;

  const [displayIndex, setDisplayIndex] = useState(safeActive);
  const displayIndexRef = useRef(safeActive);
  const pixelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const cells = useMemo(() => {
    const size = 100 / gridSize;
    const list: { index: number; left: string; top: string; size: string }[] = [];
    for (let row = 0; row < gridSize; row++) {
      for (let col = 0; col < gridSize; col++) {
        list.push({
          index: row * gridSize + col,
          left: `${col * size}%`,
          top: `${row * size}%`,
          size: `${size + 0.15}%`,
        });
      }
    }
    return list;
  }, [gridSize]);

  useEffect(() => {
    if (!slides.length) return;
    if (safeActive === displayIndexRef.current) return;

    const clearAll = () => {
      for (const timer of timersRef.current) clearTimeout(timer);
      timersRef.current = [];
    };

    clearAll();

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      const raf = window.requestAnimationFrame(() => {
        displayIndexRef.current = safeActive;
        setDisplayIndex(safeActive);
      });
      return () => window.cancelAnimationFrame(raf);
    }

    const total = gridSize * gridSize;
    const stagger = stepDuration / total;
    const coverOrder = buildOrder(total, safeActive * 97 + 13);
    const uncoverOrder = buildOrder(total, safeActive * 193 + 41);
    const nextColor = slides[safeActive]?.color ?? "#3d8bff";

    // Reset all pixels hidden immediately before starting cover wave.
    for (const el of pixelRefs.current) {
      if (el) {
        el.style.display = "none";
        el.style.backgroundColor = nextColor;
      }
    }

    // Wave 1: Cover randomly.
    coverOrder.forEach((cellIdx, step) => {
      const t = setTimeout(() => {
        const el = pixelRefs.current[cellIdx];
        if (el) el.style.display = "block";
      }, step * stagger);
      timersRef.current.push(t);
    });

    // Midpoint: Swap underlying slide.
    const swapTimer = setTimeout(() => {
      displayIndexRef.current = safeActive;
      setDisplayIndex(safeActive);
    }, stepDuration);
    timersRef.current.push(swapTimer);

    // Wave 2: Uncover randomly.
    uncoverOrder.forEach((cellIdx, step) => {
      const t = setTimeout(() => {
        const el = pixelRefs.current[cellIdx];
        if (el) el.style.display = "none";
      }, stepDuration + step * stagger);
      timersRef.current.push(t);
    });

    return clearAll;
  }, [gridSize, safeActive, slides, stepDuration]);

  if (!slides.length) return null;
  const shown = slides[Math.min(displayIndex, slides.length - 1)] ?? slides[0];

  return (
    <div
      className={cn(
        "relative aspect-square w-full overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-950 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.28)] dark:border-white/12 dark:shadow-[0_28px_72px_-24px_rgba(0,0,0,0.85)]",
        className
      )}
    >
      {/* Active Slide Content */}
      <div className="absolute inset-0">{shown.content}</div>

      {/* Dynamic Pixel Grid Overlay */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
        {cells.map((cell) => (
          <div
            key={cell.index}
            ref={(node) => {
              pixelRefs.current[cell.index] = node;
            }}
            style={{
              display: "none",
              position: "absolute",
              left: cell.left,
              top: cell.top,
              width: cell.size,
              height: cell.size,
            }}
          />
        ))}
      </div>
    </div>
  );
}
