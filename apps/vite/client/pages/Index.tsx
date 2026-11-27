import { useCallback, useRef, useState } from "react"
import { SiteNav } from "../components/SiteNav"
import { Hero } from "../components/Hero"
import { VideoSection } from "../components/VideoSection"
import { VideoAtmosphere } from "../components/VideoAtmosphere"
import { MotionSection } from "../components/MotionSection"
import { GraphicSection } from "../components/GraphicSection"
import { ContactFooter } from "../components/ContactFooter"
import { ProjectProvider } from "../components/ProjectContext"
import { GlitchCursorTrail } from "../components/GlitchCursorTrail"
import { VintageCursor } from "../components/VintageCursor"
import { CrtOverlay } from "../components/CrtOverlay"
import { PortfolioLoader } from "../components/PortfolioLoader"
import "../portfolio.css"

export default function Index() {
  const [loading, setLoading] = useState(true)
  const content = useRef<HTMLElement>(null)
  const reveal = useCallback(() => {
    setLoading(false)
    requestAnimationFrame(() => content.current?.focus({ preventScroll: true }))
  }, [])

  return (
    <ProjectProvider>
    <VintageCursor />
    <GlitchCursorTrail />
    <CrtOverlay />
    {loading && <PortfolioLoader onReady={reveal} />}
    <main ref={content} tabIndex={-1} aria-hidden={loading || undefined} data-oid="2b8a8dd2a5" {...(loading ? { inert: "" } : {})} className="sol-portfolio relative isolate min-h-screen bg-background text-foreground outline-none" data-oid-component="2b8a8dd2a5" data-oid-attr-dynamic="placeholder">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10" data-oid="06c4110718">
        <VideoAtmosphere />
        <div className="pointer-events-none absolute inset-0 bg-background/90" data-oid="cdc8a78dc1" />
      </div>
      <SiteNav />
      <Hero />
      <VideoSection />
      <MotionSection />
      <GraphicSection />
      <ContactFooter />
    </main>
    </ProjectProvider>
  )
}
