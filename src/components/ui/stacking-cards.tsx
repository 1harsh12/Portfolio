// author: Khoa Phan <https://www.pldkhoa.dev>

"use client";

import {
  createContext,
  useContext,
  useRef,
  type HTMLAttributes,
  type PropsWithChildren,
} from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
  type UseScrollOptions,
} from "framer-motion";
import { cn } from "@/lib/utils";

interface StackingCardsProps
  extends PropsWithChildren, HTMLAttributes<HTMLDivElement> {
  scrollOptions?: Omit<UseScrollOptions, "target">;
  scaleMultiplier?: number;
  totalCards: number;
}

interface StackingCardItemProps
  extends HTMLAttributes<HTMLDivElement>, PropsWithChildren {
  index: number;
  topPosition?: string;
}

const StackingCardsContext = createContext<{
  progress: MotionValue<number>;
  scaleMultiplier?: number;
  totalCards: number;
} | null>(null);

export default function StackingCards({
  children,
  className,
  scrollOptions,
  scaleMultiplier = 0.03,
  totalCards,
  ...props
}: StackingCardsProps) {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    offset: ["start start", "end end"],
    ...scrollOptions,
    target: targetRef,
  });

  return (
    <StackingCardsContext.Provider
      value={{ progress: scrollYProgress, scaleMultiplier, totalCards }}
    >
      <div className={cn("relative", className)} ref={targetRef} {...props}>
        {children}
      </div>
    </StackingCardsContext.Provider>
  );
}

export function StackingCardItem({
  index,
  topPosition,
  className,
  style,
  children,
  ...props
}: StackingCardItemProps) {
  const {
    progress,
    scaleMultiplier = 0.03,
    totalCards,
  } = useStackingCardsContext();

  const safeTotal = Math.max(1, totalCards);
  const scaleTo = 1 - (safeTotal - index) * scaleMultiplier;
  const start = Math.min(0.99, index * (1 / safeTotal));
  const scale = useTransform(progress, [start, 1], [1, scaleTo]);
  const top = topPosition ?? `${5 + index * 3}%`;

  return (
    <div
      className={cn("sticky top-0", className)}
      style={{ zIndex: index + 1, ...style }}
      {...props}
    >
      <motion.div
        className="relative h-full origin-top will-change-transform"
        style={{ top, scale }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export const useStackingCardsContext = () => {
  const context = useContext(StackingCardsContext);
  if (!context) {
    throw new Error("StackingCardItem must be used within StackingCards");
  }
  return context;
};
