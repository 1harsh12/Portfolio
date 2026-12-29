import type { Metadata, Viewport } from "next";
import { CommandPalette } from "@/components/command-palette";
import { StatusToastHost } from "@/components/ui/status-toast";
import "./globals.css";

export const metadata: Metadata = {
  title: "Harsh Kumar Chaurasia — Backend & Agentic AI Engineer",
  description:
    "Backend and Agentic AI Engineer specializing in Python, FastAPI, Go, and multi-agent LLM systems.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f5f0" },
    { media: "(prefers-color-scheme: dark)", color: "#14151a" },
  ],
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("portfolio_theme");var isDark=t!=="light";document.documentElement.classList.toggle("dark",isDark);document.documentElement.style.colorScheme=isDark?"dark":"light";}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://cdn.prod.website-files.com" crossOrigin="" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Schibsted+Grotesk:wght@400;500;600;700;800&display=swap"
        />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="antialiased selection:bg-[#2649c4]/20 selection:text-inherit dark:selection:bg-[#6d8df5]/30">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-[#2649c4] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white focus:outline-none focus:ring-2 focus:ring-[#17181c] dark:focus:bg-[#6d8df5] dark:focus:text-[#14151a] dark:focus:ring-[#f3f2ed]"
        >
          Skip to main content
        </a>
        {children}
        <CommandPalette />
        <StatusToastHost />
      </body>
    </html>
  );
}
