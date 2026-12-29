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
        "group relative inline-flex w-auto cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 border-[#17181c] bg-[#ffffff] px-6 py-2.5 text-center text-sm font-semibold text-[#17181c] transition-colors duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2649c4] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] dark:border-[#f3f2ed] dark:bg-[#1c1e25] dark:text-[#f3f2ed] dark:focus-visible:ring-[#6d8df5]",
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="h-2.5 w-2.5 rounded-full bg-[#2649c4] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[100.8] motion-reduce:transition-none dark:bg-[#6d8df5]"
        />
        <span className="inline-block transition-[transform,opacity] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-10 group-hover:opacity-0 motion-reduce:transition-none">
          {label}
        </span>
      </div>

      <div className="absolute inset-0 z-10 flex translate-x-10 items-center justify-center gap-2 text-white opacity-0 transition-[transform,opacity] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:opacity-100 motion-reduce:transition-none dark:text-[#14151a]">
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
