import { SiteNav } from "../components/SiteNav"
import { Hero } from "../components/Hero"
import { VideoSection } from "../components/VideoSection"
import { MotionSection } from "../components/MotionSection"
import { GraphicSection } from "../components/GraphicSection"
import { ContactFooter } from "../components/ContactFooter"
import { AboutSection } from "../components/AboutSection"
import { ProjectProvider } from "../components/ProjectContext"
import "../portfolio.css"

export default function Index() {
  return (
    <ProjectProvider>
    <main className="sol-portfolio min-h-screen bg-background text-foreground" data-oid="2b8a8dd2a5">
      <SiteNav />
      <Hero />
      <VideoSection />
      <MotionSection />
      <GraphicSection />
      <AboutSection />
      <ContactFooter />
    </main>
    </ProjectProvider>
  )
}
