"use client";

import Link from "next/link";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { SearchTrigger } from "@/components/command-palette";

const STACK = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Framer Motion",
  "Three.js",
  "Node.js",
  "GitHub",
];

const FEATURED_PROJECTS = [
  {
    name: "Kinetix UI",
    description: "Spring-driven React primitives built for smooth, tactile web interfaces.",
  },
  {
    name: "Fieldnotes",
    description: "Spatial research and connected graph app for organizing ideas visually.",
  },
  {
    name: "Sonora",
    description: "Browser-native modular synth powered by Web Audio API and crisp controls.",
  },
  {
    name: "Monolith",
    description: "Design token compiler and CLI for keeping styles consistent across apps.",
  },
];

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[#fafafa] text-zinc-950 dark:bg-[#09090b] dark:text-zinc-100">
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-zinc-200 bg-[#fafafa]/85 px-4 py-3.5 backdrop-blur-md print:hidden dark:border-white/10 dark:bg-[#09090b]/85 sm:px-6">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
            Back
          </Link>
          <span className="text-sm font-semibold tracking-tight">Resume</span>
        </div>

        <div className="flex items-center gap-2.5">
          <SearchTrigger />
          <button
            type="button"
            onClick={() => window.print()}
            className="cursor-pointer rounded-full bg-zinc-950 px-3.5 py-1.5 text-xs font-medium text-white transition-opacity hover:opacity-90 dark:bg-white dark:text-zinc-950"
          >
            Print / PDF
          </button>
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl px-6 py-12 sm:py-16">
        <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm print:border-0 print:bg-white print:p-0 print:shadow-none dark:border-white/10 dark:bg-zinc-950/80 sm:p-12">
          <div className="border-b border-zinc-200 pb-6 dark:border-white/10">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Your Name
            </h1>
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
              Add your role, email, location, and GitHub / LinkedIn links in{" "}
              <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs dark:bg-white/10">
                src/app/resume/page.tsx
              </code>
              .
            </p>
          </div>

          <section className="border-b border-zinc-200 py-6 dark:border-white/10">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
              Tech Stack
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {STACK.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-zinc-200 px-3 py-1 text-xs font-medium text-zinc-700 dark:border-white/10 dark:text-zinc-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>

          <section className="border-b border-zinc-200 py-6 dark:border-white/10">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
              Selected Projects
            </h2>
            <ul className="mt-4 flex flex-col gap-4">
              {FEATURED_PROJECTS.map((project) => (
                <li key={project.name}>
                  <h3 className="text-sm font-semibold">{project.name}</h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {project.description}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section className="py-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
              Experience &amp; Education
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
              Upload a PDF resume to <code className="rounded bg-zinc-100 px-1.5 py-0.5 dark:bg-white/10">public/resume.pdf</code> or share your experience &amp; education details to populate this section.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
