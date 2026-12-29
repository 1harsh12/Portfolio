"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const PARALLAX_LAYERS = {
  back: "https://cdn.prod.website-files.com/671752cd4027f01b1b8f1c7f/6717795be09b462b2e8ebf71_osmo-parallax-layer-3.webp",
  mid: "https://cdn.prod.website-files.com/671752cd4027f01b1b8f1c7f/6717795b4d5ac529e7d3a562_osmo-parallax-layer-2.webp",
  front: "https://cdn.prod.website-files.com/671752cd4027f01b1b8f1c7f/6717795bb5aceca85011ad83_osmo-parallax-layer-1.webp",
};

// Deterministic multi-depth alpine starfield (SSR-safe, zero Math.random).
const NIGHT_STARS: {
  x: number;
  y: number;
  size: number;
  opacity: number;
  color: string;
  dur: number;
  delay: number;
}[] = [
    // Brighter anchor stars (slight blue-white / warm-white color variation)
    { x: 12, y: 14, size: 2.2, opacity: 0.95, color: "#e8f1ff", dur: 4.2, delay: 0.3 },
    { x: 28, y: 9, size: 2.0, opacity: 0.9, color: "#fff6e5", dur: 3.6, delay: 1.4 },
    { x: 44, y: 16, size: 2.1, opacity: 0.92, color: "#dcebff", dur: 4.8, delay: 0.8 },
    { x: 61, y: 11, size: 2.3, opacity: 0.96, color: "#ffffff", dur: 3.9, delay: 2.1 },
    { x: 76, y: 20, size: 2.0, opacity: 0.88, color: "#ffeccf", dur: 4.5, delay: 0.5 },
    { x: 89, y: 13, size: 2.1, opacity: 0.92, color: "#e2eeff", dur: 5.1, delay: 1.7 },
    { x: 6, y: 28, size: 1.9, opacity: 0.85, color: "#f8fafc", dur: 4.0, delay: 1.1 },
    { x: 52, y: 7, size: 1.9, opacity: 0.88, color: "#dbeafe", dur: 3.7, delay: 2.5 },
    { x: 35, y: 25, size: 1.8, opacity: 0.82, color: "#ffffff", dur: 4.6, delay: 0.2 },
    // Medium field stars
    { x: 4, y: 10, size: 1.4, opacity: 0.72, color: "#f1f5f9", dur: 3.5, delay: 0.9 },
    { x: 9, y: 21, size: 1.3, opacity: 0.65, color: "#e2e8f0", dur: 4.3, delay: 1.8 },
    { x: 16, y: 7, size: 1.5, opacity: 0.78, color: "#ffffff", dur: 5.0, delay: 0.4 },
    { x: 19, y: 26, size: 1.2, opacity: 0.6, color: "#cbd5e1", dur: 3.8, delay: 2.2 },
    { x: 23, y: 17, size: 1.5, opacity: 0.75, color: "#e0f2fe", dur: 4.7, delay: 1.2 },
    { x: 25, y: 34, size: 1.3, opacity: 0.55, color: "#ffffff", dur: 4.1, delay: 0.6 },
    { x: 31, y: 19, size: 1.4, opacity: 0.7, color: "#f8fafc", dur: 5.2, delay: 1.5 },
    { x: 38, y: 12, size: 1.6, opacity: 0.78, color: "#fef3c7", dur: 3.9, delay: 2.0 },
    { x: 41, y: 29, size: 1.2, opacity: 0.55, color: "#e2e8f0", dur: 4.4, delay: 0.7 },
    { x: 47, y: 23, size: 1.4, opacity: 0.68, color: "#ffffff", dur: 3.6, delay: 1.9 },
    { x: 50, y: 15, size: 1.3, opacity: 0.62, color: "#dbeafe", dur: 4.9, delay: 1.0 },
    { x: 55, y: 26, size: 1.5, opacity: 0.72, color: "#f8fafc", dur: 4.2, delay: 2.4 },
    { x: 58, y: 19, size: 1.2, opacity: 0.58, color: "#ffffff", dur: 3.7, delay: 0.1 },
    { x: 65, y: 24, size: 1.4, opacity: 0.68, color: "#e0e7ff", dur: 4.6, delay: 1.6 },
    { x: 69, y: 8, size: 1.5, opacity: 0.76, color: "#ffffff", dur: 5.3, delay: 0.5 },
    { x: 72, y: 15, size: 1.3, opacity: 0.64, color: "#fef9c3", dur: 4.0, delay: 2.3 },
    { x: 78, y: 9, size: 1.4, opacity: 0.7, color: "#dbeafe", dur: 3.8, delay: 1.3 },
    { x: 83, y: 27, size: 1.3, opacity: 0.62, color: "#f1f5f9", dur: 4.5, delay: 0.8 },
    { x: 85, y: 6, size: 1.5, opacity: 0.78, color: "#ffffff", dur: 4.1, delay: 2.0 },
    { x: 92, y: 22, size: 1.4, opacity: 0.68, color: "#e2e8f0", dur: 3.9, delay: 0.3 },
    { x: 95, y: 9, size: 1.3, opacity: 0.66, color: "#dbeafe", dur: 4.8, delay: 1.4 },
    { x: 97, y: 31, size: 1.2, opacity: 0.52, color: "#ffffff", dur: 4.3, delay: 0.9 },
    // Fine background dust stars (subtle depth)
    { x: 2, y: 18, size: 1, opacity: 0.45, color: "#ffffff", dur: 5.5, delay: 1.1 },
    { x: 7, y: 35, size: 1, opacity: 0.4, color: "#cbd5e1", dur: 4.8, delay: 0.2 },
    { x: 11, y: 39, size: 1, opacity: 0.38, color: "#e2e8f0", dur: 5.1, delay: 2.3 },
    { x: 14, y: 23, size: 1, opacity: 0.48, color: "#dbeafe", dur: 4.4, delay: 1.7 },
    { x: 18, y: 13, size: 1, opacity: 0.42, color: "#ffffff", dur: 5.4, delay: 0.6 },
    { x: 20, y: 37, size: 1, opacity: 0.35, color: "#cbd5e1", dur: 4.9, delay: 2.1 },
    { x: 27, y: 22, size: 1, opacity: 0.46, color: "#ffffff", dur: 4.2, delay: 1.3 },
    { x: 29, y: 31, size: 1, opacity: 0.4, color: "#e0f2fe", dur: 5.2, delay: 0.4 },
    { x: 33, y: 14, size: 1, opacity: 0.44, color: "#ffffff", dur: 4.7, delay: 1.9 },
    { x: 36, y: 36, size: 1, opacity: 0.36, color: "#cbd5e1", dur: 5.0, delay: 0.8 },
    { x: 40, y: 19, size: 1, opacity: 0.48, color: "#f8fafc", dur: 4.3, delay: 2.5 },
    { x: 43, y: 8, size: 1, opacity: 0.45, color: "#ffffff", dur: 4.6, delay: 1.0 },
    { x: 46, y: 34, size: 1, opacity: 0.34, color: "#e2e8f0", dur: 5.3, delay: 0.5 },
    { x: 49, y: 28, size: 1, opacity: 0.42, color: "#ffffff", dur: 4.1, delay: 1.8 },
    { x: 54, y: 12, size: 1, opacity: 0.5, color: "#dbeafe", dur: 4.9, delay: 0.3 },
    { x: 57, y: 33, size: 1, opacity: 0.38, color: "#ffffff", dur: 4.5, delay: 2.2 },
    { x: 60, y: 29, size: 1, opacity: 0.42, color: "#cbd5e1", dur: 5.2, delay: 1.2 },
    { x: 63, y: 16, size: 1, opacity: 0.48, color: "#ffffff", dur: 4.4, delay: 0.7 },
    { x: 67, y: 32, size: 1, opacity: 0.36, color: "#e2e8f0", dur: 4.8, delay: 1.5 },
    { x: 71, y: 26, size: 1, opacity: 0.44, color: "#ffffff", dur: 5.1, delay: 2.4 },
    { x: 74, y: 34, size: 1, opacity: 0.35, color: "#dbeafe", dur: 4.0, delay: 0.1 },
    { x: 77, y: 14, size: 1, opacity: 0.46, color: "#ffffff", dur: 4.7, delay: 1.6 },
    { x: 80, y: 31, size: 1, opacity: 0.38, color: "#cbd5e1", dur: 5.4, delay: 0.9 },
    { x: 84, y: 19, size: 1, opacity: 0.44, color: "#f8fafc", dur: 4.2, delay: 2.0 },
    { x: 87, y: 36, size: 1, opacity: 0.34, color: "#e2e8f0", dur: 5.0, delay: 1.1 },
    { x: 91, y: 15, size: 1, opacity: 0.48, color: "#ffffff", dur: 4.6, delay: 0.4 },
    { x: 94, y: 27, size: 1, opacity: 0.4, color: "#dbeafe", dur: 4.9, delay: 1.8 },
    { x: 98, y: 17, size: 1, opacity: 0.42, color: "#ffffff", dur: 5.3, delay: 0.6 },
    { x: 15, y: 32, size: 1, opacity: 0.38, color: "#e0e7ff", dur: 4.5, delay: 1.4 },
    { x: 22, y: 6, size: 1, opacity: 0.45, color: "#ffffff", dur: 4.8, delay: 2.2 },
    { x: 34, y: 5, size: 1, opacity: 0.42, color: "#dbeafe", dur: 5.1, delay: 0.9 },
    { x: 48, y: 5, size: 1, opacity: 0.4, color: "#ffffff", dur: 4.4, delay: 1.7 },
    { x: 66, y: 5, size: 1, opacity: 0.46, color: "#fef9c3", dur: 4.7, delay: 0.2 },
    { x: 81, y: 5, size: 1, opacity: 0.42, color: "#ffffff", dur: 5.2, delay: 1.3 },
    { x: 93, y: 6, size: 1, opacity: 0.44, color: "#e2e8f0", dur: 4.3, delay: 2.0 },
  ];

