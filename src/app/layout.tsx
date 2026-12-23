import type { Metadata } from "next";
import { CommandPalette } from "@/components/command-palette";
import "./globals.css";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Personal portfolio template.",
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
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="antialiased selection:bg-[#3d8bff]/25 selection:text-inherit">
        {children}
        <CommandPalette />
      </body>
    </html>
  );
}
