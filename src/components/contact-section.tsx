"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ReceiptPrinter from "@/components/ui/receipt-printer";

// Replace these placeholders with your real contact details.
const CONTACT_CONFIG = {
  whatsappDisplay: "Add your WhatsApp",
  whatsappNumber: "", // Digits with country code, e.g. "919876543210"
  email: "", // e.g. "hello@yourdomain.com"
  phoneDisplay: "Add your phone",
  phoneHref: "", // e.g. "tel:+919876543210"
  linkedinUrl: "", // e.g. "https://linkedin.com/in/your-handle"
  googleFormUrl: "", // Optional external Google Form URL
};

const TOPICS = [
  "Collaboration",
  "Hiring / Full-Time",
  "Freelance / Contract",
  "Quick Chat",
] as const;

type Topic = (typeof TOPICS)[number];

interface ContactChannel {
  id: string;
  label: string;
  value: string;
  badge?: string;
  href: string;
  external?: boolean;
  tintClass: string;
  icon: React.ReactNode;
}

const CHANNELS: ContactChannel[] = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: CONTACT_CONFIG.whatsappNumber
      ? CONTACT_CONFIG.whatsappDisplay
      : "Not configured yet",
    badge: "Fast",
    href: CONTACT_CONFIG.whatsappNumber
      ? `https://wa.me/${CONTACT_CONFIG.whatsappNumber}`
      : "",
    external: true,
    tintClass: "bg-[#e4f3ec] text-[#266c50] dark:bg-[#1d3028] dark:text-[#6ed0a8]",
    icon: (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
      </svg>
    ),
  },
  {
    id: "email",
    label: "Email",
    value: CONTACT_CONFIG.email || "Not configured yet",
    href: CONTACT_CONFIG.email ? `mailto:${CONTACT_CONFIG.email}` : "",
    tintClass: "bg-[#e7ecfb] text-[#2649c4] dark:bg-[#1f2640] dark:text-[#86a2f8]",
    icon: (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    id: "phone",
    label: "Phone",
    value: CONTACT_CONFIG.phoneHref
      ? CONTACT_CONFIG.phoneDisplay
      : "Not configured yet",
    href: CONTACT_CONFIG.phoneHref,
    tintClass: "bg-[#fbf3d9] text-[#87680d] dark:bg-[#342d1a] dark:text-[#f0cf6b]",
    icon: (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
      </svg>
    ),
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: CONTACT_CONFIG.linkedinUrl
      ? "Connect on LinkedIn"
      : "Not configured yet",
    href: CONTACT_CONFIG.linkedinUrl,
    external: true,
    tintClass: "bg-[#eceaf9] text-[#473c96] dark:bg-[#26223d] dark:text-[#a99ef0]",
    icon: (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6Z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
];

interface SubmittedSummary {
  reference: string;
  date: string;
  topic: Topic;
  name: string;
  email: string;
  message: string;
  printKey: number;
}

export function ContactSection() {
  const [topic, setTopic] = useState<Topic>("Collaboration");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState<{ kind: "info" | "success"; text: string } | null>(null);
  const [receipt, setReceipt] = useState<SubmittedSummary | null>(null);
  const seqRef = useRef(100);

  const buildDraftText = (data: {
    topic: Topic;
    name: string;
    email: string;
    message: string;
  }) =>
    `Hi Harsh,\n\nTopic: ${data.topic}\nName: ${data.name.trim() || "Visitor"}\nEmail: ${data.email.trim() || "N/A"}\n\n${data.message.trim()}`;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();
    if (!cleanName || !cleanEmail || !cleanMessage) return;

    seqRef.current += 1;
    const now = new Date();
    const dateLabel = now.toLocaleString("en-US", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

    setReceipt({
      reference: `#HKC-${String(seqRef.current).padStart(4, "0")}`,
      date: dateLabel,
      topic,
      name: cleanName,
      email: cleanEmail,
      message: cleanMessage,
      printKey: seqRef.current,
    });
    setNotice(null);
  };

  const handleOpenEmail = (data: SubmittedSummary) => {
    if (CONTACT_CONFIG.email) {
      const subject = encodeURIComponent(`[${data.topic}] Message from ${data.name}`);
      const body = encodeURIComponent(buildDraftText(data));
      window.location.href = `mailto:${CONTACT_CONFIG.email}?subject=${subject}&body=${body}`;
      setNotice({
        kind: "success",
        text: "Opened your email client with this summary pre-filled.",
      });
      return;
    }

    setNotice({
      kind: "info",
      text: "Add your email in src/components/contact-section.tsx to send directly via mail.",
    });
  };

  const handleWhatsApp = (data?: {
    topic: Topic;
    name: string;
    email: string;
    message: string;
  }) => {
    if (CONTACT_CONFIG.whatsappNumber) {
      const payload = data ?? { topic, name, email, message };
      const text = encodeURIComponent(buildDraftText(payload));
      window.open(
        `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${text}`,
        "_blank",
        "noopener,noreferrer"
      );
      setNotice({
        kind: "success",
        text: "Opened WhatsApp with your draft message.",
      });
      return;
    }

    setNotice({
      kind: "info",
      text: "Add your WhatsApp number in src/components/contact-section.tsx to enable direct dispatch.",
    });
  };

  const handleCopyDraft = async (data: SubmittedSummary) => {
    try {
      await navigator.clipboard.writeText(buildDraftText(data));
      setNotice({
        kind: "success",
        text: "Copied message draft to clipboard.",
      });
    } catch {
      setNotice({
        kind: "info",
        text: "Could not access clipboard — please copy your message manually.",
      });
    }
  };

  const resetToForm = () => {
    setReceipt(null);
    setNotice(null);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section
      id="contact"
      className="relative w-full border-t border-[var(--line)] bg-[var(--background)] px-6 py-24 sm:px-20 lg:px-24"
    >
      <div className="mx-auto w-full max-w-5xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-col items-center gap-2 text-center sm:mb-14"
        >
          <h2 className="text-balance text-3xl font-semibold tracking-[-0.03em] text-[var(--foreground)] sm:text-4xl">
            Get in touch
          </h2>
          <p className="max-w-md text-pretty text-sm leading-relaxed text-[var(--muted)]">
            Reach out for backend &amp; agentic AI roles, collaborations, or a quick technical chat.
          </p>
        </motion.div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-8">
          {/* Left: Direct Contact Channel Cards */}
          <div className="flex flex-col gap-3.5">
            {CHANNELS.map((channel, index) => {
              const cardContent = (
                <>
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${channel.tintClass}`}
                  >
                    {channel.icon}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold tracking-[-0.01em] text-[var(--foreground)]">
                        {channel.label}
                      </span>
                      {channel.badge && (
                        <span className="rounded-full bg-[#e4f3ec] px-2 py-0.5 text-[10px] font-semibold text-[#266c50] dark:bg-[#1d3028] dark:text-[#6ed0a8]">
                          {channel.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 truncate text-sm text-[var(--muted)]">
                      {channel.value}
                    </p>
                  </div>

                  <svg
                    className="h-4 w-4 shrink-0 text-[var(--muted)] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--foreground)]"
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
                </>
              );

              const cardClasses =
                "group flex w-full items-center gap-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 text-left transition-colors duration-150 hover:border-[var(--accent)] hover:bg-[var(--surface-muted)]/60";

              return (
                <motion.div
                  key={channel.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.3,
                    delay: index * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {channel.href ? (
                    <a
                      href={channel.href}
                      target={channel.external ? "_blank" : undefined}
                      rel={channel.external ? "noopener noreferrer" : undefined}
                      className={cardClasses}
                    >
                      {cardContent}
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        setNotice({
                          kind: "info",
                          text: `Add your ${channel.label} details in src/components/contact-section.tsx to activate this link.`,
                        })
                      }
                      className={`${cardClasses} cursor-pointer`}
                    >
                      {cardContent}
                    </button>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Right: Flat Send a Message Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8"
          >
            <div className="relative z-10">
              {/* Card Header */}
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-sm font-semibold tracking-[-0.01em] text-[var(--foreground)]">
                  {receipt ? "Message summary" : "Send a message"}
                </h3>

                <span
                  className={`rounded-full bg-[var(--surface-muted)] px-2.5 py-1 text-[11px] font-medium text-[var(--muted)] ${receipt ? "font-mono" : ""
                    }`}
                >
                  {receipt ? receipt.reference : "Direct dispatch"}
                </span>
              </div>

              <AnimatePresence mode="wait">
                {receipt ? (
                  <motion.div
                    key={`receipt-${receipt.printKey}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-center gap-5"
                  >
                    <ReceiptPrinter
                      title="Dispatch Receipt"
                      subtitle="Harsh Kumar Chaurasia"
                      reference={receipt.reference}
                      date={receipt.date}
                      fields={[
                        { label: "Topic", value: receipt.topic },
                        { label: "From", value: receipt.name },
                        { label: "Email", value: receipt.email },
                      ]}
                      message={receipt.message}
                      statusLabel={CONTACT_CONFIG.email ? "Ready" : "Draft Saved"}
                      footerText="Grab & pull down to tear"
                      autoPrint={false}
                      printKey={receipt.printKey}
                    />

                    {/* Status Notice */}
                    <AnimatePresence>
                      {notice && (
                        <motion.p
                          role="status"
                          aria-live="polite"
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          className={`w-full rounded-xl border px-3.5 py-2.5 text-center text-xs leading-relaxed ${
                            notice.kind === "success"
                              ? "border-[#47ab83]/45 bg-[#e4f3ec] text-[#266c50] dark:border-[#47ab83]/35 dark:bg-[#1d3028] dark:text-[#6ed0a8]"
                              : "border-[var(--line)] bg-[var(--surface-muted)] text-[var(--foreground)]"
                          }`}
                        >
                          {notice.text}
                        </motion.p>
                      )}
                    </AnimatePresence>

                    <div className="flex w-full flex-wrap items-center justify-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleOpenEmail(receipt)}
                        className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#17181c] px-4 text-xs font-semibold text-[#f6f5f0] transition-opacity hover:opacity-88 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] dark:bg-[#f3f2ed] dark:text-[#14151a]"
                      >
                        Open email
                      </button>

                      <button
                        type="button"
                        onClick={() => handleWhatsApp(receipt)}
                        className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#47ab83]/40 bg-[#e4f3ec] px-4 text-xs font-semibold text-[#266c50] transition-colors hover:border-[#47ab83] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#47ab83] dark:bg-[#1d3028] dark:text-[#6ed0a8]"
                      >
                        WhatsApp
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopyDraft(receipt)}
                        className="inline-flex h-10 cursor-pointer items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 text-xs font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                      >
                        Copy draft
                      </button>

                      <button
                        type="button"
                        onClick={resetToForm}
                        className="inline-flex h-10 cursor-pointer items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 text-xs font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                      >
                        Send another
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-5"
                  >
                    {/* Topic Selector */}
                    <div>
                      <span className="mb-2.5 block text-xs font-medium text-[var(--muted)]">
                        What is this about?
                      </span>
                      <div
                        className="flex flex-wrap gap-2"
                        role="radiogroup"
                        aria-label="Message topic"
                        onKeyDown={(e) => {
                          if (!["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(e.key)) return;
                          e.preventDefault();
                          const idx = TOPICS.indexOf(topic);
                          const delta = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
                          const next = TOPICS[(idx + delta + TOPICS.length) % TOPICS.length];
                          setTopic(next);
                          const buttons = e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]');
                          buttons[(idx + delta + TOPICS.length) % TOPICS.length]?.focus();
                        }}
                      >
                        {TOPICS.map((item) => {
                          const active = topic === item;
                          return (
                            <button
                              key={item}
                              type="button"
                              role="radio"
                              tabIndex={active ? 0 : -1}
                              aria-checked={active}
                              onClick={() => setTopic(item)}
                              className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                                active
                                  ? "border-[#17181c] bg-[#17181c] text-[#f6f5f0] dark:border-[#f3f2ed] dark:bg-[#f3f2ed] dark:text-[#14151a]"
                                  : "border-[var(--line)] bg-[var(--background)] text-[var(--muted)] hover:border-[var(--foreground)]/35 hover:text-[var(--foreground)]"
                              }`}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Name + Email Row */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <label className="flex flex-col gap-1.5">
                        <span className="text-xs font-medium text-[var(--muted)]">
                          Your name <span className="text-[#df6649]">*</span>
                        </span>
                        <input
                          type="text"
                          name="name"
                          autoComplete="name"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Alex Chen…"
                          className="h-11 w-full rounded-xl border border-[var(--line)] bg-[var(--background)] px-3.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/70 transition-colors focus:border-[var(--accent)] focus:bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/25"
                        />
                      </label>

                      <label className="flex flex-col gap-1.5">
                        <span className="text-xs font-medium text-[var(--muted)]">
                          Email address <span className="text-[#df6649]">*</span>
                        </span>
                        <input
                          type="email"
                          name="email"
                          autoComplete="email"
                          inputMode="email"
                          spellCheck={false}
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="alex@domain.com…"
                          className="h-11 w-full rounded-xl border border-[var(--line)] bg-[var(--background)] px-3.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/70 transition-colors focus:border-[var(--accent)] focus:bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/25"
                        />
                      </label>
                    </div>

                    {/* Message */}
                    <label className="flex flex-col gap-1.5">
                      <span className="text-xs font-medium text-[var(--muted)]">
                        Message <span className="text-[#df6649]">*</span>
                      </span>
                      <textarea
                        name="message"
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell me about your project, idea, or questions…"
                        className="w-full resize-none rounded-xl border border-[var(--line)] bg-[var(--background)] px-3.5 py-3 text-sm leading-relaxed text-[var(--foreground)] placeholder:text-[var(--muted)]/70 transition-colors focus:border-[var(--accent)] focus:bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/25"
                      />
                    </label>

                    {/* Status Notice */}
                    <AnimatePresence>
                      {notice && (
                        <motion.p
                          role="status"
                          aria-live="polite"
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          className={`rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed ${
                            notice.kind === "success"
                              ? "border-[#47ab83]/45 bg-[#e4f3ec] text-[#266c50] dark:border-[#47ab83]/35 dark:bg-[#1d3028] dark:text-[#6ed0a8]"
                              : "border-[var(--line)] bg-[var(--surface-muted)] text-[var(--foreground)]"
                          }`}
                        >
                          {notice.text}
                        </motion.p>
                      )}
                    </AnimatePresence>

                    {/* Action Buttons */}
                    <div className="flex flex-col gap-2.5 sm:flex-row">
                      <button
                        type="submit"
                        className="inline-flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#17181c] px-5 text-sm font-semibold text-[#f6f5f0] transition-opacity hover:opacity-88 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] dark:bg-[#f3f2ed] dark:text-[#14151a]"
                      >
                        <svg
                          className="h-4 w-4"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M22 2 11 13" />
                          <path d="M22 2 15 22l-4-9-9-4Z" />
                        </svg>
                        Send message
                      </button>

                      <button
                        type="button"
                        onClick={() => handleWhatsApp()}
                        className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#47ab83]/40 bg-[#e4f3ec] px-5 text-sm font-semibold text-[#266c50] transition-colors hover:border-[#47ab83] active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#47ab83] dark:bg-[#1d3028] dark:text-[#6ed0a8]"
                      >
                        WhatsApp
                      </button>
                    </div>

                    {/* External Form Link (shown when configured) */}
                    {CONTACT_CONFIG.googleFormUrl && (
                      <a
                        href={CONTACT_CONFIG.googleFormUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mx-auto inline-flex items-center gap-1 text-xs text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
                      >
                        Prefer Google Forms? Open form in external tab
                        <svg
                          className="h-3 w-3"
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
                    )}
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
