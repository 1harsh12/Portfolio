import { Navbar } from "@/components/navbar";
import { ParallaxIntro } from "@/components/parallax-intro";
import { HeroScrollDemo } from "@/components/hero-scroll-demo";
import { TechStackSection } from "@/components/tech-stack-section";
import { AskReiStrip } from "@/components/ask-rei-strip";
import { ProjectsSection } from "@/components/projects-section";
import { ArticlesSection } from "@/components/articles-section";
import { ContactSection } from "@/components/contact-section";
import { FooterSection } from "@/components/footer-section";

export default function Home() {
  return (
    <main id="main" className="min-h-screen">
      <Navbar />
      <ParallaxIntro />
      <HeroScrollDemo />
      <AskReiStrip />
      <TechStackSection />
      <ProjectsSection />
      <ArticlesSection />
      <ContactSection />
      <FooterSection />
    </main>
  );
}
