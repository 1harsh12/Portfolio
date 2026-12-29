"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import ParallaxStripSlider, {
  type StripSlide,
} from "@/components/ui/parallax-strip-slider";
import { showStatusToast } from "@/components/ui/status-toast";

interface ProjectEntry {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  /** Optional local or remote full-bleed cover image. */
  image?: string;
  alt?: string;
  demoUrl?: string;
  githubUrl?: string;
  surface: string;
  accent: string;
  ink: string;
  lightInk: boolean;
  motif: "nodes" | "orbits" | "waves" | "blocks" | "layers";
}

// Replace image, demoUrl, and githubUrl with your real assets and links when ready.
const PROJECTS: ProjectEntry[] = [
  {
    id: "kasunwai",
    title: "KaSunwai",
    category: "Civic AI & Distributed Backend",
    description:
      "Dual-service Go and Python/FastAPI backend isolating ML severity estimation and Gemini AI inference from high-concurrency routing, paired with a multilingual offline-capable Flutter app, on-device OCR, geo-tagging, Supabase WebSockets, and FCM alerts.",
    tags: ["Go", "FastAPI", "Gemini AI", "Flutter", "Supabase"],
    demoUrl: "#",
    githubUrl: "#",
    surface: "#2649c4",
    accent: "#ebbf47",
    ink: "#f6f5f0",
    lightInk: true,
    motif: "nodes",
  },
  {
    id: "civicresolve",
    title: "CivicResolve",
    category: "Offline-First Disaster Response",
    description:
      "Offline-first citizen and field-worker platform with automatic offline-to-SMS fallback, geo-based disaster mode, and a lightweight Random Forest severity classifier on image and text inputs for fast, predictable triaging during surge traffic.",
    tags: ["Random Forest", "Offline-to-SMS", "Geo-Alerts", "Python"],
    demoUrl: "#",
    githubUrl: "#",
    surface: "#df6649",
    accent: "#ebbf47",
    ink: "#17181c",
    lightInk: false,
    motif: "orbits",
  },
  {
    id: "agentrei",
    title: "AgentREI",
    category: "Multi-Agent LangGraph Assistant",
    description:
      "Stateful multi-agent assistant built on LangGraph StateGraphs with PostgreSQL/SQLAlchemy memory checkpointers, Pydantic-validated tool calling, human-in-the-loop checkpoints, LangSmith tracing, Dockerized FastAPI, and GitHub Actions CI/CD.",
    tags: ["LangGraph", "PostgreSQL", "Pydantic", "LangSmith", "Docker"],
    demoUrl: "#",
    githubUrl: "#",
    surface: "#ebbf47",
    accent: "#2649c4",
    ink: "#17181c",
    lightInk: false,
    motif: "waves",
  },
  {
    id: "kondo",
    title: "Kondo",
    category: "Agent Reliability & Evaluation",
    description:
      "Production agent reliability harness implementing self-correcting Writer, Reviewer, and Reviser loops, deterministic versus LLM-based routing layers, automated guardrails, and regression evaluation suites to reduce hallucinations.",
    tags: ["Agent Harness", "Guardrails", "Eval Suites", "Routing"],
    demoUrl: "#",
    githubUrl: "#",
    surface: "#47ab83",
    accent: "#17181c",
    ink: "#17181c",
    lightInk: false,
    motif: "blocks",
  },
  {
    id: "rekall",
    title: "REkall",
    category: "Local RAG & Semantic Search",
    description:
      "Privacy-first local desktop/web utility indexing documents via semantic similarity search instead of exact keywords, featuring automated chunking, vector embeddings, and local SQLite metadata storage for fast offline organization.",
    tags: ["Vector Search", "Embeddings", "SQLite", "Offline-First"],
    demoUrl: "#",
    githubUrl: "#",
    surface: "#5f52b8",
    accent: "#ebbf47",
    ink: "#f6f5f0",
    lightInk: true,
    motif: "layers",
  },
];

