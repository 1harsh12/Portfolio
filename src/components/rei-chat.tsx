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
  "What projects has Harsh built?",
  "What is his tech stack?",
  "Tell me about AgentREI",
  "How does KaSunwai work?",
];

function getReiReply(question: string): string {
  const q = question.toLowerCase();

  if (q.includes("kasunwai")) {
    return "KaSunwai is an AI-powered civic issue reporting system. Harsh architected a dual-service backend splitting high-concurrency API routing into Go while isolating Python/FastAPI for ML severity estimation and Gemini AI inference. It pairs a multilingual offline-capable Flutter app (on-device OCR + geo-tagging) with Supabase WebSockets and Firebase Cloud Messaging.";
  }

  if (q.includes("civicresolve") || q.includes("disaster")) {
    return "CivicResolve is an offline-first civic intelligence and disaster response platform with automatic offline-to-SMS fallback and geo-based disaster mode. Instead of heavy vision LLMs, it uses a lightweight Random Forest severity classifier on image and text inputs for fast, predictable triaging during traffic surges.";
  }

  if (q.includes("agentrei") || (q.includes("multi-agent") && !q.includes("who"))) {
    return "AgentREI is a stateful multi-agent assistant engineered with LangGraph StateGraphs and persistent memory checkpointers backed by PostgreSQL and SQLAlchemy. It uses Pydantic-validated tool calling, human-in-the-loop (HITL) approval checkpoints, LangSmith execution tracing, a Dockerized FastAPI service, and GitHub Actions CI/CD.";
  }

  if (q.includes("kondo") || q.includes("harness") || q.includes("eval")) {
    return "Kondo is a production agentic evaluation and reliability harness implementing self-correcting Writer, Reviewer, and Reviser loops to reduce hallucinations. It combines deterministic vs. LLM-based routing layers with automated guardrails and regression evaluation suites.";
  }

  if (q.includes("rekall") || q.includes("semantic") || q.includes("document")) {
    return "REkall is a privacy-first local semantic document finder and organizer. It indexes local files with automated document chunking, vector embedding generation, and SQLite metadata storage for fast, offline-capable semantic similarity search.";
  }

  if (q.includes("project") || q.includes("work") || q.includes("built")) {
    return "Harsh has 5 featured projects:\n\n• KaSunwai — Dual-service Go + FastAPI civic issue reporting system with Gemini AI & Flutter.\n• CivicResolve — Offline-first disaster response platform with SMS fallback & Random Forest triage.\n• AgentREI — Stateful LangGraph multi-agent assistant with PostgreSQL, HITL & LangSmith.\n• Kondo — Agentic evaluation harness with Writer/Reviewer/Reviser loops & guardrails.\n• REkall — Privacy-first local semantic document finder backed by embeddings & SQLite.\n\nScroll through the Projects section on the home page for full details.";
  }

  if (q.includes("stack") || q.includes("tech") || q.includes("tool") || q.includes("skill") || q.includes("framework") || q.includes("language")) {
    return "Harsh's technical stack spans 6 categories:\n\n• Languages: Python, Go, Dart, JavaScript, SQL, HTML/CSS\n• Agentic AI: LangGraph, LangChain, Pydantic, RAG, LangSmith\n• LLMs & ML: Google Gemini API, OpenAI API, Groq, Random Forest, OCR\n• Backend & APIs: FastAPI, Node.js, Uvicorn, REST APIs, WebSockets, FCM, Asyncio\n• Databases & Vectors: PostgreSQL (Supabase), SQLAlchemy, SQLite, Firestore, FAISS, ChromaDB\n• Cloud & Systems: Docker, GitHub Actions (CI/CD), AWS (EC2, ECR), Git, System Design, Caching, Queues";
  }

  if (q.includes("resume") || q.includes("cv") || q.includes("experience") || q.includes("hire")) {
    return "You can open Harsh's printable Resume page directly from the Resume button in the navigation dock or via /resume.";
  }

  if (q.includes("contact") || q.includes("email") || q.includes("reach") || q.includes("github") || q.includes("touch") || q.includes("linkedin")) {
    return "Contact details haven't been added yet — update CONTACT_CONFIG in src/components/contact-section.tsx to activate email, WhatsApp, phone, and LinkedIn links.";
  }

  if (q.includes("who") || q.includes("about") || q.includes("harsh") || q.includes("rei")) {
    return "I'm REI, the assistant for Harsh Kumar Chaurasia's portfolio. Harsh is a Backend and Agentic AI Engineer specializing in Python, FastAPI, Go, and multi-agent LLM systems. Ask me about KaSunwai, CivicResolve, AgentREI, Kondo, REkall, his tech stack, or his resume.";
  }

  return "I can help you explore Harsh Kumar Chaurasia's Backend & Agentic AI portfolio — try asking about KaSunwai, CivicResolve, AgentREI, Kondo, REkall, his tech stack, or his resume.";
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
    <div className="flex min-h-screen flex-col bg-[var(--background)] text-[var(--foreground)]">
      {/* Flat Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[var(--line)] bg-[var(--background)] px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-4">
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

          <div className="flex items-center gap-2.5">
            <span
              className={`h-2.5 w-2.5 rounded-full transition-colors ${thinking ? "bg-[#ffbe1a]" : "bg-[#16bd83]"
                }`}
              aria-hidden="true"
            />
            <div className="leading-tight">
              <h1 translate="no" className="text-sm font-semibold tracking-tight">REI</h1>
              <p className="text-[11px] text-[var(--muted)]">Portfolio assistant</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {messages.length > 0 && (
            <button
              type="button"
              onClick={() => {
                clearTimeout(timerRef.current);
                setMessages([]);
                setThinking(false);
                setInput("");
              }}
              className="cursor-pointer rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              Clear
            </button>
          )}
          <SearchTrigger />
          <Link
            href="/resume"
            className="hidden rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--surface-muted)] sm:inline-flex"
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
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2259e6] text-white dark:bg-[#5585ff] dark:text-[#121318]">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
              Ask REI
            </h2>
            <p className="mt-2 max-w-md text-sm text-[var(--muted)]">
              Ask about Harsh Kumar Chaurasia&apos;s Backend &amp; Agentic AI projects, technical skills, or resume.
            </p>

            <div className="mt-8 grid w-full max-w-xl grid-cols-1 gap-2.5 sm:grid-cols-2">
              {STARTER_PROMPTS.map((prompt, idx) => {
                const dotColors = ["#2259e6", "#ff6847", "#ffbe1a", "#16bd83"];
                return (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-left text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--surface-muted)]"
                  >
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: dotColors[idx % dotColors.length] }}
                      aria-hidden="true"
                    />
                    <span>{prompt}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="flex flex-1 flex-col gap-5 pb-6">
            <AnimatePresence initial={false}>
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={
                      message.role === "user"
                        ? "max-w-[82%] rounded-2xl bg-[#2259e6] px-4 py-2.5 text-sm leading-relaxed text-white dark:bg-[#5585ff] dark:text-[#121318]"
                        : "max-w-[85%] whitespace-pre-line rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-sm leading-relaxed text-[var(--foreground)]"
                    }
                  >
                    {message.content}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {thinking && (
              <div className="flex justify-start" role="status" aria-live="polite" aria-label="REI is responding…">
                <div className="inline-flex items-center gap-2 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-xs text-[var(--muted)]">
                  <span>Thinking…</span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        )}
      </main>

      {/* Bottom Composer */}
      <footer className="sticky bottom-0 z-20 border-t border-[var(--line)] bg-[var(--background)] px-4 py-4 sm:px-6">
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-2">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-1.5 pl-4 focus-within:border-[var(--accent)]"
          >
            <input
              type="text"
              name="message"
              autoComplete="off"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask REI anything about this portfolio…"
              aria-label="Message REI"
              className="flex-1 bg-transparent py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/75 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || thinking}
              aria-label="Send message"
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#2259e6] text-white transition-opacity hover:opacity-90 active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 dark:bg-[#5585ff] dark:text-[#121318]"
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
          <p className="text-center text-[11px] text-[var(--muted)]">
            Local demo assistant using portfolio info. Connect an AI API route for live model responses.
          </p>
        </div>
      </footer>
    </div>
  );
}
