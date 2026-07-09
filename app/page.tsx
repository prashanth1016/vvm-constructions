import HeroSection from "@/components/sections/home/HeroSection";
import IntroSection from "@/components/sections/home/IntroSection";
import ExcellenceSection from "@/components/sections/home/ExcellenceSection";
import VisionSection from "@/components/sections/home/VisionSection";
import ProjectsShowcase from "@/components/sections/home/ProjectsShowcase";
import ProcessTimeline from "@/components/sections/home/ProcessTimeline";
import StatsSection from "@/components/sections/home/StatsSection";
import TestimonialsSection from "@/components/sections/home/TestimonialsSection";
import CTASection from "@/components/sections/home/CTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <ExcellenceSection />
      <VisionSection />
      <ProjectsShowcase />
      <ProcessTimeline />
      <StatsSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
