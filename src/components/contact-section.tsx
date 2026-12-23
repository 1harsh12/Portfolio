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
      : "Add your number in contact-section.tsx",
    badge: "Fast",
    href: CONTACT_CONFIG.whatsappNumber
      ? `https://wa.me/${CONTACT_CONFIG.whatsappNumber}`
      : "",
    external: true,
    tintClass:
      "bg-emerald-500/12 text-emerald-600 ring-emerald-500/20 dark:bg-emerald-500/15 dark:text-emerald-400 dark:ring-emerald-400/20",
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
    value: CONTACT_CONFIG.email || "Add your email in contact-section.tsx",
    href: CONTACT_CONFIG.email ? `mailto:${CONTACT_CONFIG.email}` : "",
    tintClass:
      "bg-[#3d8bff]/12 text-[#2b74e8] ring-[#3d8bff]/20 dark:bg-[#3d8bff]/15 dark:text-[#66a4ff] dark:ring-[#3d8bff]/25",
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
      : "Add your phone in contact-section.tsx",
    href: CONTACT_CONFIG.phoneHref,
    tintClass:
      "bg-violet-500/12 text-violet-600 ring-violet-500/20 dark:bg-violet-500/15 dark:text-violet-400 dark:ring-violet-400/20",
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
      : "Add your LinkedIn in contact-section.tsx",
    href: CONTACT_CONFIG.linkedinUrl,
    external: true,
    tintClass:
      "bg-sky-500/12 text-sky-600 ring-sky-500/20 dark:bg-sky-500/15 dark:text-sky-400 dark:ring-sky-400/20",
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
    `Hello,\n\nTopic: ${data.topic}\nName: ${data.name.trim() || "Visitor"}\nEmail: ${data.email.trim() || "N/A"}\n\n${data.message.trim()}`;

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
      reference: `#MSG-${String(seqRef.current).padStart(4, "0")}`,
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
      className="relative w-full border-t border-zinc-200 px-6 py-24 dark:border-white/10 sm:px-20 lg:px-24"
    >
      <div className="mx-auto w-full max-w-5xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-col items-center gap-2.5 text-center sm:mb-14"
        >
          <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-500">
            04 · Contact
          </span>
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
            Get in{" "}
            <span className="bg-gradient-to-r from-[#3d8bff] to-zinc-950 bg-clip-text text-transparent dark:to-white">
              Touch
            </span>
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Reach out for collaborations, roles, or a quick conversation about building on the web.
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
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 transition-transform duration-200 group-hover:scale-105 ${channel.tintClass}`}
                  >
                    {channel.icon}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-950 dark:text-white">
                        {channel.label}
                      </span>
                      {channel.badge && (
                        <span className="rounded-full bg-emerald-500/12 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
                          {channel.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 truncate text-sm text-zinc-600 dark:text-zinc-400">
                      {channel.value}
                    </p>
                  </div>

                  <svg
                    className="h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-950 dark:text-zinc-500 dark:group-hover:text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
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
                "group flex w-full items-center gap-4 rounded-2xl border border-zinc-200 bg-white/85 p-4 text-left shadow-[0_10px_30px_-20px_rgba(0,0,0,0.16)] backdrop-blur-sm transition-[border-color,background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:bg-white hover:shadow-[0_16px_36px_-20px_rgba(0,0,0,0.2)] dark:border-white/10 dark:bg-zinc-950/75 dark:shadow-[0_14px_34px_-22px_rgba(0,0,0,0.8)] dark:hover:border-white/20 dark:hover:bg-zinc-900/80";

              return (
                <motion.div
                  key={channel.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.42,
                    delay: index * 0.06,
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

          {/* Right: Send a Message Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white/90 p-6 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.2)] backdrop-blur-sm dark:border-white/12 dark:bg-zinc-950/80 dark:shadow-[0_28px_72px_-28px_rgba(0,0,0,0.85)] sm:p-8"
          >
            {/* Subtle corner accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-[#3d8bff]/12 blur-3xl dark:bg-[#3d8bff]/15"
            />

            <div className="relative z-10">
              {/* Card Header */}
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3d8bff] opacity-55" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#3d8bff]" />
                  </span>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-zinc-950 dark:text-white">
                    {receipt ? "Message Summary" : "Send a Message"}
                  </h3>
                </div>

                <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
                  {receipt ? receipt.reference : "Direct Dispatch"}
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
                      subtitle="Portfolio Contact"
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
                              ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                              : "border-[#3d8bff]/25 bg-[#3d8bff]/8 text-zinc-700 dark:text-zinc-300"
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
                        className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-zinc-950 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-[opacity,transform] hover:opacity-90 active:scale-[0.98] dark:bg-white dark:text-zinc-950"
                      >
                        Open Email
                      </button>

                      <button
                        type="button"
                        onClick={() => handleWhatsApp(receipt)}
                        className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-emerald-700 transition-[background-color,border-color,transform] hover:border-emerald-500/50 hover:bg-emerald-500/15 active:scale-[0.98] dark:text-emerald-400"
                      >
                        WhatsApp
                      </button>

                      <button
                        type="button"
                        onClick={resetToForm}
                        className="inline-flex h-10 cursor-pointer items-center justify-center rounded-xl border border-zinc-200 px-4 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-white/12 dark:text-zinc-300 dark:hover:bg-white/10"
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
                      <span className="mb-2.5 block text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500">
                        What is this about?
                      </span>
                      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Message topic">
                        {TOPICS.map((item) => {
                          const active = topic === item;
                          return (
                            <button
                              key={item}
                              type="button"
                              role="radio"
                              aria-checked={active}
                              onClick={() => setTopic(item)}
                              className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-[color,background-color,border-color,transform] active:scale-[0.97] ${
                                active
                                  ? "border-zinc-950 bg-zinc-950 text-white dark:border-white dark:bg-white dark:text-zinc-950"
                                  : "border-zinc-200 bg-zinc-50/70 text-zinc-700 hover:border-zinc-300 hover:bg-zinc-100 dark:border-white/12 dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:border-white/25 dark:hover:bg-white/[0.08]"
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
                        <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-500">
                          Your Name <span className="text-[#3d8bff]">*</span>
                        </span>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Alex Chen"
                          className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 text-sm text-zinc-950 placeholder:text-zinc-400 transition-[border-color,background-color,box-shadow] focus:border-[#3d8bff] focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#3d8bff]/15 dark:border-white/12 dark:bg-white/[0.03] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-[#3d8bff] dark:focus:bg-zinc-900/70"
                        />
                      </label>

                      <label className="flex flex-col gap-1.5">
                        <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-500">
                          Email Address <span className="text-[#3d8bff]">*</span>
                        </span>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="alex@domain.com"
                          className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 text-sm text-zinc-950 placeholder:text-zinc-400 transition-[border-color,background-color,box-shadow] focus:border-[#3d8bff] focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#3d8bff]/15 dark:border-white/12 dark:bg-white/[0.03] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-[#3d8bff] dark:focus:bg-zinc-900/70"
                        />
                      </label>
                    </div>

                    {/* Message */}
                    <label className="flex flex-col gap-1.5">
                      <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-500">
                        Message <span className="text-[#3d8bff]">*</span>
                      </span>
                      <textarea
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell me about your project, idea, or questions..."
                        className="w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 py-3 text-sm leading-relaxed text-zinc-950 placeholder:text-zinc-400 transition-[border-color,background-color,box-shadow] focus:border-[#3d8bff] focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#3d8bff]/15 dark:border-white/12 dark:bg-white/[0.03] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-[#3d8bff] dark:focus:bg-zinc-900/70"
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
                              ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                              : "border-[#3d8bff]/25 bg-[#3d8bff]/8 text-zinc-700 dark:text-zinc-300"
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
                        className="inline-flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-zinc-950 px-5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-[opacity,transform] hover:opacity-90 active:scale-[0.985] dark:bg-white dark:text-zinc-950"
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
                          <path d="M22 2 11 13" />
                          <path d="M22 2 15 22l-4-9-9-4Z" />
                        </svg>
                        Send Message
                      </button>

                      <button
                        type="button"
                        onClick={() => handleWhatsApp()}
                        className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700 transition-[background-color,border-color,transform] hover:border-emerald-500/50 hover:bg-emerald-500/15 active:scale-[0.985] dark:text-emerald-400"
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
                        className="mx-auto inline-flex items-center gap-1 text-xs text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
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
