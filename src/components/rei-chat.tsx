"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { SearchTrigger } from "@/components/command-palette";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const STARTER_PROMPTS = [
  "What projects are featured here?",
  "What is the tech stack?",
  "Where can I see the resume?",
  "Who is REI?",
];

function getReiReply(question: string): string {
  const q = question.toLowerCase();

  if (q.includes("kinetix")) {
    return "Kinetix UI is a spring-driven React UI kit built for smooth, tactile web interfaces. Scroll through the Projects carousel on the home page to check its Demo and Show code links.";
  }

  if (q.includes("fieldnotes")) {
    return "Fieldnotes is a spatial research and connected graph app designed for organizing ideas visually. Head to the Projects carousel on the home page for its summary and links.";
  }

  if (q.includes("sonora")) {
    return "Sonora is a browser-native modular synth powered by the Web Audio API with clean, tactile controls.";
  }

  if (q.includes("monolith")) {
    return "Monolith is a design token compiler and CLI for keeping styles consistent across apps.";
  }

  if (q.includes("project") || q.includes("work") || q.includes("built")) {
    return "This portfolio highlights 4 featured projects in the Projects section:\n\n• Kinetix UI — Spring-driven React primitives built for smooth, tactile web interfaces.\n• Fieldnotes — Spatial research and connected graph app for organizing ideas visually.\n• Sonora — Browser-native modular synth powered by Web Audio API.\n• Monolith — Design token compiler and CLI for consistent styles across apps.\n\nScroll through the Projects section on the home page for Demo and Show code links.";
  }

  if (q.includes("stack") || q.includes("tech") || q.includes("tool") || q.includes("skill") || q.includes("framework")) {
    return "The portfolio is built with Next.js, React, TypeScript, Tailwind CSS, Framer Motion, Three.js, Node.js, and GitHub.";
  }

  if (q.includes("resume") || q.includes("cv") || q.includes("experience") || q.includes("hire")) {
    return "You can open the printable Resume page directly from the Resume button in the navigation dock or via /resume.";
  }

  if (q.includes("contact") || q.includes("email") || q.includes("reach") || q.includes("github") || q.includes("touch")) {
    return "Contact details haven't been connected yet. Add your email, WhatsApp, phone, or LinkedIn in src/components/contact-section.tsx to activate the contact links.";
  }

  if (q.includes("who") || q.includes("about") || q.includes("rei")) {
    return "I'm REI, the assistant for this portfolio. Ask me about the projects, tech stack, or resume — and when you're ready, connect an AI API route to enable live conversations.";
  }

  return "I can help you explore this portfolio — try asking about the projects, tech stack, or resume.";
}

