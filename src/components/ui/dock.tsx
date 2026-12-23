"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export type DockIconComponent = React.ComponentType<{ className?: string }>;

export interface DockItem {
  id?: string;
  icon: DockIconComponent;
  label: string;
  active?: boolean;
  dividerBefore?: boolean;
  onClick?: () => void;
}

export interface DockProps {
  className?: string;
  items: DockItem[];
}

interface DockIconButtonProps extends DockItem {
  className?: string;
}

const floatingAnimation = {
  initial: { y: 0 },
  animate: {
    y: [-2, 2, -2],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut" as const,
    },
  },
};

const DockIconButton = React.forwardRef<HTMLButtonElement, DockIconButtonProps>(
  ({ icon: Icon, label, active = false, onClick, className }, ref) => {
    return (
      <motion.button
        ref={ref}
        type="button"
        aria-label={label}
        aria-current={active ? "true" : undefined}
        whileHover={{ scale: 1.08, x: 2 }}
        whileTap={{ scale: 0.94 }}
        onClick={onClick}
        className={cn(
          "group relative rounded-xl p-2.5 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400/50 dark:focus-visible:ring-white/30 sm:p-3",
          active
            ? "text-white dark:text-zinc-950"
            : "text-zinc-500 hover:bg-zinc-900/5 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white",
          className
        )}
      >
        {active && (
          <motion.span
            layoutId="dock-active-pill"
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            aria-hidden="true"
            className="absolute inset-0 -z-10 rounded-xl bg-zinc-900 shadow-sm dark:bg-white"
          />
        )}
        <Icon className="relative z-10 h-5 w-5" />
        <span
          className={cn(
            "pointer-events-none absolute left-full top-1/2 ml-3 -translate-y-1/2 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-900 opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-100"
          )}
        >
          {label}
        </span>
      </motion.button>
    );
  }
);
DockIconButton.displayName = "DockIconButton";

const Dock = React.forwardRef<HTMLDivElement, DockProps>(
  ({ items, className }, ref) => {
    return (
      <motion.div
        ref={ref}
        initial="initial"
        animate="animate"
        variants={floatingAnimation}
        className={cn(
          "isolate flex flex-col items-center gap-1 rounded-2xl border border-zinc-200 bg-white/85 p-1.5 shadow-[0_14px_30px_-14px_rgba(0,0,0,0.2)] backdrop-blur-lg transition-[color,background-color,border-color,box-shadow] duration-300 dark:border-white/10 dark:bg-zinc-950/85 dark:shadow-[0_20px_40px_-16px_rgba(0,0,0,0.85)] sm:p-2",
          className
        )}
      >
        {items.map((item) => (
          <React.Fragment key={item.label}>
            {item.dividerBefore && (
              <span
                aria-hidden="true"
                className="my-1 h-px w-6 bg-zinc-200 dark:bg-white/10"
              />
            )}
            <DockIconButton {...item} />
          </React.Fragment>
        ))}
      </motion.div>
    );
  }
);
Dock.displayName = "Dock";

export { Dock };
