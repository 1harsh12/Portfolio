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

const DockIconButton = React.forwardRef<HTMLButtonElement, DockIconButtonProps>(
  ({ icon: Icon, label, active = false, onClick, className }, ref) => {
    return (
      <motion.button
        ref={ref}
        type="button"
        aria-label={label}
        aria-current={active ? "true" : undefined}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onClick}
        className={cn(
          "group relative cursor-pointer rounded-xl p-2.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:p-3",
          active
            ? "text-white dark:text-[#14151a]"
            : "text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]",
          className
        )}
      >
        {active && (
          <motion.span
            layoutId="dock-active-pill"
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="absolute inset-0 -z-10 rounded-xl bg-[#2649c4] dark:bg-[#6d8df5]"
          />
        )}
        <Icon className="relative z-10 h-[18px] w-[18px] sm:h-5 sm:w-5" />
        <span
          className={cn(
            "pointer-events-none absolute bottom-full left-1/2 mb-2.5 -translate-x-1/2 whitespace-nowrap rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2.5 py-1 text-xs font-semibold text-[var(--foreground)] opacity-0 transition-[opacity,transform] duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 sm:bottom-auto sm:left-full sm:top-1/2 sm:mb-0 sm:ml-3 sm:translate-x-1 sm:-translate-y-1/2 sm:group-hover:translate-x-0 sm:group-focus-visible:translate-x-0"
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
      <div
        ref={ref}
        className={cn(
          "isolate flex flex-row items-center gap-0.5 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-1.5 transition-colors duration-200 sm:flex-col sm:gap-1 sm:p-2",
          className
        )}
      >
        {items.map((item) => (
          <React.Fragment key={item.label}>
            {item.dividerBefore && (
              <span
                aria-hidden="true"
                className="mx-1 h-5 w-px bg-[var(--line)] sm:mx-0 sm:my-1 sm:h-px sm:w-6"
              />
            )}
            <DockIconButton {...item} />
          </React.Fragment>
        ))}
      </div>
    );
  }
);
Dock.displayName = "Dock";

export { Dock };