export function ReiChat({ initialQuestion }: { initialQuestion?: string }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const idRef = useRef(0);
  const sentInitialRef = useRef(false);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, thinking]);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  useEffect(() => {
    const text = initialQuestion?.trim();
    if (!text || sentInitialRef.current) return;
    sentInitialRef.current = true;

    let ran = false;
    const raf = window.requestAnimationFrame(() => {
      ran = true;
      idRef.current += 1;
      const userMessage: Message = {
        id: `u-${idRef.current}`,
        role: "user",
        content: text,
      };
      setMessages((prev) => [...prev, userMessage]);
      setThinking(true);

      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        idRef.current += 1;
        const reply: Message = {
          id: `a-${idRef.current}`,
          role: "assistant",
          content: getReiReply(text),
        };
        setMessages((prev) => [...prev, reply]);
        setThinking(false);
      }, 480);
    });

    return () => {
      window.cancelAnimationFrame(raf);
      if (!ran) sentInitialRef.current = false;
    };
  }, [initialQuestion]);

  const sendMessage = (rawText: string) => {
    const text = rawText.trim();
    if (!text || thinking) return;

    idRef.current += 1;
    const userMessage: Message = {
      id: `u-${idRef.current}`,
      role: "user",
      content: text,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setThinking(true);

    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      idRef.current += 1;
      const reply: Message = {
        id: `a-${idRef.current}`,
        role: "assistant",
        content: getReiReply(text),
      };
      setMessages((prev) => [...prev, reply]);
      setThinking(false);
    }, 520);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#fafafa] text-zinc-950 dark:bg-[#09090b] dark:text-zinc-100">
      {/* Minimal Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-zinc-200 bg-[#fafafa]/85 px-4 py-3.5 backdrop-blur-md dark:border-white/10 dark:bg-[#09090b]/85 sm:px-6">
        <div className="flex items-center gap-4">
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

          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3d8bff] opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#3d8bff]" />
            </span>
            <div className="leading-tight">
              <h1 className="text-sm font-semibold tracking-tight">REI</h1>
              <p className="text-[11px] text-zinc-500">Portfolio Assistant</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <SearchTrigger />
          <Link
            href="/resume"
            className="hidden rounded-full border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:border-white/10 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white sm:inline-flex"
          >
            Resume
          </Link>
          <ThemeToggle />
        </div>
      </header>

      {/* Conversation Area */}
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-8 sm:px-6">
        {messages.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-white/10 dark:bg-zinc-900">
              <svg
                className="h-5 w-5 text-[#3d8bff]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Ask REI
            </h2>
            <p className="mt-2 max-w-md text-sm text-zinc-500 dark:text-zinc-400">
              Ask about the featured projects, tech stack, or resume.
            </p>

            <div className="mt-8 grid w-full max-w-xl grid-cols-1 gap-2.5 sm:grid-cols-2">
              {STARTER_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="cursor-pointer rounded-xl border border-zinc-200 bg-white px-4 py-3 text-left text-xs font-medium text-zinc-700 transition-[background-color,border-color,transform] hover:border-zinc-300 hover:bg-zinc-50 active:scale-[0.98] dark:border-white/10 dark:bg-zinc-900/70 dark:text-zinc-300 dark:hover:border-white/20 dark:hover:bg-zinc-900"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-1 flex-col gap-5 pb-6">
            <AnimatePresence initial={false}>
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={
                      message.role === "user"
                        ? "max-w-[82%] rounded-2xl bg-zinc-950 px-4 py-2.5 text-sm leading-relaxed text-white dark:bg-white dark:text-zinc-950"
                        : "max-w-[85%] whitespace-pre-line rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm leading-relaxed text-zinc-800 dark:border-white/10 dark:bg-zinc-900/90 dark:text-zinc-200"
                    }
                  >
                    {message.content}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {thinking && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-1.5 rounded-2xl border border-zinc-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-zinc-900/90">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400 [animation-delay:-0.2s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400 [animation-delay:-0.1s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400" />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        )}
      </main>

      {/* Bottom Composer */}
      <footer className="sticky bottom-0 z-20 border-t border-zinc-200 bg-[#fafafa]/90 px-4 py-4 backdrop-blur-md dark:border-white/10 dark:bg-[#09090b]/90 sm:px-6">
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-2">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white p-1.5 pl-4 shadow-sm focus-within:border-zinc-400 dark:border-white/10 dark:bg-zinc-900/90 dark:focus-within:border-white/25"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask REI anything about this portfolio..."
              aria-label="Message REI"
              className="flex-1 bg-transparent py-2 text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none dark:text-white dark:placeholder:text-zinc-500"
            />
            <button
              type="submit"
              disabled={!input.trim() || thinking}
              aria-label="Send message"
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-zinc-950 text-white transition-[opacity,transform] hover:opacity-90 active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 dark:bg-white dark:text-zinc-950"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
          </form>
          <p className="text-center text-[11px] text-zinc-500">
            Demo assistant using portfolio info · Connect an AI API route for live model responses.
          </p>
        </div>
      </footer>
    </div>
  );
}
