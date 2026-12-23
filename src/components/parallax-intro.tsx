"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const PARALLAX_LAYERS = {
  back: "https://cdn.prod.website-files.com/671752cd4027f01b1b8f1c7f/6717795be09b462b2e8ebf71_osmo-parallax-layer-3.webp",
  mid: "https://cdn.prod.website-files.com/671752cd4027f01b1b8f1c7f/6717795b4d5ac529e7d3a562_osmo-parallax-layer-2.webp",
  front: "https://cdn.prod.website-files.com/671752cd4027f01b1b8f1c7f/6717795bb5aceca85011ad83_osmo-parallax-layer-1.webp",
};

export function ParallaxIntro({ title = "Portfolio" }: { title?: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const backY = useTransform(scrollYProgress, [0, 1], reduceMotion ? ["0%", "0%"] : ["0%", "70%"]);
  const midY = useTransform(scrollYProgress, [0, 1], reduceMotion ? ["0%", "0%"] : ["0%", "55%"]);
  const titleY = useTransform(scrollYProgress, [0, 1], reduceMotion ? ["0%", "0%"] : ["0%", "40%"]);
  const frontY = useTransform(scrollYProgress, [0, 1], reduceMotion ? ["0%", "0%"] : ["0%", "10%"]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-zinc-950"
    >
      {/* Visual Layer Stack */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[120%] overflow-hidden">
        {/* Layer 1: Far Background */}
        <motion.div
          style={{ y: backY }}
          className="absolute inset-x-0 -top-[17.5%] h-[117.5%] w-full will-change-transform"
        >
          <Image
            src={PARALLAX_LAYERS.back}
            alt=""
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover"
            draggable={false}
          />
        </motion.div>

        {/* Layer 2: Mid Horizon */}
        <motion.div
          style={{ y: midY }}
          className="absolute inset-x-0 -top-[17.5%] h-[117.5%] w-full will-change-transform"
        >
          <Image
            src={PARALLAX_LAYERS.mid}
            alt=""
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover"
            draggable={false}
          />
        </motion.div>

        {/* Layer 3: Title tucked behind the foreground peak */}
        <motion.div
          style={{ y: titleY }}
          className="absolute inset-x-0 top-0 flex h-[100svh] w-full items-center justify-center px-6 will-change-transform"
        >
          <h1 className="text-center text-[clamp(3.5rem,12vw,11rem)] font-extrabold leading-none tracking-[-0.04em] text-[#efeeec] drop-shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
            {title}
          </h1>
        </motion.div>

        {/* Layer 4: Foreground */}
        <motion.div
          style={{ y: frontY }}
          className="absolute inset-x-0 -top-[17.5%] h-[117.5%] w-full will-change-transform"
        >
          <Image
            src={PARALLAX_LAYERS.front}
            alt=""
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover"
            draggable={false}
          />
        </motion.div>
      </div>

      {/* Subtle Bottom Fade blending into the active light/dark page background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[24%] bg-[linear-gradient(to_top,#fafafa_0%,rgba(250,250,250,0.74)_22%,rgba(250,250,250,0.38)_52%,rgba(250,250,250,0.08)_82%,transparent_100%)] dark:bg-[linear-gradient(to_top,#09090b_0%,rgba(9,9,11,0.74)_22%,rgba(9,9,11,0.38)_52%,rgba(9,9,11,0.08)_82%,transparent_100%)]"
      />

      {/* Minimal Scroll Cue */}
      <a
        href="#preview"
        aria-label="Scroll to explore"
        className="group absolute bottom-8 left-1/2 z-30 inline-flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/20 bg-black/35 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-white/90 backdrop-blur-md transition-[background-color,border-color,transform] hover:border-white/35 hover:bg-black/50 active:scale-[0.97]"
      >
        <span>Scroll to explore</span>
        <svg
          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 5v14" />
          <path d="m19 12-7 7-7-7" />
        </svg>
      </a>
    </section>
  );
}
