"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { REI_URL, getReiUrl, isExternalReiUrl, openRei } from "@/lib/rei";

const ASCII_ART = [
  "██╗  ██╗██╗  ██╗ █████╗ ██╗  ██╗ █████╗ ",
  "██║  ██║██║ ██╔╝██╔══██╗██║  ██║██╔══██╗",
  "███████║█████╔╝ ╚█████╔╝███████║███████║",
  "██╔══██║██╔═██╗ ██╔══██╗╚════██║██╔══██║",
  "██║  ██║██║  ██╗╚█████╔╝     ██║██║  ██║",
  "╚═╝  ╚═╝╚═╝  ╚═╝ ╚════╝      ╚═╝╚═╝  ╚═╝",
].join("\n");

const FASTFETCH_ROWS = [
  { key: "Name", value: "Harsh Kumar Chaurasia" },
  { key: "Role", value: "Backend & Agentic AI Engineer" },
  { key: "Core", value: "Python, FastAPI, Go" },
  { key: "AI / ML", value: "LangGraph, LangChain, RAG" },
  { key: "Data", value: "PostgreSQL, FAISS, ChromaDB" },
  { key: "Infra", value: "Docker, AWS, GitHub Actions" },
  { key: "Status", value: "Open to collaboration", highlight: true },
] as const;

const SWATCH_COLORS = [
  "bg-[#2649c4]",
  "bg-[#df6649]",
  "bg-[#ebbf47]",
  "bg-[#47ab83]",
  "bg-[#5f52b8]",
  "bg-[#b33d65]",
] as const;

const FOCUS_TAGS = [
  { label: "Multi-Agent LLMs", dot: "#6d8df5" },
  { label: "Distributed Backends", dot: "#df6649" },
  { label: "Offline-First Systems", dot: "#ebbf47" },
  { label: "Vector Search & Eval", dot: "#47ab83" },
] as const;

