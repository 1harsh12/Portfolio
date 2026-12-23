"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import StackingCards, { StackingCardItem } from "@/components/ui/stacking-cards";

interface ProjectEntry {
  title: string;
  category: string;
  year?: string;
  description: string;
  image?: string;
  alt?: string;
  demoUrl?: string;
  githubUrl?: string;
  accent: string;
  isShowAll?: boolean;
}

// Replace demoUrl and githubUrl with your real project links when ready.
const PROJECTS: ProjectEntry[] = [
  {
    title: "Kinetix UI",
    category: "UI Kit",
    year: "2026",
    description:
      "Spring-driven React primitives built for smooth, tactile web interfaces with zero layout jitter.",
    image: "/projects/kinetix.png",
    alt: "Kinetix UI — Spring-driven React primitives",
    demoUrl: "#",
    githubUrl: "#",
    accent: "#3d8bff",
  },
  {
    title: "Fieldnotes",
    category: "Canvas",
    year: "2025",
    description:
      "Spatial research and connected graph app for organizing ideas, notes, and references visually.",
    image: "/projects/fieldnotes.png",
    alt: "Fieldnotes — Spatial research & graph app",
    demoUrl: "#",
    githubUrl: "#",
    accent: "#46bfa6",
  },
  {
    title: "Sonora",
    category: "Audio",
    year: "2025",
    description:
      "Browser-native modular synth powered by Web Audio API and crisp, responsive hardware-style controls.",
    image: "/projects/sonora.png",
    alt: "Sonora — Browser-native modular synth",
    demoUrl: "#",
    githubUrl: "#",
    accent: "#a689ff",
  },
  {
    title: "Monolith",
    category: "Tooling",
    year: "2024",
    description:
      "Design token compiler and CLI for keeping colors, spacing, and themes consistent across apps.",
    image: "/projects/monolith.png",
    alt: "Monolith — Design token compiler & CLI",
    demoUrl: "#",
    githubUrl: "#",
    accent: "#fc995c",
  },
  {
    title: "Show all",
    category: "Archive",
    description:
      "Explore the complete collection of shipped web apps, UI kits, and interactive experiments.",
    githubUrl: "#",
    accent: "#3d8bff",
    isShowAll: true,
  },
];

function ArrowUpRight() {
  return (
    <svg
      className="h-3.5 w-3.5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="work"
      className="relative w-full border-t border-zinc-200 px-6 pt-24 pb-28 dark:border-white/10 sm:px-20 lg:px-24"
    >
      <div className="mx-auto w-full max-w-5xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-col justify-between gap-4 sm:mb-16 sm:flex-row sm:items-end"
        >
          <div className="flex flex-col gap-2">
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-500">
              03 · Projects
            </span>
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
              Selected Work
            </h2>
          </div>

          <p className="text-xs text-zinc-500">
            Scroll to stack · {String(PROJECTS.length).padStart(2, "0")} featured
          </p>
        </motion.div>

        {/* Stacking Cards Deck */}
        <StackingCards
          totalCards={PROJECTS.length}
          scaleMultiplier={0.035}
          data-stacking-track="projects"
          className="flex flex-col gap-10 pb-24 sm:gap-14 sm:pb-32"
        >
          {PROJECTS.map((project, index) => {
            const number = String(index + 1).padStart(2, "0");

            return (
              <StackingCardItem
                key={project.title}
                index={index}
                topPosition={`calc(4.5rem + ${index * 20}px)`}
                className="h-[490px] sm:h-[440px]"
              >
                {project.isShowAll ? (
                  <article className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl border border-zinc-800/80 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black p-8 text-white shadow-[0_28px_70px_-24px_rgba(0,0,0,0.45)] dark:border-white/15 dark:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)] sm:p-12">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#3d8bff]/20 blur-3xl"
                    />

                    <div className="relative z-10 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-400">
                      <span>{number} · {project.category}</span>
                      <span>All</span>
                    </div>

                    <div className="relative z-10 flex flex-col items-start gap-5">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-xl font-light leading-none text-white">
                        +
                      </span>
                      <div className="max-w-lg">
                        <h3 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                          {project.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 sm:text-base">
                          {project.description}
                        </p>
                      </div>
                    </div>

                    <div className="relative z-10">
                      <a
                        href={project.githubUrl ?? "#"}
                        onClick={(e) => {
                          if (!project.githubUrl || project.githubUrl === "#") e.preventDefault();
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-zinc-950 transition-[opacity,transform] hover:scale-[1.02] hover:opacity-90 active:scale-[0.98]"
                      >
                        View all projects
                        <ArrowUpRight />
                      </a>
                    </div>
                  </article>
                ) : (
                  <article className="relative grid h-full w-full grid-cols-1 overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-[0_24px_60px_-24px_rgba(0,0,0,0.18)] dark:border-white/12 dark:bg-[#111114] dark:shadow-[0_28px_72px_-22px_rgba(0,0,0,0.8)] md:grid-cols-[1.05fr_0.95fr]">
                    {/* Subtle accent wash */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full opacity-[0.12] blur-3xl dark:opacity-[0.16]"
                      style={{ backgroundColor: project.accent }}
                    />

                    {/* Text Content */}
                    <div className="relative z-10 flex flex-col justify-between p-6 sm:p-10">
                      <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: project.accent }}
                          aria-hidden="true"
                        />
                        <span>{number}</span>
                        <span>·</span>
                        <span>{project.category}</span>
                        {project.year && (
                          <>
                            <span>·</span>
                            <span>{project.year}</span>
                          </>
                        )}
                      </div>

                      <div className="my-4 md:my-0">
                        <h3 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
                          {project.title}
                        </h3>
                        <p className="mt-2.5 max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {project.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <a
                          href={project.demoUrl ?? "#"}
                          onClick={(e) => {
                            if (!project.demoUrl || project.demoUrl === "#") e.preventDefault();
                          }}
                          className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-4 py-2 text-xs font-medium text-white transition-[opacity,transform] hover:scale-[1.02] hover:opacity-90 active:scale-[0.98] dark:bg-white dark:text-zinc-950"
                        >
                          Demo
                          <ArrowUpRight />
                        </a>
                        <a
                          href={project.githubUrl ?? "#"}
                          onClick={(e) => {
                            if (!project.githubUrl || project.githubUrl === "#") e.preventDefault();
                          }}
                          className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 px-4 py-2 text-xs font-medium text-zinc-800 transition-[background-color,transform] hover:scale-[1.02] hover:bg-zinc-100 active:scale-[0.98] dark:border-white/15 dark:text-zinc-200 dark:hover:bg-white/10"
                        >
                          Show code
                        </a>
                      </div>
                    </div>

                    {/* Preview Image */}
                    {project.image && (
                      <div className="relative min-h-[210px] w-full overflow-hidden border-t border-zinc-200 bg-zinc-100 dark:border-white/10 dark:bg-zinc-900 md:min-h-full md:border-l md:border-t-0">
                        <Image
                          src={project.image}
                          alt={project.alt ?? project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 480px"
                          className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                        />
                      </div>
                    )}
                  </article>
                )}
              </StackingCardItem>
            );
          })}
        </StackingCards>
      </div>
    </section>
  );
}
