"use client";

import { useEffect, useState } from "react";
import { ProgramId } from "@/config/siteConfig";
import { captureLeadSource } from "@/lib/analytics";
import { AnnouncementBar } from "./AnnouncementBar";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { ScholarshipExamSection } from "./ScholarshipExamSection";
import { AllianceSection } from "./AllianceSection";
import { SnowfallOverlay, WalkingSanta } from "./ChristmasDecor";
import { ProgramsSection } from "./ProgramsSection";
import { WhyFloresSection } from "./WhyFloresSection";
import { IngresantesSection } from "./IngresantesSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { SedesSection } from "./SedesSection";
import { RegistrationForm } from "./RegistrationForm";
import { FaqSection } from "./FaqSection";
import { FinalCtaFooter } from "./FinalCtaFooter";
import { ProgramQuizModal } from "./ProgramQuizModal";
import { FloatingExtras } from "./FloatingExtras";

export function LandingPageClient() {
  const [selectedProgram, setSelectedProgram] = useState<ProgramId | null>(
    null
  );
  const [quizOpen, setQuizOpen] = useState(false);

  useEffect(() => {
    captureLeadSource();
  }, []);

  const handleSelectProgramAndScroll = (programId: ProgramId) => {
    setSelectedProgram(programId);
    const el = document.getElementById("inscripcion");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SnowfallOverlay />
      <WalkingSanta />
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <ScholarshipExamSection />
        <AllianceSection />
        <ProgramsSection
          onSelectProgram={handleSelectProgramAndScroll}
          onOpenQuiz={() => setQuizOpen(true)}
        />
        <WhyFloresSection />
        <IngresantesSection />
        <TestimonialsSection />
        <SedesSection />
        <RegistrationForm externalProgram={selectedProgram} />
        <FaqSection />
      </main>

      <FinalCtaFooter />

      <ProgramQuizModal
        open={quizOpen}
        onClose={() => setQuizOpen(false)}
        onRecommend={handleSelectProgramAndScroll}
      />

      <FloatingExtras />
    </div>
  );
}