function ArrowUpRight() {
  return (
    <svg
      className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

function ProjectBackdrop({ project }: { project: ProjectEntry }) {
  if (project.image) {
    return (
      <div className="relative h-full w-full">
        <Image
          src={project.image}
          alt={project.alt ?? project.title}
          fill
          sizes="100vw"
          className="object-cover"
          draggable={false}
        />
      </div>
    );
  }

  const lineInk = project.lightInk ? "#f6f5f0" : "#17181c";

  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{ backgroundColor: project.surface }}
    >
      {/* Bold flat geometric poster artwork positioned clear of bottom copy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-start justify-end pr-[4%] pt-[14vh] opacity-35 sm:opacity-65 md:items-center md:pr-[7%] md:pt-0 lg:opacity-95"
      >
        {project.motif === "orbits" && (
          <svg viewBox="0 0 420 420" className="h-[46vh] max-h-[480px] w-auto md:h-[64vh]" fill="none">
            <circle cx="210" cy="210" r="168" fill="#17181c" fillOpacity="0.08" />
            <circle cx="210" cy="210" r="120" stroke={lineInk} strokeWidth="2.5" />
            <circle cx="210" cy="210" r="70" fill="#ebbf47" />
            <circle cx="330" cy="210" r="20" fill="#f6f5f0" />
            <circle cx="116" cy="116" r="14" fill="#17181c" />
          </svg>
        )}
        {project.motif === "nodes" && (
          <svg viewBox="0 0 420 420" className="h-[46vh] max-h-[480px] w-auto md:h-[64vh]" fill="none">
            <path d="M90 140 L210 85 L335 165 L270 310 L128 282 Z" stroke="#f6f5f0" strokeWidth="2.5" strokeOpacity="0.68" />
            <path d="M210 85 L270 310 M90 140 L335 165" stroke="#ebbf47" strokeWidth="3" />
            {[
              { cx: 90, cy: 140, r: 22, fill: "#df6649" },
              { cx: 210, cy: 85, r: 28, fill: "#ebbf47" },
              { cx: 335, cy: 165, r: 20, fill: "#f6f5f0" },
              { cx: 270, cy: 310, r: 26, fill: "#47ab83" },
              { cx: 128, cy: 282, r: 18, fill: "#f6f5f0" },
            ].map((node) => (
              <circle
                key={`${node.cx}-${node.cy}`}
                cx={node.cx}
                cy={node.cy}
                r={node.r}
                fill={node.fill}
              />
            ))}
          </svg>
        )}
        {project.motif === "waves" && (
          <svg viewBox="0 0 480 340" className="h-[40vh] max-h-[420px] w-auto md:h-[58vh]" fill="none">
            {Array.from({ length: 6 }, (_, idx) => {
              const y = 60 + idx * 42;
              return (
                <path
                  key={idx}
                  d={`M20 ${y} C 130 ${y - 62}, 220 ${y + 62}, 340 ${y - 24} S 430 ${y + 34}, 460 ${y}`}
                  stroke={idx === 2 ? "#2649c4" : idx === 4 ? "#f6f5f0" : "#17181c"}
                  strokeWidth={idx === 2 || idx === 4 ? 10 : 4}
                  strokeLinecap="round"
                />
              );
            })}
          </svg>
        )}
        {project.motif === "blocks" && (
          <svg viewBox="0 0 420 420" className="h-[44vh] max-h-[460px] w-auto md:h-[62vh]" fill="none">
            <rect x="64" y="64" width="136" height="136" rx="22" fill="#17181c" />
            <rect x="220" y="64" width="136" height="136" rx="22" fill="#f6f5f0" />
            <rect x="64" y="220" width="136" height="136" rx="22" fill="#ebbf47" />
            <rect x="220" y="220" width="136" height="136" rx="22" fill="#17181c" fillOpacity="0.14" stroke="#17181c" strokeWidth="3" />
          </svg>
        )}
        {project.motif === "layers" && (
          <svg viewBox="0 0 420 420" className="h-[44vh] max-h-[460px] w-auto md:h-[62vh]" fill="none">
            <polygon points="210,210 356,286 210,362 64,286" fill="#17181c" fillOpacity="0.22" />
            <polygon points="210,140 356,216 210,292 64,216" fill="#47ab83" />
            <polygon points="210,70 356,146 210,222 64,146" fill="#ebbf47" />
          </svg>
        )}
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const trackRef = useRef<HTMLElement>(null);
  const lockedRef = useRef(false);
  const lockTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = useMemo<StripSlide[]>(
    () =>
      PROJECTS.map((project) => ({
        id: project.id,
        title: project.title,
        chapter: project.category,
        description: project.description,
        tags: project.tags,
        accent: project.accent,
        surface: project.surface,
        ink: project.ink,
        lightInk: project.lightInk,
        media: <ProjectBackdrop project={project} />,
        actions: (
          <>
            <a
              href={project.demoUrl ?? "#"}
              onClick={(e) => {
                if (!project.demoUrl || project.demoUrl === "#") {
                  e.preventDefault();
                  showStatusToast(`${project.title} live demo link coming soon.`);
                }
              }}
              className="group/btn inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold transition-[opacity,transform] hover:opacity-88 active:scale-[0.98]"
              style={{
                backgroundColor: project.lightInk ? "#f6f5f0" : "#17181c",
                color: project.lightInk ? "#17181c" : "#f6f5f0",
              }}
            >
              Demo
              <ArrowUpRight />
            </a>
            <a
              href={project.githubUrl ?? "#"}
              onClick={(e) => {
                if (!project.githubUrl || project.githubUrl === "#") {
                  e.preventDefault();
                  showStatusToast(`${project.title} repository link coming soon.`);
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] px-5 py-2.5 text-xs font-semibold transition-[opacity,transform] hover:opacity-80 active:scale-[0.98]"
              style={{
                borderColor: project.lightInk ? "rgba(246,245,240,0.6)" : "rgba(23,24,28,0.42)",
                color: project.ink,
              }}
            >
              Show code
            </a>
          </>
        ),
      })),
    []
  );

  useEffect(() => {
    const updateFromScroll = () => {
      if (lockedRef.current) return;
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const scrollable = track.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      const next = Math.min(
        PROJECTS.length - 1,
        Math.floor(progress * PROJECTS.length)
      );
      setActiveIndex(next);
    };

    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("resize", updateFromScroll, { passive: true });
    return () => {
      clearTimeout(lockTimerRef.current);
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("resize", updateFromScroll);
    };
  }, []);

  const stepTo = (index: number) => {
    setActiveIndex(index);

    const track = trackRef.current;
    if (!track) return;
    const scrollable = track.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;

    lockedRef.current = true;
    clearTimeout(lockTimerRef.current);
    lockTimerRef.current = setTimeout(() => {
      lockedRef.current = false;
    }, 750);

    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const targetProgress = (index + 0.5) / PROJECTS.length;
    window.scrollTo({
      top: trackTop + targetProgress * scrollable,
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={trackRef}
      id="work"
      className="relative h-[460vh] w-full border-t border-[var(--line)]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <ParallaxStripSlider
          slides={slides}
          activeIndex={activeIndex}
          onStep={stepTo}
          eyebrow="Selected work"
        />
      </div>
    </section>
  );
}
