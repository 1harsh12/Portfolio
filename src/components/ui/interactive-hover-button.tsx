"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface InteractiveHoverButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text?: string;
}

export const InteractiveHoverButton = React.forwardRef<
  HTMLButtonElement,
  InteractiveHoverButtonProps
>(({ children, text, className, ...props }, ref) => {
  const label = children ?? text;

  return (
    <button
      ref={ref}
      type={props.type ?? "button"}
      className={cn(
        "group relative inline-flex w-auto cursor-pointer items-center justify-center overflow-hidden rounded-full border border-zinc-300 bg-white px-6 py-2.5 text-center text-sm font-semibold text-zinc-900 shadow-sm transition-[color,background-color,border-color,transform] duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:border-white/15 dark:bg-zinc-950 dark:text-zinc-100",
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="h-2 w-2 rounded-full bg-zinc-950 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[100.8] dark:bg-zinc-100"
        />
        <span className="inline-block transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-12 group-hover:opacity-0">
          {label}
        </span>
      </div>

      <div className="absolute inset-0 z-10 flex translate-x-12 items-center justify-center gap-2 text-zinc-100 opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:opacity-100 dark:text-zinc-950">
        <span>{label}</span>
        <svg
          className="h-4 w-4 shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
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
});
InteractiveHoverButton.displayName = "InteractiveHoverButton";
