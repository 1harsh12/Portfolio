import { Navbar } from "@/components/navbar";
import { HeroScrollDemo } from "@/components/hero-scroll-demo";
import { AboutIdSection } from "@/components/about-id-section";
import { TechStackSection } from "@/components/tech-stack-section";
import { ProjectsSection } from "@/components/projects-section";
import { ContactSection } from "@/components/contact-section";
import { FooterSection } from "@/components/footer-section";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroScrollDemo />
      <AboutIdSection />
      <TechStackSection />
      <ProjectsSection />
      <ContactSection />
      <FooterSection />
    </main>
  );
}
