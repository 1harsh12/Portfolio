"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import Lanyard from "@/components/ui/Lanyard";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";

const QUESTION_ROW_ONE = [
  "What projects are featured here?",
  "What is the tech stack?",
  "Where can I see the resume?",
  "Who is REI?",
];

const QUESTION_ROW_TWO = [
  "Tell me about Kinetix UI",
  "How does Fieldnotes work?",
  "What does Sonora do?",
  "How can I get in touch?",
];

function QuestionMarqueeRow({
  questions,
  direction,
}: {
  questions: string[];
  direction: "left" | "right";
}) {
  const half = [...questions, ...questions];
  const track = [...half, ...half];

  return (
    <div className="group flex overflow-hidden">
      <div
        className={`flex w-max shrink-0 will-change-transform group-hover:[animation-play-state:paused] ${
          direction === "right" ? "tech-marquee-right" : "tech-marquee-left"
        }`}
      >
        {track.map((question, index) => (
          <Link
            key={`${question}-${index}`}
            href={`/rei?q=${encodeURIComponent(question)}`}
            aria-hidden={index >= half.length}
            tabIndex={index >= half.length ? -1 : undefined}
            className="group/item flex h-14 shrink-0 items-center gap-2.5 border-r border-zinc-200 px-6 text-sm font-medium text-zinc-700 transition-colors duration-200 hover:bg-zinc-900/[0.04] hover:text-zinc-950 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/[0.05] dark:hover:text-white"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#3d8bff]/70 transition-transform duration-200 group-hover/item:scale-125 group-hover/item:bg-[#3d8bff]" />
            <span className="whitespace-nowrap">{question}</span>
            <svg
              className="h-3.5 w-3.5 shrink-0 text-zinc-400 transition-transform duration-200 group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5 group-hover/item:text-zinc-950 dark:text-zinc-500 dark:group-hover/item:text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 17 17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function AboutIdSection() {
  const router = useRouter();

  return (
    <section
      id="about"
      className="relative flex w-full flex-col items-center overflow-x-clip border-t border-zinc-200 bg-[radial-gradient(circle_at_50%_38%,rgba(61,139,255,0.06),transparent_55%)] pb-24 dark:border-white/10 dark:bg-[radial-gradient(circle_at_50%_38%,rgba(61,139,255,0.1),transparent_55%)]"
    >
      <div className="pointer-events-none absolute top-8 inset-x-0 flex justify-center">
        <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-500">
          01 · About
        </span>
      </div>

      <div className="relative h-[540px] w-full sm:h-[600px]">
        <Lanyard
          frontImage="/card-front.png"
          backImage="/card-back.png"
          strapImage="/band.png"
          finish="matte"
          size={0.5}
          anchor="center"
          strapLength={0.2}
          strapWidth={0.8}
          gravity={1.45}
          damping={0.8}
          elasticity={0.35}
          breeze={0.3}
        />
      </div>

      <p className="mb-8 text-xs text-zinc-500">
        Drag to swing · Click to flip
      </p>

      {/* Full-width opposing marquee of clickable prompts wired directly to /rei */}
      <div className="relative mb-10 w-full overflow-hidden border-y border-zinc-200 bg-white/70 transition-colors duration-300 dark:border-white/10 dark:bg-zinc-950/60">
        <div className="border-b border-zinc-200 dark:border-white/10">
          <QuestionMarqueeRow questions={QUESTION_ROW_ONE} direction="right" />
        </div>
        <QuestionMarqueeRow questions={QUESTION_ROW_TWO} direction="left" />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#fafafa] to-transparent dark:from-[#09090b] sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#fafafa] to-transparent dark:from-[#09090b] sm:w-28"
        />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 px-6">
        <InteractiveHoverButton onClick={() => router.push("/rei")}>
          Ask REI
        </InteractiveHoverButton>
        <Link
          href="/resume"
          className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-white/80 px-5 py-2.5 text-sm font-medium text-zinc-800 backdrop-blur-sm transition-[background-color,border-color,transform] hover:bg-zinc-100 active:scale-[0.97] dark:border-white/15 dark:bg-zinc-950/70 dark:text-zinc-200 dark:hover:bg-white/10"
        >
          Resume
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
            <path d="M7 17 17 7" />
            <path d="M7 7h10v10" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
