"use client";

import { motion } from "framer-motion";
import FolderFloat, { type FolderFloatItem } from "@/components/ui/FolderFloat";

interface StackFolder {
  id: string;
  label: string;
  sublabel: string;
  folderColor: string;
  frontColor: string;
  items: FolderFloatItem[];
}

const STACK_FOLDERS: StackFolder[] = [
  {
    id: "frontend",
    label: "Frontend",
    sublabel: "4 tools · UI & Styling",
    folderColor: "#1d4b8f",
    frontColor: "#3d8bff",
    items: [
      {
        label: "Next.js",
        value: "nextjs",
        icon: (
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="currentColor" aria-hidden="true">
            <path d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2Zm3.6 14.54L9.79 8.76v6.28a.65.65 0 0 1-1.3 0V8.16a.75.75 0 0 1 1.35-.45l6.6 8.83a8.6 8.6 0 0 1-.84 0Zm-.49-4.14a.65.65 0 0 1-1.3 0V8.16a.65.65 0 0 1 1.3 0Z" />
          </svg>
        ),
      },
      {
        label: "React",
        value: "react",
        icon: (
          <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
          </svg>
        ),
      },
      {
        label: "TypeScript",
        value: "typescript",
        icon: (
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="currentColor" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <path
              d="M11.6 11.4H9.4v6.2H7.9v-6.2H5.7v-1.3h5.9v1.3Zm6.5 4.3c0 1.4-1 2.2-2.6 2.2-.9 0-1.8-.3-2.4-.7l.5-1.2c.5.4 1.2.6 1.8.6.7 0 1.1-.3 1.1-.7s-.3-.6-1.2-1c-1.2-.4-2-1-2-2.2 0-1.3 1-2.1 2.5-2.1.8 0 1.5.2 2.1.5l-.5 1.2c-.5-.3-1-.4-1.6-.4-.6 0-1 .2-1 .6s.4.6 1.2.9c1.3.5 2.1 1.1 2.1 2.3Z"
              fill="#fafafa"
            />
          </svg>
        ),
      },
      {
        label: "Tailwind CSS",
        value: "tailwind",
        icon: (
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="currentColor" aria-hidden="true">
            <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.5 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.39 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.5 12 7 12Z" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "motion",
    label: "Motion & 3D",
    sublabel: "2 tools · Animation & WebGL",
    folderColor: "#392e63",
    frontColor: "#6350ab",
    items: [
      {
        label: "Framer Motion",
        value: "framer-motion",
        icon: (
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="currentColor" aria-hidden="true">
            <path d="M5 3h14v6h-7L5 3Zm0 6h7l7 6H5V9Zm0 6h7v6l-7-6Z" />
          </svg>
        ),
      },
      {
        label: "Three.js",
        value: "threejs",
        icon: (
          <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 19 8.5 5l11 9.5L4 19Z" />
            <path d="M6.25 12 14 9.75l-1.5 6.75L6.25 12Z" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "backend",
    label: "Backend & Tools",
    sublabel: "2 tools · Runtime & Workflow",
    folderColor: "#27272a",
    frontColor: "#3f3f46",
    items: [
      {
        label: "Node.js",
        value: "nodejs",
        icon: (
          <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 2.5 20.2 7.2v9.6L12 21.5l-8.2-4.7V7.2L12 2.5Z" />
            <path d="M12 8.2v7.6M8.8 10.2l3.2 1.8 3.2-1.8" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        label: "GitHub",
        value: "github",
        icon: (
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="currentColor" aria-hidden="true">
            <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
          </svg>
        ),
      },
    ],
  },
];

export function TechStackSection() {
  return (
    <section
      id="stack"
      className="relative flex w-full flex-col items-center justify-center overflow-x-clip border-t border-zinc-200 px-6 py-24 dark:border-white/10 sm:px-20 lg:px-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-2.5 text-center"
      >
        <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-500">
          02 · Stack
        </span>
        <h2 className="text-2xl font-medium tracking-tight text-zinc-500 dark:text-zinc-400 sm:text-3xl">
          Tools &amp; technologies I{" "}
          <span className="font-semibold text-zinc-950 dark:text-white">build with.</span>
        </h2>
        <p className="mt-1 text-xs text-zinc-500">
          Hover or click a folder · Drag the floating tools
        </p>
      </motion.div>

      <div className="mx-auto grid w-full max-w-5xl grid-cols-1 justify-items-center gap-y-32 pt-28 pb-8 sm:grid-cols-3 sm:gap-x-8 sm:gap-y-0 sm:pt-32">
        {STACK_FOLDERS.map((folder, index) => (
          <motion.div
            key={folder.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.52,
              delay: index * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative flex justify-center hover:z-20 focus-within:z-20"
          >
            <FolderFloat
              label={folder.label}
              sublabel={folder.sublabel}
              items={folder.items}
              folderColor={folder.folderColor}
              frontColor={folder.frontColor}
              paperColor="#f4f4f5"
              itemColor="#fafafa"
              itemTextColor="#18181b"
              labelColor="#fafafa"
              width={216}
              height={152}
              spread={152}
              lift={34}
              tilt={7}
              trigger="hover"
              closeOnSelect={false}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
