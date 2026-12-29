"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useIsDark } from "@/hooks/use-is-dark";
import { openRei } from "@/lib/rei";

const OPEN_SEARCH_EVENT = "portfolio-open-search";
const TOGGLE_THEME_EVENT = "portfolio-toggle-theme";
const THEME_STORAGE_KEY = "portfolio_theme";

export function openCommandPalette() {
  window.dispatchEvent(new CustomEvent(OPEN_SEARCH_EVENT));
}

function useShortcutLabel(): string {
  const [label, setLabel] = useState("⌘K");

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
      const platform = (nav.userAgentData?.platform || navigator.platform || "").toLowerCase();
      const isMac = platform.includes("mac") || platform.includes("iphone") || platform.includes("ipad");
      setLabel(isMac ? "⌘K" : "Ctrl K");
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  return label;
}

type IconProps = { className?: string };

const SearchIcon = ({ className }: IconProps) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

const ArrowUpRightIcon = ({ className }: IconProps) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M7 17 17 7" />
    <path d="M7 7h10v10" />
  </svg>
);

const HomeIcon = ({ className }: IconProps) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
    <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
  </svg>
);

const StackIcon = ({ className }: IconProps) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m12 3 9 5-9 5-9-5 9-5Z" />
    <path d="m3 12 9 5 9-5" />
    <path d="m3 16.5 9 5 9-5" />
  </svg>
);

const BriefcaseIcon = ({ className }: IconProps) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    <rect width="20" height="14" x="2" y="6" rx="2" />
  </svg>
);

const SparklesIcon = ({ className }: IconProps) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
  </svg>
);

const FileTextIcon = ({ className }: IconProps) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
    <path d="M10 9H8" />
    <path d="M16 13H8" />
    <path d="M16 17H8" />
  </svg>
);

const SunMoonIcon = ({ className }: IconProps) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 8a2.83 2.83 0 0 0 4 4 4 4 0 1 1-4-4" />
    <path d="M12 2v2" />
    <path d="M12 20v2" />
    <path d="m4.9 4.9 1.4 1.4" />
    <path d="m17.7 17.7 1.4 1.4" />
    <path d="M2 12h2" />
    <path d="M20 12h2" />
    <path d="m6.3 17.7-1.4 1.4" />
    <path d="m19.1 4.9-1.4 1.4" />
  </svg>
);

const ArrowUpIcon = ({ className }: IconProps) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m5 12 7-7 7 7" />
    <path d="M12 19V5" />
  </svg>
);

const PrinterIcon = ({ className }: IconProps) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
    <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
    <rect x="6" y="14" width="12" height="8" rx="1" />
  </svg>
);

type CommandGroupName = "Navigation" | "Projects" | "Ask REI" | "Actions";

type CommandAction =
  | { kind: "section"; sectionId: string }
  | { kind: "project"; index: number }
  | { kind: "route"; href: string }
  | { kind: "rei"; question?: string }
  | { kind: "theme" }
  | { kind: "print" }
  | { kind: "top" };

interface CommandEntry {
  id: string;
  group: CommandGroupName;
  label: string;
  description?: string;
  keywords: string;
  shortcut?: string;
  icon: React.ComponentType<IconProps>;
  action: CommandAction;
}

const PROJECT_ENTRIES = [
  {
    index: 0,
    title: "KaSunwai",
    meta: "Civic AI, Go & FastAPI",
    description:
      "Dual-service Go & FastAPI civic issue reporting backend with Gemini AI, Flutter, OCR, and WebSockets.",
  },
  {
    index: 1,
    title: "CivicResolve",
    meta: "Offline-First Disaster Response",
    description:
      "Offline-to-SMS disaster intelligence platform with geo-alerts and Random Forest severity triaging.",
  },
  {
    index: 2,
    title: "AgentREI",
    meta: "Multi-Agent LangGraph",
    description:
      "Stateful LangGraph assistant with PostgreSQL checkpointers, Pydantic tools, HITL, LangSmith, and Docker.",
  },
  {
    index: 3,
    title: "Kondo",
    meta: "Agent Harness & Evaluation",
    description:
      "Self-correcting Writer, Reviewer, and Reviser agent loops with guardrails and regression eval suites.",
  },
  {
    index: 4,
    title: "REkall",
    meta: "Local RAG & Semantic Search",
    description:
      "Privacy-first local semantic document finder with chunking, vector embeddings, and SQLite storage.",
  },
] as const;

