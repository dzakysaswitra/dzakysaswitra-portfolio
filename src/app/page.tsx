import { BackgroundField } from "@/components/background-field";
import { CommandPalette } from "@/components/command-palette";
import { ContentSheet } from "@/components/fx/content-sheet";
import { CustomCursor } from "@/components/fx/custom-cursor";
import { IntroParticles } from "@/components/fx/intro-particles";
import { SpotlightTracker } from "@/components/fx/spotlight-tracker";
import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/sections/hero-section";
import { FieldSignalsSection } from "@/components/sections/field-signals-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { QuantLabSection } from "@/components/sections/quant-lab-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { OrganizationsSection } from "@/components/sections/organizations-section";
import { AwardsSection } from "@/components/sections/awards-section";
import { EducationSkillsSection } from "@/components/sections/education-skills-section";
import { ContactFooter } from "@/components/sections/contact-footer";
import { IntroProvider } from "@/context/intro-context";
import { ProjectModalProvider } from "@/context/project-modal-context";
import { MotionPreferences } from "@/components/fx/motion-preferences";

export default function HomePage() {
  return (
    <MotionPreferences>
      <IntroProvider intro>
        <ProjectModalProvider>
          <div className="relative min-h-screen bg-[#070b14]">
            <BackgroundField />
            <IntroParticles />
            <CommandPalette />
            <CustomCursor />
            <SpotlightTracker />
            <Navbar />
            <main>
              <HeroSection />
              <ContentSheet>
                <FieldSignalsSection />
                <ProjectsSection />
                <QuantLabSection />
                <ExperienceSection />
                <OrganizationsSection />
                <AwardsSection />
                <EducationSkillsSection />
              </ContentSheet>
            </main>
            <ContactFooter />
          </div>
        </ProjectModalProvider>
      </IntroProvider>
    </MotionPreferences>
  );
}
