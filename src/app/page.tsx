import Header from "@/components/landing/Header";
import HeroSection from "@/components/landing/HeroSection";
import ProblemSolutionSection from "@/components/landing/ProblemSolutionSection";
import TechnologySection from "@/components/landing/TechnologySection";
import StatusIndicatorSection from "@/components/landing/StatusIndicatorSection";
import LivingWallSection from "@/components/landing/LivingWallSection";
import ContactSection from "@/components/landing/ContactSection";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <ProblemSolutionSection />
        <TechnologySection />
        <StatusIndicatorSection />
        <LivingWallSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
