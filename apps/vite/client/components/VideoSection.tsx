import { ArrowLeft, ArrowRight, ArrowUpRight, Film } from "lucide-react"
import { assetPath } from "../lib/assetPath"
import { useProject } from "./ProjectContext"
import { useProjectCarousel } from "./useProjectCarousel"
import { VerticalReelsCarousel } from "./VerticalReelsCarousel"

export function VideoSection() {
  const openProject = useProject()
  const carousel = useProjectCarousel()

  return (
    <section id="video" className="scroll-mt-ds-2xl bg-foreground py-ds-2xl text-accent lg:py-ds-3xl" data-oid="fb968237ac" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto max-w-[1920px] px-ds-lg md:px-ds-2xl" data-oid="a4b8b6f072">
        <div className="flex items-center justify-between border-t border-accent/30 pt-ds-md" data-oid="5130c96065">
          <p className="type-label uppercase" data-oid="1294ed013d">01 / The cut</p>
          <Film className="size-5" aria-hidden="true" data-oid="0b27c34e42" />
        </div>
        <div className="mt-ds-xl grid items-end gap-ds-lg lg:grid-cols-12" data-oid="c1a66d7490">
          <h2 className="type-heading sm:font-display sm:text-display sm:font-extrabold lg:col-span-8" data-oid="72f13c0b29">Video editing.</h2>
          <p className="type-body max-w-md text-accent/75 lg:col-span-4" data-oid="216314dd05">Finding the feeling between the frames. Films with rhythm, stories with purpose, and cuts that stay with you.</p>
        </div>

        <div className="mt-ds-xl flex items-center justify-between gap-ds-md" data-oid="efc92a00c0">
          <p className="type-caption uppercase text-accent/75" data-oid="69a1ad1ecf">03 projects / Scroll to explore</p>
          <div className="flex gap-ds-sm" data-oid="b110cb2ea9">
            <button type="button" aria-label="Previous video editing projects" aria-controls="video-projects" disabled={!carousel.canGoBack} onClick={() => carousel.move(-1)} className="ds-button ds-button-secondary size-12 shrink-0 rounded-full border-accent/40 bg-transparent p-ds-sm text-accent hover:border-accent hover:bg-accent hover:text-foreground focus-visible:outline-accent" data-oid="418435c4f3"><ArrowLeft className="size-5" aria-hidden="true" data-oid="ddc484e7e9" /></button>
            <button type="button" aria-label="Next video editing projects" aria-controls="video-projects" disabled={!carousel.canGoForward} onClick={() => carousel.move(1)} className="ds-button ds-button-secondary size-12 shrink-0 rounded-full border-accent/40 bg-transparent p-ds-sm text-accent hover:border-accent hover:bg-accent hover:text-foreground focus-visible:outline-accent" data-oid="b27aeef253"><ArrowRight className="size-5" aria-hidden="true" data-oid="472d05630f" /></button>
          </div>
        </div>
        <div id="video-projects" ref={carousel.trackRef} onScroll={carousel.onScroll} onKeyDown={carousel.onKeyDown} tabIndex={0} role="region" aria-roledescription="carousel" aria-label="Video editing projects. Scroll horizontally or use the left and right arrow keys." className="sol-project-carousel mt-ds-lg flex snap-x snap-mandatory items-start gap-ds-lg overflow-x-auto overscroll-x-contain py-ds-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" data-oid="3964f1076b">
          <article className="min-w-0 shrink-0 basis-[86%] snap-start md:basis-[45%]" data-oid="5bdcc01631">
            <button type="button" aria-label="View Coastlines project" onClick={() => openProject({ title: "Coastlines", discipline: "Video editing", format: "Short film / 16:9", description: "A quiet study of the people who live by the water. An editorial concept built around natural sound, patient pacing and the pull of the ocean." })} className="group relative isolate block aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-[calc(var(--radius-xl)*4)] bg-accent text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" data-oid="f35cbc2ad0">
              <img src={assetPath("mercury-stock/adobe-stock-1124838761-929d11539077.jpg")} alt="Surfer carrying a board along a misty beach" className="h-full w-full object-cover grayscale mix-blend-screen transition-transform duration-500 group-hover:scale-105" onError={(event) => { event.currentTarget.hidden = true }} data-oid="5449149e20" />
              <span className="type-caption absolute left-ds-lg top-ds-lg border border-foreground/60 bg-accent/50 px-ds-sm py-ds-xs uppercase" data-oid="105913f5e0">Short film / Concept</span>
              <span className="type-caption absolute bottom-ds-lg left-ds-lg bg-accent/50 px-ds-sm py-ds-xs uppercase" data-oid="b42ff901ae">An ocean story</span>
              <span className="absolute bottom-ds-lg right-ds-lg flex size-10 items-center justify-center rounded-full bg-foreground text-accent transition-transform group-hover:-translate-y-1" data-oid="b896ca4795"><ArrowUpRight className="size-5" data-oid="a6a9c7b437" /></span>
            </button>
            <div className="mt-ds-lg flex items-start justify-between gap-ds-md" data-oid="0692d19728">
              <div data-oid="9ac12aa833"><h3 className="type-heading" data-oid="d121e743f6">Coastlines</h3><p className="type-caption mt-ds-sm uppercase text-accent/65" data-oid="b566a366e3">Editing · Sound design · Color</p></div>
              <span className="type-caption pt-ds-sm" data-oid="27ddb46f4a">V—01</span>
            </div>
          </article>

          <article className="min-w-0 shrink-0 basis-[86%] snap-start md:basis-[45%]" data-oid="622eab2c0d">
            <button type="button" aria-label="View The Long Way Home project" onClick={() => openProject({ title: "The Long Way Home", discipline: "Video editing", format: "Travel film / 16:9", description: "An open-road travel concept told through sweeping landscapes and small, human moments. A rhythmic edit that makes the journey feel as meaningful as the destination." })} className="group relative isolate block aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-[calc(var(--radius-xl)*4)] bg-accent text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" data-oid="df703b7350">
              <img src={assetPath("mercury-stock/adobe-stock-309551541-4a30ff67909f.jpg")} alt="A winding mountain road through the Dolomites" className="h-full w-full object-cover grayscale mix-blend-screen transition-transform duration-500 group-hover:scale-105" onError={(event) => { event.currentTarget.hidden = true }} data-oid="9052e6a3e3" />
              <span className="type-caption absolute left-ds-lg top-ds-lg border border-foreground/60 bg-accent/50 px-ds-sm py-ds-xs uppercase" data-oid="f5be9e9a3d">Travel / Concept</span>
              <span className="absolute bottom-ds-lg right-ds-lg flex size-10 items-center justify-center rounded-full bg-foreground text-accent transition-transform group-hover:-translate-y-1" data-oid="1c85a79e02"><ArrowUpRight className="size-5" data-oid="c4a80c949a" /></span>
            </button>
            <div className="mt-ds-lg flex items-start justify-between gap-ds-sm" data-oid="bbdb26d599">
              <div data-oid="1386bd26de"><h3 className="type-heading" data-oid="238f0dce70">The Long<br className="hidden lg:block" data-oid="dc41f2d553" /> Way Home</h3><p className="type-caption mt-ds-sm uppercase text-accent/65" data-oid="8195bac8eb">Editing · Color grading</p></div>
              <span className="type-caption shrink-0 pt-ds-sm" data-oid="51448ef793">V—02</span>
            </div>
          </article>

          <article className="min-w-0 shrink-0 basis-[86%] snap-start md:basis-[45%]" data-oid="bfe49a584c">
            <button type="button" aria-label="View City in Blue project" onClick={() => openProject({ title: "City in Blue", discipline: "Video editing", format: "Brand film / 16:9 + 9:16", description: "A visual love letter to urban geometry. This brand-film concept pairs architectural detail with precise cuts, layered sound and an unmistakably blue point of view." })} className="group relative isolate block aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-[calc(var(--radius-xl)*4)] bg-accent text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" data-oid="bcc8991a25">
              <img src={assetPath("mercury-stock/adobe-stock-266747790-efcc491ac1ef.jpg")} alt="Sculptural lines of a contemporary office building" className="h-full w-full object-cover grayscale mix-blend-screen transition-transform duration-500 group-hover:scale-105" onError={(event) => { event.currentTarget.hidden = true }} data-oid="8fdd70f68d" />
              <span className="type-caption absolute left-ds-lg top-ds-lg border border-foreground/60 bg-accent/50 px-ds-sm py-ds-xs uppercase" data-oid="a4d5eae063">Brand film / Concept</span>
              <span className="absolute bottom-ds-lg right-ds-lg flex size-10 items-center justify-center rounded-full bg-foreground text-accent transition-transform group-hover:-translate-y-1" data-oid="070a4b55fc"><ArrowUpRight className="size-5" data-oid="77c61e1c4e" /></span>
            </button>
            <div className="mt-ds-lg flex items-start justify-between gap-ds-sm" data-oid="8ba0308c03">
              <div data-oid="920f6e3eab"><h3 className="type-heading" data-oid="7e2eb02303">City in Blue</h3><p className="type-caption mt-ds-sm uppercase text-accent/65" data-oid="856c10640b">Editing · Sound design</p></div>
              <span className="type-caption shrink-0 pt-ds-sm" data-oid="8d2adb05ea">V—03</span>
            </div>
          </article>
        </div>
        <VerticalReelsCarousel />
        <div className="mt-ds-2xl flex flex-wrap items-center justify-between gap-ds-md border-t border-accent/25 pt-ds-lg" data-oid="b0267db6ad">
          <p className="type-caption uppercase text-accent/70" data-oid="6e296765d0">A story is only as good as the way it feels.</p>
          <p className="type-caption uppercase" data-oid="67fffa7928">Premiere Pro / DaVinci Resolve</p>
        </div>
      </div>
    </section>
  )
}
