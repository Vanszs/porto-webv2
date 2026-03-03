import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WorkSection from "@/components/WorkSection";
import ExperienceSection from "@/components/ExperienceSection";
import StackSection from "@/components/StackSection";
import EducationSection from "@/components/EducationSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen">
      {/* Background structural grid lines */}
      <div className="fixed inset-0 grid-guide opacity-10 pointer-events-none z-0 max-w-[1320px] mx-auto border-x border-divider" />

      <Navbar />

      <main className="relative z-10 max-w-[1320px] mx-auto px-6 pb-32">
        <HeroSection />
        <WorkSection />
        <ExperienceSection />
        <StackSection />
        <EducationSection />
      </main>

      <Footer />
    </div>
  );
}
