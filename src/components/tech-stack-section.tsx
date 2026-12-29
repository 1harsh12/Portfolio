"use client";

import { motion } from "framer-motion";
import FolderFloat, { type FolderFloatItem } from "@/components/ui/FolderFloat";

interface StackFolder {
  id: string;
  label: string;
  sublabel: string;
  folderColor: string;
  frontColor: string;
  labelColor: string;
  items: FolderFloatItem[];
}

function Dot({ color }: { color: string }) {
  return (
    <span
      aria-hidden="true"
      className="h-2 w-2 shrink-0 rounded-full"
      style={{ backgroundColor: color }}
    />
  );
}

// Harmonized tactile stationery folder palette.
const STACK_FOLDERS: StackFolder[] = [
  {
    id: "languages",
    label: "Languages",
    sublabel: "6 languages",
    folderColor: "#1b3596",
    frontColor: "#2649c4",
    labelColor: "#f6f5f0",
    items: [
      { label: "Python", value: "python", icon: <Dot color="#2649c4" /> },
      { label: "Go", value: "go", icon: <Dot color="#2649c4" /> },
      { label: "Dart", value: "dart", icon: <Dot color="#2649c4" /> },
      { label: "JavaScript", value: "javascript", icon: <Dot color="#2649c4" /> },
      { label: "SQL", value: "sql", icon: <Dot color="#2649c4" /> },
      { label: "HTML/CSS", value: "html-css", icon: <Dot color="#2649c4" /> },
    ],
  },
  {
    id: "agentic-ai",
    label: "Agentic AI",
    sublabel: "5 tools",
    folderColor: "#b94c33",
    frontColor: "#df6649",
    labelColor: "#17181c",
    items: [
      { label: "LangGraph", value: "langgraph", icon: <Dot color="#df6649" /> },
      { label: "LangChain", value: "langchain", icon: <Dot color="#df6649" /> },
      { label: "Pydantic", value: "pydantic", icon: <Dot color="#df6649" /> },
      { label: "RAG", value: "rag", icon: <Dot color="#df6649" /> },
      { label: "LangSmith", value: "langsmith", icon: <Dot color="#df6649" /> },
    ],
  },
  {
    id: "llms-ml",
    label: "LLMs & ML",
    sublabel: "5 tools",
    folderColor: "#c69d2c",
    frontColor: "#ebbf47",
    labelColor: "#17181c",
    items: [
      { label: "Gemini API", value: "gemini-api", icon: <Dot color="#ebbf47" /> },
      { label: "OpenAI API", value: "openai-api", icon: <Dot color="#ebbf47" /> },
      { label: "Groq", value: "groq", icon: <Dot color="#ebbf47" /> },
      { label: "Random Forest", value: "random-forest", icon: <Dot color="#ebbf47" /> },
      { label: "OCR", value: "ocr", icon: <Dot color="#ebbf47" /> },
    ],
  },
  {
    id: "backend-apis",
    label: "Backend & APIs",
    sublabel: "7 tools",
    folderColor: "#328564",
    frontColor: "#47ab83",
    labelColor: "#17181c",
    items: [
      { label: "FastAPI", value: "fastapi", icon: <Dot color="#47ab83" /> },
      { label: "Node.js", value: "nodejs", icon: <Dot color="#47ab83" /> },
      { label: "Uvicorn", value: "uvicorn", icon: <Dot color="#47ab83" /> },
      { label: "REST APIs", value: "rest-apis", icon: <Dot color="#47ab83" /> },
      { label: "WebSockets", value: "websockets", icon: <Dot color="#47ab83" /> },
      { label: "FCM", value: "fcm", icon: <Dot color="#47ab83" /> },
      { label: "Asyncio", value: "asyncio", icon: <Dot color="#47ab83" /> },
    ],
  },
  {
    id: "databases-vectors",
    label: "Databases & Vectors",
    sublabel: "6 tools",
    folderColor: "#463b91",
    frontColor: "#5f52b8",
    labelColor: "#f6f5f0",
    items: [
      { label: "PostgreSQL", value: "postgresql", icon: <Dot color="#5f52b8" /> },
      { label: "SQLAlchemy", value: "sqlalchemy", icon: <Dot color="#5f52b8" /> },
      { label: "SQLite", value: "sqlite", icon: <Dot color="#5f52b8" /> },
      { label: "Firestore", value: "firestore", icon: <Dot color="#5f52b8" /> },
      { label: "FAISS", value: "faiss", icon: <Dot color="#5f52b8" /> },
      { label: "ChromaDB", value: "chromadb", icon: <Dot color="#5f52b8" /> },
    ],
  },
  {
    id: "cloud-systems",
    label: "Cloud & Systems",
    sublabel: "7 tools",
    folderColor: "#8c2c4d",
    frontColor: "#b33d65",
    labelColor: "#f6f5f0",
    items: [
      { label: "Docker", value: "docker", icon: <Dot color="#b33d65" /> },
      { label: "GitHub Actions", value: "github-actions", icon: <Dot color="#b33d65" /> },
      { label: "AWS (EC2, ECR)", value: "aws", icon: <Dot color="#b33d65" /> },
      { label: "Git", value: "git", icon: <Dot color="#b33d65" /> },
      { label: "System Design", value: "system-design", icon: <Dot color="#b33d65" /> },
      { label: "Caching", value: "caching", icon: <Dot color="#b33d65" /> },
      { label: "Queues", value: "queues", icon: <Dot color="#b33d65" /> },
    ],
  },
];

export function TechStackSection() {
  return (
    <section
      id="stack"
      className="relative flex w-full flex-col items-center justify-center overflow-x-clip border-t border-[var(--line)] bg-[var(--background)] px-6 py-24 sm:px-20 lg:px-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-2 text-center"
      >
        <h2 className="text-balance text-3xl font-semibold tracking-[-0.03em] text-[var(--foreground)] sm:text-4xl">
          Technical stack
        </h2>
        <p className="text-sm text-[var(--muted)]">
          Hover or click a folder to open and drag the tools.
        </p>
      </motion.div>

      <div className="mx-auto grid w-full max-w-5xl grid-cols-1 justify-items-center gap-y-44 pt-36 pb-10 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-48 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-52 lg:pt-40">
        {STACK_FOLDERS.map((folder, index) => (
          <motion.div
            key={folder.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.32,
              delay: (index % 3) * 0.04,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative flex justify-center transition-transform duration-200 hover:z-20 hover:-translate-y-1 focus-within:z-20"
          >
            <FolderFloat
              label={folder.label}
              sublabel={folder.sublabel}
              items={folder.items}
              folderColor={folder.folderColor}
              frontColor={folder.frontColor}
              paperColor="#f6f5f0"
              itemColor="#ffffff"
              itemTextColor="#17181c"
              labelColor={folder.labelColor}
              drift={0}
              bounce={0.1}
              openDuration={360}
              stagger={28}
              width={220}
              height={152}
              spread={165}
              lift={30}
              tilt={4}
              trigger="hover"
              closeOnSelect={false}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