export function ParallaxIntro({
  eyebrow = "Hello world, I am",
  title = "Harsh Kumar Chaurasia",
}: {
  eyebrow?: string;
  title?: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const backY = useTransform(scrollYProgress, [0, 1], reduceMotion ? ["0%", "0%"] : ["0%", "32%"]);
  const skyY = useTransform(scrollYProgress, [0, 1], reduceMotion ? ["0%", "0%"] : ["0%", "26%"]);
  const midY = useTransform(scrollYProgress, [0, 1], reduceMotion ? ["0%", "0%"] : ["0%", "22%"]);
  const titleY = useTransform(scrollYProgress, [0, 1], reduceMotion ? ["0%", "0%"] : ["0%", "14%"]);
  const frontY = useTransform(scrollYProgress, [0, 1], reduceMotion ? ["0%", "0%"] : ["0%", "4%"]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#9cc3e6] dark:bg-[#030712]"
    >
      {/* Visual Layer Stack */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[120%] overflow-hidden">
        {/* Layer 1: Original Osmo sky & horizon (kept sharp so it aligns seamlessly with Layer 2) */}
        <motion.div
          style={{ y: backY }}
          className="absolute inset-x-0 -top-[17.5%] h-[117.5%] w-full will-change-transform dark:hidden"
        >
          <Image
            src={PARALLAX_LAYERS.back}
            alt=""
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover brightness-[1.03] contrast-[0.98] saturate-[1.04]"
            draggable={false}
          />
        </motion.div>

        {/* Light Mode Only: Subtle airy daylight fog along the upper horizon */}
        <motion.div
          aria-hidden="true"
          style={{ y: skyY }}
          className="pointer-events-none absolute inset-x-0 -top-[17.5%] block h-[117.5%] w-full will-change-transform dark:hidden"
        >
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(120,175,230,0.14)_0%,rgba(220,236,252,0.18)_42%,rgba(246,245,240,0.42)_72%,transparent_100%)]" />
        </motion.div>

        {/* Dark Mode Only: Clean, opaque alpine night sky (completely replaces daytime sun smudge) */}
        <motion.div
          aria-hidden="true"
          style={{ y: skyY }}
          className="pointer-events-none absolute inset-x-0 -top-[17.5%] hidden h-[117.5%] w-full will-change-transform dark:block"
        >
          {/* Deep zenith to cool twilight horizon */}
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#02050f_0%,#050d20_32%,#0b1a36_52%,#172c50_68%,#253d63_82%,#0b1220_100%)]" />

          {/* Subtle tilted Milky Way atmospheric dust sweep */}
          <div className="absolute -left-[12%] top-[8%] h-[62%] w-[124%] -rotate-[16deg] bg-[radial-gradient(ellipse_55%_22%_at_50%_46%,rgba(148,184,235,0.14)_0%,rgba(99,130,196,0.08)_38%,transparent_72%)] blur-2xl" />

          {/* Multi-depth twinkling starfield masked cleanly above the mountain horizon */}
          <div className="absolute inset-x-0 top-[15%] bottom-0 [mask-image:linear-gradient(to_bottom,#000_0%,#000_48%,transparent_76%)]">
            {NIGHT_STARS.map((star, idx) => (
              <span
                key={idx}
                className="star-twinkle absolute rounded-full"
                style={
                  {
                    left: `${star.x}%`,
                    top: `${star.y}%`,
                    width: `${star.size}px`,
                    height: `${star.size}px`,
                    backgroundColor: star.color,
                    "--star-opacity": String(star.opacity),
                    "--twinkle-dur": `${(star.dur * 1.8).toFixed(1)}s`,
                    "--twinkle-delay": `${star.delay}s`,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>

          {/* Layered wispy night clouds & atmospheric sky haze */}
          <div
            className="cloud-drift absolute -left-[10%] top-[20%] h-44 w-[62%] rounded-full bg-[radial-gradient(ellipse_62%_46%_at_50%_50%,rgba(130,160,210,0.2)_0%,rgba(74,98,148,0.1)_48%,transparent_78%)] blur-3xl"
            style={{ "--cloud-dur": "76s", "--cloud-delay": "0s" } as React.CSSProperties}
          />
          <div
            className="cloud-drift absolute -right-[8%] top-[16%] h-48 w-[64%] rounded-full bg-[radial-gradient(ellipse_60%_44%_at_50%_50%,rgba(148,176,224,0.18)_0%,rgba(66,90,140,0.1)_46%,transparent_78%)] blur-3xl"
            style={{ "--cloud-dur": "88s", "--cloud-delay": "-14s" } as React.CSSProperties}
          />
          <div
            className="cloud-drift absolute left-[18%] top-[34%] h-40 w-[68%] rounded-full bg-[radial-gradient(ellipse_68%_45%_at_50%_50%,rgba(116,144,196,0.22)_0%,rgba(52,72,118,0.12)_50%,transparent_80%)] blur-3xl"
            style={{ "--cloud-dur": "68s", "--cloud-delay": "-8s" } as React.CSSProperties}
          />
          <div
            className="cloud-drift absolute -left-[6%] top-[44%] h-44 w-[58%] rounded-full bg-[radial-gradient(ellipse_64%_42%_at_50%_50%,rgba(140,166,214,0.18)_0%,rgba(58,80,126,0.1)_52%,transparent_80%)] blur-3xl"
            style={{ "--cloud-dur": "84s", "--cloud-delay": "-22s" } as React.CSSProperties}
          />
          <div
            className="cloud-drift absolute -right-[6%] top-[40%] h-48 w-[60%] rounded-full bg-[radial-gradient(ellipse_64%_44%_at_50%_50%,rgba(128,156,204,0.2)_0%,rgba(50,70,114,0.11)_50%,transparent_80%)] blur-3xl"
            style={{ "--cloud-dur": "80s", "--cloud-delay": "-18s" } as React.CSSProperties}
          />

          {/* Soft nocturnal valley fog rising gently behind the mountain ridge */}
          <div className="absolute inset-x-0 bottom-[16%] h-[42%] bg-[radial-gradient(ellipse_90%_55%_at_50%_68%,rgba(125,155,205,0.26)_0%,rgba(30,48,82,0.18)_46%,transparent_78%)] blur-2xl" />
        </motion.div>

        {/* Layer 2: Crisp Mid Mountain Peak (subtle moonlight grade in dark mode) */}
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
            className="object-cover dark:brightness-[0.52] dark:contrast-[1.12] dark:saturate-[0.62]"
            draggable={false}
          />
        </motion.div>

        {/* Layer 3: Title positioned higher in the open sky behind the foreground figure */}
        <motion.div
          style={{ y: titleY }}
          className="absolute inset-x-0 top-0 flex h-[100svh] w-full flex-col items-center justify-center gap-3 px-4 pb-[20vh] will-change-transform sm:gap-4 sm:px-6 sm:pb-[24vh]"
        >
          <p className="text-center font-mono text-xs font-medium tracking-[0.18em] text-white/95 dark:text-[#f3f2ed]/90 sm:text-sm">
            {eyebrow}
          </p>
          <h1 className="select-none whitespace-nowrap text-center font-sans text-[clamp(1.6rem,5.9vw,6.15rem)] font-bold leading-[1.0] tracking-[-0.045em] text-white dark:text-[#f3f2ed]">
            {title}
          </h1>
        </motion.div>

        {/* Layer 4: Foreground ridge & silhouette */}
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
            className="object-cover dark:brightness-[0.42] dark:contrast-[1.14] dark:saturate-[0.5]"
            draggable={false}
          />
        </motion.div>
      </div>

      {/* Bottom fade blending cleanly into the flat canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[24%] bg-[linear-gradient(to_top,#f6f5f0_0%,rgba(246,245,240,0.82)_24%,rgba(246,245,240,0.42)_54%,transparent_100%)] dark:bg-[linear-gradient(to_top,#14151a_0%,rgba(20,21,26,0.84)_24%,rgba(20,21,26,0.44)_54%,transparent_100%)]"
      />

      {/* Minimal Flat Scroll Cue */}
      <a
        href="#preview"
        aria-label="Scroll to explore"
        className="group absolute bottom-20 left-1/2 z-30 inline-flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#17181c]/15 bg-[#f6f5f0] px-4 py-2 text-xs font-semibold text-[#17181c] transition-[background-color,border-color,color] hover:border-[#2649c4] hover:bg-[#2649c4] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2649c4] dark:border-[#313542] dark:bg-[#1c1e25] dark:text-[#f3f2ed] dark:hover:border-[#6d8df5] dark:hover:bg-[#6d8df5] dark:hover:text-[#14151a] sm:bottom-8"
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