export function HeroScrollDemo() {
  return (
    <section
      id="preview"
      className="relative flex flex-col overflow-hidden bg-[var(--background)] pb-16 pt-10"
    >
      <div className="relative z-10">
        <ContainerScroll
          titleComponent={
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-2.5"
            >
              <h2 className="max-w-4xl text-balance text-4xl font-bold leading-[1.04] tracking-[-0.04em] text-[var(--foreground)] sm:text-6xl md:text-[4.5rem]">
                About me
              </h2>
              <p className="text-sm text-[var(--muted)]">
                System profile &amp; background
              </p>
            </motion.div>
          }
        >
          {/* Flat Terminal Window */}
          <div className="flex h-full w-full flex-col bg-[#14151a] font-mono text-[#e4e5ec]">
            {/* Title Bar */}
            <div className="flex shrink-0 items-center justify-between border-b border-[#313542] bg-[#1c1e25] px-4 py-3">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#df6649]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#ebbf47]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#47ab83]" />
              </div>
              <span translate="no" className="text-[11px] tracking-wide text-[#a3a7b4]">
                hk84a portfolio: ~
              </span>
              <span className="w-12" aria-hidden="true" />
            </div>

            {/* Scrollable Terminal Output */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-5 sm:px-7 sm:py-6 md:px-8">
              {/* Command 1: fastfetch */}
              <div className="mb-5 flex items-center gap-2 text-xs sm:text-sm">
                <span className="text-[#47ab83]">❯</span>
                <span className="text-[#f3f2ed]">fastfetch</span>
              </div>

              {/* Fastfetch Grid: ASCII Art + System Info */}
              <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[auto_minmax(0,1fr)] md:gap-10">
                <pre
                  translate="no"
                  aria-label="ASCII logo"
                  className="select-none overflow-x-auto text-[clamp(6.5px,2.1vw,12px)] leading-[1.06] tracking-normal text-[#6ed0a8] md:text-[11.5px] lg:text-[13px]"
                >
                  {ASCII_ART}
                </pre>

                <div className="min-w-0 text-xs leading-relaxed sm:text-[13px]">
                  <p className="font-semibold tracking-tight text-[#f3f2ed]">
                    <span className="text-[#f0cf6b]">hk84a</span>{" "}
                    <span className="text-[#a3a7b4]">portfolio</span>
                  </p>
                  <p className="mb-3 text-[#363b4b]" aria-hidden="true">
                    ──────────────────────
                  </p>

                  <dl className="grid grid-cols-1 gap-y-1.5">
                    {FASTFETCH_ROWS.map((row) => (
                      <div key={row.key} className="flex items-baseline gap-2.5">
                        <dt className="w-[74px] shrink-0 font-medium text-[#7c9af7]">
                          {row.key}
                        </dt>
                        <dd className="min-w-0 truncate text-[#e4e5ec]">
                          {"highlight" in row && row.highlight ? (
                            <span className="inline-flex items-center gap-1.5 text-[#6ed0a8]">
                              <span
                                className="h-1.5 w-1.5 rounded-full bg-[#47ab83]"
                                aria-hidden="true"
                              />
                              {row.value}
                            </span>
                          ) : (
                            row.value
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {/* Terminal Playful Solid Swatches */}
                  <div className="mt-4 flex items-center gap-1.5" aria-hidden="true">
                    {SWATCH_COLORS.map((color) => (
                      <span
                        key={color}
                        className={`h-3 w-6 rounded-[3px] ${color}`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="my-6 border-t border-dashed border-[#313542]" aria-hidden="true" />

              {/* Command 2: About Me */}
              <div className="mb-3 flex items-center gap-2 text-xs sm:text-sm">
                <span className="text-[#47ab83]">❯</span>
                <span className="text-[#f3f2ed]">cat about.md</span>
              </div>

              <div className="rounded-xl border border-[#313542] bg-[#1c1e25] p-4 sm:p-5">
                <p className="text-xs font-medium text-[#f0cf6b]">
                  # About
                </p>
                <p className="mt-2.5 max-w-[66ch] font-sans text-sm leading-relaxed text-[#d9dce5]">
                  Backend and Agentic AI Engineer specializing in Python, FastAPI, Go,
                  and multi-agent LLM systems. Experienced in architecting low-latency
                  distributed backends, offline-first civic intelligence platforms, and
                  reliable AI agent harnesses with vector search and automated evaluation
                  loops.
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {FOCUS_TAGS.map((tag) => (
                    <span
                      key={tag.label}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#313542] bg-[#14151a] px-2.5 py-1 text-[11px] font-medium text-[#e4e5ec]"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: tag.dot }}
                      />
                      {tag.label}
                    </span>
                  ))}
                </div>

                {/* Quick Terminal Actions */}
                <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-[#313542] pt-3.5 text-xs">
                  <a
                    href={getReiUrl()}
                    target={isExternalReiUrl() ? "_blank" : undefined}
                    rel={isExternalReiUrl() ? "noopener noreferrer" : undefined}
                    onClick={(e) => {
                      if (!REI_URL) {
                        e.preventDefault();
                        openRei();
                      }
                    }}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#2649c4] px-3 py-1.5 font-semibold text-white transition-colors hover:bg-[#365ad6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ebbf47]"
                  >
                    <span translate="no">./ask-rei</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                  <Link
                    href="/resume"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#3a3f4f] bg-[#262933] px-3 py-1.5 font-medium text-[#f3f2ed] transition-colors hover:border-[#6d8df5] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6d8df5]"
                  >
                    <span translate="no">./resume</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                  <a
                    href="#work"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#3a3f4f] bg-[#262933] px-3 py-1.5 font-medium text-[#f3f2ed] transition-colors hover:border-[#6ed0a8] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6d8df5]"
                  >
                    <span translate="no">cd projects</span>
                    <span aria-hidden="true">↓</span>
                  </a>
                </div>
              </div>

              {/* Calm Idle Prompt */}
              <div className="mt-5 flex items-center gap-2 text-xs sm:text-sm">
                <span className="text-[#47ab83]">❯</span>
                <span
                  aria-hidden="true"
                  className="cursor-blink inline-block h-4 w-2 bg-[#47ab83]"
                />
              </div>
            </div>
          </div>
        </ContainerScroll>
      </div>
    </section>
  );
}