const REI_QUESTIONS = [
  "What projects has Harsh built?",
  "What is his tech stack?",
  "How does KaSunwai work?",
  "Tell me about CivicResolve",
  "Tell me about AgentREI",
  "What is Kondo?",
  "Tell me about REkall",
  "Where can I see his resume?",
] as const;

const GROUP_ORDER: CommandGroupName[] = ["Navigation", "Projects", "Ask REI", "Actions"];

export function SearchTrigger({ className }: { className?: string }) {
  const shortcut = useShortcutLabel();

  return (
    <button
      type="button"
      onClick={openCommandPalette}
      aria-label="Open search"
      className={cn(
        "inline-flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 text-xs text-[var(--muted)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
        className
      )}
    >
      <SearchIcon className="h-3.5 w-3.5 shrink-0" />
      <span className="hidden font-normal sm:inline">Search</span>
      <kbd className="hidden whitespace-nowrap rounded border border-[var(--line)] bg-[var(--surface-muted)] px-1.5 py-0.5 font-mono text-[10px] font-medium leading-none text-[var(--muted)] sm:inline-flex">
        {shortcut}
      </kbd>
    </button>
  );
}

export function CommandPalette() {
  const router = useRouter();
  const pathname = usePathname();
  const isDark = useIsDark();
  const shortcut = useShortcutLabel();
  const listboxId = useId();

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const actionTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const closePalette = useCallback((restoreFocus = true) => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
    if (restoreFocus && previousFocusRef.current) {
      const target = previousFocusRef.current;
      previousFocusRef.current = null;
      window.requestAnimationFrame(() => target.focus({ preventScroll: true }));
    } else {
      previousFocusRef.current = null;
    }
  }, []);

  const openPalette = useCallback(() => {
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setQuery("");
    setActiveIndex(0);
    setOpen(true);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k" && !e.repeat) {
        e.preventDefault();
        if (open) {
          closePalette(true);
        } else {
          openPalette();
        }
        return;
      }

      if (e.key === "Escape" && open) {
        e.preventDefault();
        closePalette(true);
        return;
      }

      if (e.key === "Tab" && open && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'input, button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const onOpenEvent = () => openPalette();

    document.addEventListener("keydown", onKeyDown);
    window.addEventListener(OPEN_SEARCH_EVENT, onOpenEvent);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(OPEN_SEARCH_EVENT, onOpenEvent);
    };
  }, [open, openPalette, closePalette]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const raf = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      window.cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  useEffect(() => () => clearTimeout(actionTimerRef.current), []);

  const navigateSection = useCallback(
    (sectionId: string) => {
      if (pathname === "/") {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
          window.history.replaceState(null, "", `#${sectionId}`);
          return;
        }
      }
      router.push(`/#${sectionId}`);
    },
    [pathname, router]
  );

  const navigateProject = useCallback(
    (index: number) => {
      if (pathname === "/") {
        const track = document.getElementById("work");
        if (track) {
          const trackTop = track.getBoundingClientRect().top + window.scrollY;
          const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
          const ratio = PROJECT_ENTRIES.length > 1 ? (index + 0.5) / PROJECT_ENTRIES.length : 0;
          window.scrollTo({ top: trackTop + ratio * scrollable, behavior: "smooth" });
          window.history.replaceState(null, "", "#work");
          return;
        }
      }
      router.push("/#work");
    },
    [pathname, router]
  );

  const toggleTheme = useCallback(() => {
    clearTimeout(actionTimerRef.current);
    actionTimerRef.current = setTimeout(() => {
      const event = new CustomEvent(TOGGLE_THEME_EVENT, { cancelable: true });
      window.dispatchEvent(event);
      if (!event.defaultPrevented) {
        const nextIsDark = !document.documentElement.classList.contains("dark");
        document.documentElement.classList.toggle("dark", nextIsDark);
        document.documentElement.style.colorScheme = nextIsDark ? "dark" : "light";
        window.localStorage.setItem(THEME_STORAGE_KEY, nextIsDark ? "dark" : "light");
      }
    }, 140);
  }, []);

  const entries = useMemo<CommandEntry[]>(() => {
    const navItems: CommandEntry[] = [
      {
        id: "nav-home",
        group: "Navigation",
        label: "Home",
        description: "Parallax intro and fastfetch terminal summary",
        keywords: "home top hero intro parallax fastfetch terminal harsh kumar chaurasia hk84a start",
        icon: HomeIcon,
        action: { kind: "section", sectionId: "home" },
      },
      {
        id: "nav-stack",
        group: "Navigation",
        label: "Tech Stack",
        description: "Python, Go, FastAPI, LangGraph, LLMs, PostgreSQL, FAISS, Docker, AWS",
        keywords:
          "stack skills tools languages python go dart javascript sql html css langgraph langchain pydantic rag langsmith gemini openai groq random forest ocr fastapi nodejs uvicorn rest websockets fcm asyncio postgresql supabase sqlalchemy sqlite firestore faiss chromadb docker github actions aws ec2 ecr git system design caching queues",
        icon: StackIcon,
        action: { kind: "section", sectionId: "stack" },
      },
      {
        id: "nav-work",
        group: "Navigation",
        label: "Projects",
        description: "KaSunwai, CivicResolve, AgentREI, Kondo, and REkall",
        keywords: "projects selected work kasunwai civicresolve agentrei kondo rekall strip slider parallax",
        icon: BriefcaseIcon,
        action: { kind: "section", sectionId: "work" },
      },
      {
        id: "nav-articles",
        group: "Navigation",
        label: "Articles",
        description: "Notes on Go/Python backends, offline-first ML, LangGraph & agent evals",
        keywords: "articles writing notes blog essays go python disaster intelligence langgraph harness evals",
        icon: FileTextIcon,
        action: { kind: "section", sectionId: "articles" },
      },
      {
        id: "nav-contact",
        group: "Navigation",
        label: "Contact",
        description: "Send a message or connect via WhatsApp, email, or LinkedIn",
        keywords: "contact get in touch email whatsapp phone linkedin message collaborate hire freelance",
        icon: ArrowUpRightIcon,
        action: { kind: "section", sectionId: "contact" },
      },
      {
        id: "nav-rei",
        group: "Navigation",
        label: "Ask REI",
        description: "Open the standalone REI portfolio assistant",
        keywords: "ask rei ai assistant chat bot questions",
        icon: SparklesIcon,
        action: { kind: "rei" },
      },
      {
        id: "nav-resume",
        group: "Navigation",
        label: "Resume",
        description: "View printable CV and selected work summary",
        keywords: "resume cv print pdf download experience education",
        shortcut: "/resume",
        icon: FileTextIcon,
        action: { kind: "route", href: "/resume" },
      },
    ];

    const projectItems: CommandEntry[] = PROJECT_ENTRIES.map((project) => ({
      id: `project-${project.index}`,
      group: "Projects",
      label: project.title,
      description: project.description,
      keywords: `project work ${project.title} ${project.meta} ${project.description}`,
      icon: ArrowUpRightIcon,
      action: { kind: "project", index: project.index },
    }));

    const reiItems: CommandEntry[] = REI_QUESTIONS.map((question, idx) => ({
      id: `rei-${idx}`,
      group: "Ask REI",
      label: question,
      keywords: `ask rei question prompt chat ${question}`,
      icon: SparklesIcon,
      action: { kind: "rei", question },
    }));

    const actionItems: CommandEntry[] = [
      {
        id: "action-theme",
        group: "Actions",
        label: isDark ? "Switch to light mode" : "Switch to dark mode",
        description: "Toggle the portfolio appearance",
        keywords: "theme dark light mode toggle appearance color scheme",
        icon: SunMoonIcon,
        action: { kind: "theme" },
      },
      {
        id: "action-print",
        group: "Actions",
        label: pathname === "/resume" ? "Print / Save Resume PDF" : "Open & Print Resume",
        description: pathname === "/resume" ? "Open the browser print dialog" : "Navigate to /resume",
        keywords: "print save pdf export resume cv download",
        icon: PrinterIcon,
        action: { kind: "print" },
      },
      {
        id: "action-top",
        group: "Actions",
        label: "Back to top",
        description: "Scroll smoothly to the start of the page",
        keywords: "top scroll start up beginning",
        icon: ArrowUpIcon,
        action: { kind: "top" },
      },
    ];

    return [...navItems, ...projectItems, ...reiItems, ...actionItems];
  }, [isDark, pathname]);

  const trimmedQuery = query.trim();
  const normalizedQuery = trimmedQuery.toLowerCase();

  const filtered = useMemo<CommandEntry[]>(() => {
    if (!normalizedQuery) return entries;
    const terms = normalizedQuery.split(/\s+/).filter(Boolean);
    const matches = entries.filter((item) => {
      const haystack = `${item.group} ${item.label} ${item.description ?? ""} ${item.keywords}`.toLowerCase();
      return terms.every((term) => haystack.includes(term));
    });

    if (matches.length === 0) {
      return [
        {
          id: "rei-custom-query",
          group: "Ask REI",
          label: `Ask REI: “${trimmedQuery}”`,
          description: "Open this question in the REI assistant",
          keywords: trimmedQuery,
          icon: SparklesIcon,
          action: { kind: "rei", question: trimmedQuery },
        },
      ];
    }

    return matches;
  }, [entries, normalizedQuery, trimmedQuery]);

  const grouped = useMemo(() => {
    const groups: { name: CommandGroupName; items: { entry: CommandEntry; flatIndex: number }[] }[] = [];
    let flatIndex = 0;

    for (const name of GROUP_ORDER) {
      const items = filtered
        .filter((item) => item.group === name)
        .map((entry) => ({ entry, flatIndex: flatIndex++ }));
      if (items.length > 0) {
        groups.push({ name, items });
      }
    }

    return groups;
  }, [filtered]);

  const safeActiveIndex = filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);
  const activeEntry = filtered[safeActiveIndex];

  useEffect(() => {
    if (!open || !activeEntry) return;
    const el = itemRefs.current.get(activeEntry.id);
    el?.scrollIntoView({ block: "nearest" });
  }, [open, activeEntry]);

  const executeEntry = (entry: CommandEntry) => {
    closePalette(false);
    switch (entry.action.kind) {
      case "section":
        navigateSection(entry.action.sectionId);
        break;
      case "project":
        navigateProject(entry.action.index);
        break;
      case "route":
        router.push(entry.action.href);
        break;
      case "rei":
        openRei(entry.action.question);
        break;
      case "theme":
        toggleTheme();
        break;
      case "print":
        if (pathname === "/resume") {
          clearTimeout(actionTimerRef.current);
          actionTimerRef.current = setTimeout(() => window.print(), 160);
        } else {
          router.push("/resume");
        }
        break;
      case "top":
        window.scrollTo({ top: 0, behavior: "smooth" });
        break;
    }
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filtered.length);
      }
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      }
      return;
    }

    if (e.key === "Enter" && activeEntry) {
      e.preventDefault();
      executeEntry(activeEntry);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[12vh] print:hidden sm:pt-[16vh]"
          role="presentation"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14, ease: "easeOut" }}
            onClick={() => closePalette(true)}
            aria-hidden="true"
            className="fixed inset-0 bg-[#17181c]/50 dark:bg-[#090a0d]/75"
          />

          {/* Dialog */}
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Universal search"
            initial={{ opacity: 0, scale: 0.98, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -4 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] text-[var(--foreground)]"
          >
            {/* Input Row */}
            <div className="flex items-center border-b border-[var(--line)] px-4">
              <SearchIcon className="mr-3 h-4 w-4 shrink-0 text-[var(--muted)]" />
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-expanded={open}
                aria-controls={listboxId}
                aria-activedescendant={activeEntry ? `cmd-opt-${activeEntry.id}` : undefined}
                aria-autocomplete="list"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Search pages, projects, or ask REI…"
                autoComplete="off"
                spellCheck={false}
                className="h-12 w-full bg-transparent text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/75 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => closePalette(true)}
                className="ml-2 shrink-0 cursor-pointer rounded border border-[var(--line)] bg-[var(--surface-muted)] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
              >
                Esc
              </button>
            </div>

            {/* Results List */}
            <div
              id={listboxId}
              role="listbox"
              aria-label="Search results"
              className="max-h-[360px] overflow-y-auto overscroll-contain p-2"
            >
              {grouped.map((group, groupIdx) => (
                <div key={group.name} role="group" aria-label={group.name}>
                  {groupIdx > 0 && (
                    <div
                      aria-hidden="true"
                      className="mx-2 my-1.5 h-px bg-[var(--line)]"
                    />
                  )}
                  <div className="px-2.5 pb-1.5 pt-2 text-[11px] font-medium text-[var(--muted)]">
                    {group.name}
                  </div>
                  <div className="flex flex-col gap-0.5">
                    {group.items.map(({ entry, flatIndex }) => {
                      const Icon = entry.icon;
                      const selected = flatIndex === safeActiveIndex;
                      return (
                        <button
                          key={entry.id}
                          id={`cmd-opt-${entry.id}`}
                          ref={(node) => {
                            if (node) {
                              itemRefs.current.set(entry.id, node);
                            } else {
                              itemRefs.current.delete(entry.id);
                            }
                          }}
                          type="button"
                          role="option"
                          aria-selected={selected}
                          onMouseMove={() => {
                            if (activeIndex !== flatIndex) setActiveIndex(flatIndex);
                          }}
                          onClick={() => executeEntry(entry)}
                          className={cn(
                            "flex w-full cursor-pointer items-center gap-3 rounded-xl px-2.5 py-2 text-left text-sm transition-colors",
                            selected
                              ? "bg-[var(--surface-muted)] text-[var(--foreground)]"
                              : "text-[var(--foreground)]/80 hover:bg-[var(--surface-muted)]/60"
                          )}
                        >
                          <span
                            className={cn(
                              "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors",
                              selected
                                ? "border-[#2649c4] bg-[#2649c4] text-white dark:border-[#6d8df5] dark:bg-[#6d8df5] dark:text-[#14151a]"
                                : "border-[var(--line)] bg-[var(--background)] text-[var(--muted)]"
                            )}
                          >
                            <Icon className="h-3.5 w-3.5" />
                          </span>

                          <span className="min-w-0 flex-1">
                            <span className="block truncate font-medium leading-snug">
                              {entry.label}
                            </span>
                            {entry.description && (
                              <span className="block truncate text-xs text-[var(--muted)]">
                                {entry.description}
                              </span>
                            )}
                          </span>

                          {entry.shortcut ? (
                            <kbd className="ml-auto inline-flex h-5 shrink-0 items-center rounded border border-[var(--line)] bg-[var(--background)] px-1.5 font-mono text-[10px] font-medium text-[var(--muted)]">
                              {entry.shortcut}
                            </kbd>
                          ) : (
                            selected && (
                              <span
                                aria-hidden="true"
                                className="ml-auto shrink-0 text-[11px] text-[var(--muted)]"
                              >
                                ↵
                              </span>
                            )
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-[var(--line)] bg-[var(--surface-muted)] px-4 py-2 text-[11px] text-[var(--muted)]">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-[var(--line)] bg-[var(--surface)] px-1 py-0.5 font-mono text-[10px] leading-none">
                    ↑↓
                  </kbd>
                  Navigate
                </span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-[var(--line)] bg-[var(--surface)] px-1 py-0.5 font-mono text-[10px] leading-none">
                    ↵
                  </kbd>
                  Select
                </span>
              </div>
              <span className="inline-flex items-center gap-1">
                <kbd className="rounded border border-[var(--line)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] leading-none">
                  {shortcut}
                </kbd>
                Toggle
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
