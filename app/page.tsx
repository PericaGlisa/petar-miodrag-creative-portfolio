import ProfileCard from "@/components/profile-card"
import AboutSection from "@/components/about-section"
import ExperienceSection from "@/components/experience-section"
import EducationSection from "@/components/education-section"
import SkillsSection from "@/components/skills-section"
import ProjectsSection from "@/components/projects-section"
import LanguageSkillsSection from "@/components/language-skills-section"
import ParticleBackground from "@/components/particle-background"
import SocialLinks from "@/components/social-links"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 to-slate-900 text-white overflow-hidden">
      <ParticleBackground />

      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Sidebar - stacks on mobile, side by side on desktop */}
          <div className="lg:col-span-4 lg:sticky lg:top-8 lg:self-start space-y-4 sm:space-y-6">
            <ProfileCard />
            <SocialLinks />
          </div>

          {/* Main content */}
          <div className="lg:col-span-8 space-y-12 sm:space-y-16">
            <AboutSection />
            <ProjectsSection />
            <ExperienceSection />
            <EducationSection />
            <LanguageSkillsSection />
            <SkillsSection />
          </div>
        </div>
      </div>
    </main>
  )
}
