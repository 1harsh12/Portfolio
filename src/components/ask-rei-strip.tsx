"use client";

import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { REI_URL, getReiUrl, isExternalReiUrl, openRei } from "@/lib/rei";

const QUESTION_ROW_ONE = [
  "What projects has Harsh built?",
  "What is his tech stack?",
  "How does KaSunwai work?",
  "Where can I see his resume?",
];

const QUESTION_ROW_TWO = [
  "Tell me about CivicResolve",
  "Tell me about AgentREI",
  "What is Kondo?",
  "Tell me about REkall",
];

const DOT_COLORS = [
  "#2649c4",
  "#df6649",
  "#ebbf47",
  "#47ab83",
  "#5f52b8",
  "#b33d65",
];

function QuestionMarqueeRow({
  questions,
  direction,
  offset = 0,
}: {
  questions: string[];
  direction: "left" | "right";
  offset?: number;
}) {
  const half = [...questions, ...questions];
  const track = [...half, ...half];
  const external = isExternalReiUrl();

  return (
    <div className="group flex overflow-hidden">
      <div
        className={`flex w-max shrink-0 will-change-transform group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] ${direction === "right" ? "tech-marquee-right" : "tech-marquee-left"
          }`}
      >
        {track.map((question, index) => {
          const dotColor = DOT_COLORS[(index + offset) % DOT_COLORS.length];
          return (
            <a
              key={`${question}-${index}`}
              href={getReiUrl(question)}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              onClick={(e) => {
                if (!REI_URL) {
                  e.preventDefault();
                  openRei(question);
                }
              }}
              aria-hidden={index >= half.length}
              tabIndex={index >= half.length ? -1 : undefined}
              className="group/item flex h-[60px] shrink-0 items-center gap-3 border-r border-[var(--line)] bg-[var(--surface)] px-8 text-sm font-medium text-[var(--foreground)] transition-colors duration-150 hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)]"
            >
              <span
                className="h-2 w-2 shrink-0 rounded-full transition-transform duration-150 group-hover/item:scale-125"
                style={{ backgroundColor: dotColor }}
                aria-hidden="true"
              />
              <span className="whitespace-nowrap">{question}</span>
              <svg
                className="h-3.5 w-3.5 shrink-0 text-[var(--muted)] transition-transform duration-150 group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5 group-hover/item:text-[var(--foreground)]"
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
            </a>
          );
        })}
      </div>
    </div>
  );
}

export function AskReiStrip() {
  return (
    <section
      aria-label="Ask REI prompts"
      className="relative flex w-full flex-col items-center overflow-x-clip border-t border-[var(--line)] bg-[var(--background)] py-16 sm:py-20"
    >
      <div className="relative mb-10 w-full overflow-hidden border-y border-[var(--line)] bg-[var(--surface)]">
        <div className="border-b border-[var(--line)]">
          <QuestionMarqueeRow questions={QUESTION_ROW_ONE} direction="right" offset={0} />
        </div>
        <QuestionMarqueeRow questions={QUESTION_ROW_TWO} direction="left" offset={3} />
      </div>

      <InteractiveHoverButton onClick={() => openRei()}>
        Ask REI
      </InteractiveHoverButton>
    </section>
  );
}
