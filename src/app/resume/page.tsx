"use client";

import Link from "next/link";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { SearchTrigger } from "@/components/command-palette";

const SKILL_GROUPS = [
  {
    category: "Languages",
    items: ["Python", "Go", "Dart", "JavaScript", "SQL", "HTML/CSS"],
  },
  {
    category: "Agentic AI",
    items: ["LangGraph", "LangChain", "Pydantic", "RAG", "LangSmith"],
  },
  {
    category: "LLMs & ML",
    items: ["Google Gemini API", "OpenAI API", "Groq", "Random Forest", "OCR"],
  },
  {
    category: "Backend & APIs",
    items: [
      "FastAPI",
      "Node.js",
      "Uvicorn",
      "REST APIs",
      "WebSockets",
      "Firebase Cloud Messaging (FCM)",
      "Asyncio",
    ],
  },
  {
    category: "Databases & Vectors",
    items: [
      "PostgreSQL (Supabase)",
      "SQLAlchemy",
      "SQLite",
      "Firestore",
      "FAISS",
      "ChromaDB",
    ],
  },
  {
    category: "Cloud & Systems",
    items: [
      "Docker",
      "GitHub Actions (CI/CD)",
      "AWS (EC2, ECR)",
      "Git",
      "System Design",
      "Caching",
      "Queues",
    ],
  },
];

const PROJECTS = [
  {
    name: "KaSunwai",
    subtitle: "AI-Powered Civic Issue Reporting System",
    bullets: [
      "Architected a dual-service backend splitting high-concurrency API routing into Go while isolating Python/FastAPI strictly for ML severity estimation and Gemini AI inference to prevent latency spikes.",
      "Built a full-stack Flutter mobile application (iOS/Android) with multilingual support, offline disaster-mode resilience, and on-device OCR plus geo-tagging for automated issue validation.",
      "Integrated Google Gemini AI for issue analysis and predictive agency routing, paired with Supabase WebSockets and Firebase Cloud Messaging for real-time status notifications.",
    ],
  },
  {
    name: "CivicResolve",
    subtitle: "Civic Intelligence & Disaster Response",
    bullets: [
      "Built an offline-first citizen and field-worker platform featuring automatic offline-to-SMS fallback and geo-based disaster mode for critical alerts and safe routing in low-connectivity regions.",
      "Designed a lightweight Random Forest severity classifier using image and text inputs instead of heavy vision LLMs, ensuring fast and predictable automated triaging during disaster traffic surges.",
    ],
  },
  {
    name: "AgentREI",
    subtitle: "Autonomous Multi-Agent Assistant",
    bullets: [
      "Engineered a stateful multi-agent assistant using LangGraph StateGraphs with persistent memory checkpointers backed by PostgreSQL and SQLAlchemy.",
      "Implemented structured tool-calling with Pydantic validation, human-in-the-loop (HITL) approval checkpoints, and full execution tracing via LangSmith.",
      "Containerized the FastAPI service with Docker and automated testing and deployment pipelines using GitHub Actions.",
    ],
  },
  {
    name: "Kondo",
    subtitle: "Agentic Evaluation & Reliability Harness",
    bullets: [
      "Developed a production agent harness implementing self-correcting Writer, Reviewer, and Reviser loops to enforce output quality and reduce hallucinations.",
      "Built deterministic versus LLM-based routing layers with automated guardrails and regression evaluation suites to benchmark agent reliability.",
    ],
  },
  {
    name: "REkall",
    subtitle: "Local Semantic Document Finder & Organizer",
    bullets: [
      "Created a privacy-first local desktop/web utility that indexes local documents and retrieves files using semantic similarity search rather than exact keyword matching.",
      "Implemented automated document chunking, vector embedding generation, and local metadata storage in SQLite for fast, offline-capable file organization.",
    ],
  },
];

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] print:bg-white print:text-black">
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[var(--line)] bg-[var(--background)] px-4 py-3.5 print:hidden sm:px-6">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--surface-muted)]"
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
            className="cursor-pointer rounded-full bg-[#2649c4] px-3.5 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2649c4] dark:bg-[#6d8df5] dark:text-[#14151a]"
          >
            Print / PDF
          </button>
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl px-6 py-12 print:max-w-none print:px-0 print:py-0 sm:py-16">
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-8 print:border-0 print:bg-white print:p-0 sm:p-12">
          {/* Header */}
          <div className="border-b border-[var(--line)] pb-6 print:border-zinc-200">
            <h1 className="text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
              Harsh Kumar Chaurasia
            </h1>
            <p className="mt-1.5 text-sm font-medium text-[var(--accent)]">
              Backend &amp; Agentic AI Engineer
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[var(--muted)] print:text-zinc-600 sm:text-[13px]">
              Backend and Agentic AI Engineer specializing in Python, FastAPI, Go,
              and multi-agent LLM systems. Experienced in architecting low-latency
              distributed backends, offline-first civic intelligence platforms, and
              reliable AI agent harnesses with vector search and automated evaluation
              loops.
            </p>
          </div>

          {/* Technical Skills */}
          <section className="border-b border-[var(--line)] py-6 print:border-zinc-200">
            <h2 className="text-xs font-semibold tracking-tight text-[var(--accent)]">
              Technical skills
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {SKILL_GROUPS.map((group) => (
                <div key={group.category}>
                  <h3 className="text-xs font-semibold text-[var(--foreground)] print:text-zinc-900">
                    {group.category}
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-1.5 print:hidden">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-[var(--line)] bg-[var(--background)] px-2 py-0.5 text-[11px] font-medium text-[var(--muted)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <p className="mt-1 hidden text-xs leading-relaxed text-zinc-600 print:block">
                    {group.items.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="border-b border-[var(--line)] py-6 print:border-zinc-200">
            <h2 className="text-xs font-semibold tracking-tight text-[var(--accent)]">
              Projects
            </h2>
            <div className="mt-4 flex flex-col gap-6">
              {PROJECTS.map((project) => (
                <article key={project.name}>
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <h3 className="text-sm font-semibold text-[var(--foreground)] print:text-zinc-950">
                      {project.name}
                    </h3>
                    <span className="text-xs text-[var(--muted)] print:text-zinc-500">
                      {project.subtitle}
                    </span>
                  </div>
                  <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[var(--muted)] print:text-zinc-600">
                    {project.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          {/* Experience & Education Placeholder */}
          <section className="py-6 print:hidden">
            <h2 className="text-xs font-semibold tracking-tight text-[var(--accent)]">
              Experience &amp; education
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-[var(--muted)]">
              Add your experience, education, email, location, and GitHub / LinkedIn links in{" "}
              <code className="rounded bg-[var(--surface-muted)] px-1.5 py-0.5 font-mono text-[11px]">
                src/app/resume/page.tsx
              </code>{" "}
              (or upload a PDF to{" "}
              <code className="rounded bg-[var(--surface-muted)] px-1.5 py-0.5 font-mono text-[11px]">
                public/resume.pdf
              </code>
              ).
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
