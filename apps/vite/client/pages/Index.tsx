import { SiteNav } from "../components/SiteNav"
import { Hero } from "../components/Hero"
import { VideoSection } from "../components/VideoSection"
import { MotionSection } from "../components/MotionSection"
import { GraphicSection } from "../components/GraphicSection"
import { ContactFooter } from "../components/ContactFooter"

export default function Index() {
  return (
    <main className="min-h-screen scroll-smooth bg-background text-foreground" data-oid="2b8a8dd2a5" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <SiteNav />
      <Hero />
      <VideoSection />
      <MotionSection />
      <GraphicSection />
      <ContactFooter />
    </main>
  )
}
