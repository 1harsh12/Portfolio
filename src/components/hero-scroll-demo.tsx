"use client";

import React from "react";
import { motion } from "framer-motion";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import Image from "next/image";

export function HeroScrollDemo() {
  return (
    <section
      id="preview"
      className="relative flex flex-col overflow-hidden pb-16 pt-10"
    >
      {/* Subtle architectural dot canvas that melts seamlessly into the page */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(9,9,11,0.08)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_30%,transparent_100%)] dark:bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)]"
      />

      <div className="relative z-10">
        <ContainerScroll
          titleComponent={
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-4"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/80 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-600 backdrop-blur-sm dark:border-white/10 dark:bg-zinc-900/70 dark:text-zinc-400">
                Portfolio · 2026
              </span>
              <h1 className="max-w-4xl bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-600 bg-clip-text text-4xl font-bold leading-[1.05] tracking-[-0.04em] text-transparent dark:from-white dark:via-zinc-100 dark:to-zinc-500 sm:text-6xl md:text-[5.25rem]">
                Your Name
              </h1>
              <p className="text-xs font-medium tracking-wide text-zinc-500 dark:text-zinc-400">
                Scroll to explore
              </p>
            </motion.div>
          }
        >
          <Image
            src="/hero-preview.png"
            alt="Tactile Interaction Lab dashboard preview"
            height={1000}
            width={1600}
            priority
            className="mx-auto h-full w-full rounded-2xl object-cover object-left-top"
            draggable={false}
          />
        </ContainerScroll>
      </div>
    </section>
  );
}
