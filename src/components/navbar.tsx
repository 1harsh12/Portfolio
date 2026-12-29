"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Dock } from "@/components/ui/dock";
import type { DockItem } from "@/components/ui/dock";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { SearchTrigger } from "@/components/command-palette";
import { openRei } from "@/lib/rei";

const HomeIcon = ({ className }: { className?: string }) => (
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

const WorkIcon = ({ className }: { className?: string }) => (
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

const StackIcon = ({ className }: { className?: string }) => (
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

const SparklesIcon = ({ className }: { className?: string }) => (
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

const ResumeIcon = ({ className }: { className?: string }) => (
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
    <path d="M12 15V3" />
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <path d="m7 10 5 5 5-5" />
  </svg>
);

const MailIcon = ({ className }: { className?: string }) => (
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
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const BookIcon = ({ className }: { className?: string }) => (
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
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
  </svg>
);

const SECTION_IDS = ["home", "stack", "work", "articles", "contact"] as const;

function scrollToSection(sectionId: string) {
  const target = document.getElementById(sectionId);
  if (target) {
    target.scrollIntoView({ behavior: "smooth" });
    window.history.replaceState(null, "", `#${sectionId}`);
  }
}

export function Navbar() {
  const router = useRouter();
  const [activeId, setActiveId] = useState<string>("home");

  useEffect(() => {
    const updateActive = () => {
      const probeY = window.scrollY + window.innerHeight * 0.35;
      let current: string = "home";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top + window.scrollY <= probeY) {
          current = id;
        }
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  const navItems: DockItem[] = [
    {
      id: "home",
      icon: HomeIcon,
      label: "Home",
      active: activeId === "home",
      onClick: () => {
        setActiveId("home");
        scrollToSection("home");
      },
    },
    {
      id: "stack",
      icon: StackIcon,
      label: "Stack",
      active: activeId === "stack",
      onClick: () => {
        setActiveId("stack");
        scrollToSection("stack");
      },
    },
    {
      id: "work",
      icon: WorkIcon,
      label: "Projects",
      active: activeId === "work",
      onClick: () => {
        setActiveId("work");
        scrollToSection("work");
      },
    },
    {
      id: "articles",
      icon: BookIcon,
      label: "Articles",
      active: activeId === "articles",
      onClick: () => {
        setActiveId("articles");
        scrollToSection("articles");
      },
    },
    {
      id: "contact",
      icon: MailIcon,
      label: "Contact",
      active: activeId === "contact",
      onClick: () => {
        setActiveId("contact");
        scrollToSection("contact");
      },
    },
    {
      id: "rei",
      icon: SparklesIcon,
      label: "Ask REI",
      dividerBefore: true,
      onClick: () => openRei(),
    },
    {
      id: "resume",
      icon: ResumeIcon,
      label: "Resume",
      onClick: () => router.push("/resume"),
    },
  ];

  return (
    <>
      <header className="pointer-events-none fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-50 -translate-x-1/2 sm:bottom-auto sm:left-5 sm:top-1/2 sm:translate-x-0 sm:-translate-y-1/2">
        <nav aria-label="Primary" className="pointer-events-auto">
          <Dock items={navItems} />
        </nav>
      </header>
      <div className="fixed right-4 top-4 z-50 flex items-center gap-2.5 sm:right-6 sm:top-6">
        <SearchTrigger />
        <ThemeToggle />
      </div>
    </>
  );
}
