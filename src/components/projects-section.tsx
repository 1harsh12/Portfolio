"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import ParallaxStripSlider, {
  type StripSlide,
} from "@/components/ui/parallax-strip-slider";

interface ProjectEntry {
  id: string;
  title: string;
  category: string;
  year?: string;
  description: string;
  /** Optional local or remote full-bleed cover image. */
  image?: string;
  alt?: string;
  demoUrl?: string;
  githubUrl?: string;
  accent: string;
  motif: "orbits" | "nodes" | "waves" | "blocks" | "archive";
  isShowAll?: boolean;
}

// Replace image, demoUrl, and githubUrl with your real assets and links when ready.
const PROJECTS: ProjectEntry[] = [
  {
    id: "kinetix-ui",
    title: "Kinetix UI",
    category: "UI Kit",
    year: "2026",
    description:
      "Spring-driven React primitives built for smooth, tactile web interfaces with zero layout jitter.",
    demoUrl: "#",
    githubUrl: "#",
    accent: "#3d8bff",
    motif: "orbits",
  },
  {
    id: "fieldnotes",
    title: "Fieldnotes",
    category: "Canvas",
    year: "2025",
    description:
      "Spatial research and connected graph app for organizing ideas, notes, and references visually.",
    demoUrl: "#",
    githubUrl: "#",
    accent: "#46bfa6",
    motif: "nodes",
  },
  {
    id: "sonora",
    title: "Sonora",
    category: "Audio",
    year: "2025",
    description:
      "Browser-native modular synth powered by Web Audio API and crisp, responsive hardware-style controls.",
    demoUrl: "#",
    githubUrl: "#",
    accent: "#a689ff",
    motif: "waves",
  },
  {
    id: "monolith",
    title: "Monolith",
    category: "Tooling",
    year: "2024",
    description:
      "Design token compiler and CLI for keeping colors, spacing, and themes consistent across apps.",
    demoUrl: "#",
    githubUrl: "#",
    accent: "#fc995c",
    motif: "blocks",
  },
  {
    id: "show-all",
    title: "Show all",
    category: "Archive",
    description:
      "Explore the complete collection of shipped web apps, UI kits, and interactive experiments.",
    githubUrl: "#",
    accent: "#60a5fa",
    motif: "archive",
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

  return (
    <div
      className="relative h-full w-full overflow-hidden bg-[#0a0a0e]"
      style={{
        backgroundImage: `radial-gradient(circle at 72% 32%, ${project.accent}52 0%, transparent 52%), radial-gradient(circle at 22% 76%, ${project.accent}24 0%, transparent 48%), linear-gradient(135deg, #09090d 0%, #12121a 55%, #09090c 100%)`,
      }}
    >
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_70%_70%_at_65%_40%,#000_20%,transparent_100%)]"
      />

      {/* Editorial geometric artwork per project */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-end pr-[8%] opacity-75"
      >
        {project.motif === "orbits" && (
          <svg viewBox="0 0 420 420" className="h-[72vh] max-h-[540px] w-auto" fill="none">
            <circle cx="210" cy="210" r="78" stroke={project.accent} strokeWidth="1.6" />
            <circle cx="210" cy="210" r="132" stroke="white" strokeOpacity="0.22" strokeWidth="1" />
            <circle cx="210" cy="210" r="186" stroke="white" strokeOpacity="0.12" strokeWidth="1" />
            <circle cx="288" cy="210" r="10" fill={project.accent} />
            <circle cx="118" cy="116" r="6" fill="white" fillOpacity="0.7" />
          </svg>
        )}
        {project.motif === "nodes" && (
          <svg viewBox="0 0 420 420" className="h-[70vh] max-h-[520px] w-auto" fill="none">
            <path d="M90 140 L210 90 L330 165 L265 305 L130 285 Z" stroke="white" strokeOpacity="0.2" strokeWidth="1.2" />
            <path d="M210 90 L265 305 M90 140 L330 165" stroke={project.accent} strokeOpacity="0.75" strokeWidth="1.4" />
            {[
              [90, 140],
              [210, 90],
              [330, 165],
              [265, 305],
              [130, 285],
            ].map(([cx, cy], idx) => (
              <circle
                key={`${cx}-${cy}`}
                cx={cx}
                cy={cy}
                r={idx === 1 ? 12 : 8}
                fill={idx === 1 || idx === 3 ? project.accent : "#0d0d12"}
                stroke="white"
                strokeOpacity="0.55"
                strokeWidth="1.4"
              />
            ))}
          </svg>
        )}
        {project.motif === "waves" && (
          <svg viewBox="0 0 480 340" className="h-[62vh] max-h-[460px] w-auto" fill="none">
            {Array.from({ length: 8 }, (_, idx) => {
              const y = 60 + idx * 30;
              return (
                <path
                  key={idx}
                  d={`M20 ${y} C 130 ${y - 68}, 220 ${y + 68}, 340 ${y - 24} S 430 ${y + 38}, 460 ${y}`}
                  stroke={idx === 3 || idx === 4 ? project.accent : "white"}
                  strokeOpacity={idx === 3 || idx === 4 ? 0.9 : 0.18}
                  strokeWidth={idx === 3 || idx === 4 ? 2 : 1.1}
                />
              );
            })}
          </svg>
        )}
        {project.motif === "blocks" && (
          <svg viewBox="0 0 420 420" className="h-[68vh] max-h-[500px] w-auto" fill="none">
            <rect x="70" y="70" width="128" height="128" rx="18" stroke="white" strokeOpacity="0.22" strokeWidth="1.2" />
            <rect x="220" y="70" width="128" height="128" rx="18" fill={project.accent} fillOpacity="0.2" stroke={project.accent} strokeWidth="1.6" />
            <rect x="70" y="220" width="128" height="128" rx="18" fill="white" fillOpacity="0.06" stroke="white" strokeOpacity="0.16" strokeWidth="1.2" />
            <rect x="220" y="220" width="128" height="128" rx="18" stroke="white" strokeOpacity="0.3" strokeWidth="1.2" />
          </svg>
        )}
        {project.motif === "archive" && (
          <svg viewBox="0 0 420 420" className="h-[64vh] max-h-[480px] w-auto" fill="none">
            <circle cx="210" cy="210" r="140" stroke="white" strokeOpacity="0.18" strokeWidth="1.2" strokeDasharray="8 10" />
            <path d="M210 140 V280 M140 210 H280" stroke={project.accent} strokeWidth="2.4" strokeLinecap="round" />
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
        chapter: project.year
          ? `${project.category} · ${project.year}`
          : project.category,
        description: project.description,
        accent: project.accent,
        media: <ProjectBackdrop project={project} />,
        actions: project.isShowAll ? (
          <a
            href={project.githubUrl ?? "#"}
            onClick={(e) => {
              if (!project.githubUrl || project.githubUrl === "#") e.preventDefault();
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-zinc-950 transition-[opacity,transform] hover:scale-[1.03] hover:opacity-90 active:scale-[0.98]"
          >
            View all projects
            <ArrowUpRight />
          </a>
        ) : (
          <>
            <a
              href={project.demoUrl ?? "#"}
              onClick={(e) => {
                if (!project.demoUrl || project.demoUrl === "#") e.preventDefault();
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-zinc-950 transition-[opacity,transform] hover:scale-[1.03] hover:opacity-90 active:scale-[0.98]"
            >
              Demo
              <ArrowUpRight />
            </a>
            <a
              href={project.githubUrl ?? "#"}
              onClick={(e) => {
                if (!project.githubUrl || project.githubUrl === "#") e.preventDefault();
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-black/35 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur-md transition-[background-color,border-color,transform] hover:scale-[1.03] hover:border-white/55 hover:bg-white/15 active:scale-[0.98]"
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
      className="relative h-[420vh] w-full border-t border-zinc-200 dark:border-white/10"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <ParallaxStripSlider
          slides={slides}
          activeIndex={activeIndex}
          onStep={stepTo}
          eyebrow="02 · Projects"
        />
      </div>
    </section>
  );
}
