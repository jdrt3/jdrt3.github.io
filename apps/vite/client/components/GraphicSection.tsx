import { ArrowLeft, ArrowRight, ArrowUpRight, PenTool } from "lucide-react"
import { SunMark } from "./SunMark"
import { useProject } from "./ProjectContext"
import { useProjectCarousel } from "./useProjectCarousel"

export function GraphicSection() {
  const openProject = useProject()
  const carousel = useProjectCarousel()

  return (
    <section id="graphic" className="scroll-mt-ds-2xl bg-foreground py-ds-2xl text-accent lg:py-ds-3xl" data-oid="2c7e73530c" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto max-w-[1920px] px-ds-lg md:px-ds-2xl" data-oid="cc69bb3544">
        <div className="flex items-center justify-between border-t border-accent/30 pt-ds-md" data-oid="540c572380">
          <p className="type-label uppercase" data-oid="2ca0fd050b">03 / The identity</p>
          <PenTool className="size-5" aria-hidden="true" data-oid="638615f566" />
        </div>
        <div className="mt-ds-xl grid items-end gap-ds-lg lg:grid-cols-12" data-oid="36a10a9075">
          <h2 className="type-heading sm:font-display sm:text-display sm:font-extrabold lg:col-span-8" data-oid="e30788d5a7">Graphic design.</h2>
          <p className="type-body max-w-md text-accent/75 lg:col-span-4" data-oid="90714a8796">Clarity with character. Identities, print and visual systems that know who they are—and aren't afraid to show it.</p>
        </div>

        <div className="mt-ds-xl flex items-center justify-between gap-ds-md" data-oid="ae5f721409">
          <p className="type-caption uppercase text-accent/75" data-oid="fcb0335618">03 projects / Scroll to explore</p>
          <div className="flex gap-ds-sm" data-oid="86da7be728">
            <button type="button" aria-label="Previous graphic design projects" aria-controls="graphic-projects" disabled={!carousel.canGoBack} onClick={() => carousel.move(-1)} className="ds-button ds-button-secondary size-12 shrink-0 rounded-full border-accent/40 bg-transparent p-ds-sm text-accent hover:border-accent hover:bg-accent hover:text-foreground focus-visible:outline-accent" data-oid="e31061f2a8"><ArrowLeft className="size-5" aria-hidden="true" data-oid="11f0827221" /></button>
            <button type="button" aria-label="Next graphic design projects" aria-controls="graphic-projects" disabled={!carousel.canGoForward} onClick={() => carousel.move(1)} className="ds-button ds-button-secondary size-12 shrink-0 rounded-full border-accent/40 bg-transparent p-ds-sm text-accent hover:border-accent hover:bg-accent hover:text-foreground focus-visible:outline-accent" data-oid="bba4c94674"><ArrowRight className="size-5" aria-hidden="true" data-oid="a45201b683" /></button>
          </div>
        </div>
        <div id="graphic-projects" ref={carousel.trackRef} onScroll={carousel.onScroll} onKeyDown={carousel.onKeyDown} tabIndex={0} role="region" aria-roledescription="carousel" aria-label="Graphic design projects. Scroll horizontally or use the left and right arrow keys." className="sol-project-carousel mt-ds-lg flex snap-x snap-mandatory items-start gap-ds-lg overflow-x-auto overscroll-x-contain py-ds-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" data-oid="0bb9905c39">
          <article className="min-w-0 shrink-0 basis-[86%] snap-start md:basis-[45%]" data-oid="bd0d856cd7">
            <button type="button" aria-label="View Less but Louder project" onClick={() => openProject({ title: "Less, but Louder", discipline: "Graphic design", format: "Poster series / Print + digital", description: "A self-initiated poster concept exploring how much can be said with just one color, strong type and a little negative space. Designed to be seen, and remembered." })} className="group relative flex aspect-[4/5] w-full cursor-pointer items-center justify-center overflow-hidden bg-accent p-ds-xl text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" data-oid="32b60fa659">
              <span className="pointer-events-none absolute inset-ds-lg border border-foreground/25" data-oid="4b91eec3c5" />
              <span className="type-caption absolute left-ds-lg top-ds-lg bg-accent px-ds-sm uppercase" data-oid="9353424ec6">An independent poster study</span>
              <span className="relative flex h-4/5 w-4/5 -rotate-6 flex-col justify-between bg-foreground p-ds-lg text-left text-accent shadow-xl transition-transform duration-500 group-hover:rotate-0" data-oid="8a9d97b89a">
                <span className="type-caption flex justify-between uppercase" data-oid="dc710c2cc2"><span data-oid="f01f61d494">Less is more.</span><ArrowUpRight className="size-4" data-oid="410c89cafd" /></span>
                <span className="type-heading block uppercase" data-oid="b082ef4e8e">Less,<br data-oid="a2179957cc" />but<br data-oid="dc4b655708" />louder.</span>
                <span className="flex items-end justify-between gap-ds-sm" data-oid="ea60734a62"><SunMark className="size-12 shrink-0" /><span className="type-caption text-right uppercase" data-oid="085c6d7739">A little less noise.<br data-oid="936e900e3c" />A lot more meaning.</span></span>
              </span>
              <span className="type-caption absolute bottom-ds-md left-ds-lg uppercase" data-oid="d56f6d599b">Form / Feeling / Function</span>
            </button>
            <div className="mt-ds-lg flex items-start justify-between gap-ds-md" data-oid="0aa20e58d8">
              <div data-oid="98222e235c"><h3 className="type-heading" data-oid="4e97f0f242">Less, but Louder</h3><p className="type-caption mt-ds-sm uppercase text-accent/65" data-oid="aeb6ebd90b">Poster series · Concept</p></div>
              <span className="type-caption pt-ds-sm" data-oid="d86a4b3a70">G—01</span>
            </div>
          </article>

          <article className="min-w-0 shrink-0 basis-[86%] snap-start md:basis-[45%]" data-oid="c59c9451e1">
            <button type="button" aria-label="View Sol Studio project" onClick={() => openProject({ title: "Sol Studio", discipline: "Graphic design", format: "Visual identity / Stationery", description: "A fresh identity for an independent creative practice. An expressive sun, a confident wordmark and a simple blue-and-white palette come together in a flexible, personality-filled system." })} className="group relative flex aspect-[4/5] w-full cursor-pointer items-center justify-center overflow-hidden bg-accent/10 p-ds-lg text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" data-oid="f6c6fd86b9">
              <span className="type-caption absolute left-ds-lg top-ds-lg uppercase" data-oid="2a6fd0e5b4">Good things start here.</span>
              <span className="pointer-events-none absolute bottom-1/4 left-ds-lg flex h-2/5 w-3/4 -rotate-12 items-center justify-center border border-accent/20 bg-foreground shadow-lg" data-oid="2614419ddb"><SunMark className="w-2/5" /></span>
              <span className="relative flex aspect-[5/3] w-4/5 rotate-12 flex-col justify-between bg-accent p-ds-lg text-left text-foreground shadow-xl transition-transform duration-500 group-hover:rotate-6" data-oid="a04ada6818">
                <span className="flex items-center justify-between" data-oid="610f5901d2"><span className="type-heading" data-oid="d29a5b8c57">sol.</span><SunMark className="size-8" /></span>
                <span className="type-caption uppercase" data-oid="c061afbb1d">Independent mind.<br data-oid="ba2e0d62a7" />Bright ideas.</span>
              </span>
              <span className="type-caption absolute bottom-ds-lg left-ds-lg uppercase" data-oid="3f093e4421">One color. Endless possibilities.</span>
              <span className="absolute bottom-ds-lg right-ds-lg flex size-10 items-center justify-center rounded-full border border-accent/30" data-oid="7d64b68ed1"><ArrowUpRight className="size-5" data-oid="b4320cf876" /></span>
            </button>
            <div className="mt-ds-lg flex items-start justify-between gap-ds-md" data-oid="2445dff9be">
              <div data-oid="aaef0fc5cd"><h3 className="type-heading" data-oid="913c6f0adc">Sol Studio</h3><p className="type-caption mt-ds-sm uppercase text-accent/65" data-oid="3d08896a81">Visual identity · Concept</p></div>
              <span className="type-caption pt-ds-sm" data-oid="0bd2f28bae">G—02</span>
            </div>
          </article>

          <article className="min-w-0 shrink-0 basis-[86%] snap-start md:basis-[45%]" data-oid="c9818b7d54">
            <button type="button" aria-label="View Good Form project" onClick={() => openProject({ title: "Good Form", discipline: "Graphic design", format: "Type study / Editorial system", description: "An editorial concept built around expressive letterforms and a disciplined grid. A study in the balance between playful personality and effortless readability." })} className="group relative flex aspect-[4/5] w-full cursor-pointer flex-col justify-between overflow-hidden border border-accent/30 bg-foreground p-ds-lg text-left text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" data-oid="c9878c5637">
              <span className="type-caption flex w-full justify-between uppercase" data-oid="927b4d2a3a"><span data-oid="a30787a87c">Good Form</span><span data-oid="db6c1627fc">Type study / 03</span></span>
              <span className="relative flex w-full flex-1 items-center justify-center border-b border-accent/20" data-oid="8ca0fd8a5b">
                <span className="pointer-events-none absolute inset-y-ds-xl left-1/4 border-l border-dashed border-accent/20" data-oid="403e3605c1" />
                <span className="pointer-events-none absolute inset-y-ds-xl right-1/4 border-l border-dashed border-accent/20" data-oid="80d9ef912a" />
                <span className="type-display" data-oid="060f90c3a8">Aa</span>
              </span>
              <span className="type-heading block w-full border-b border-accent/20 py-ds-md" data-oid="59fe940d39">Bb Cc Dd Ee</span>
              <span className="type-caption block w-full py-ds-md uppercase" data-oid="61e972d45a">A—Z / 0—9 / !?&@</span>
              <span className="type-caption flex w-full items-center justify-between border-t border-accent/20 pt-ds-md uppercase" data-oid="dc17a69f74"><span data-oid="6e6bb716b0">Character, by design.</span><ArrowUpRight className="size-5" data-oid="5852490d62" /></span>
            </button>
            <div className="mt-ds-lg flex items-start justify-between gap-ds-md" data-oid="e4dfcb6e5e">
              <div data-oid="61b2dde571"><h3 className="type-heading" data-oid="65afd76055">Good Form</h3><p className="type-caption mt-ds-sm uppercase text-accent/65" data-oid="d3646f6512">Typography · Editorial · Concept</p></div>
              <span className="type-caption pt-ds-sm" data-oid="c7ed4cc2a6">G—03</span>
            </div>
          </article>
        </div>
        <div className="mt-ds-2xl flex flex-wrap items-center justify-between gap-ds-md border-t border-accent/25 pt-ds-lg" data-oid="ee1e35afc6">
          <p className="type-caption uppercase text-accent/70" data-oid="a84a3c88b9">A recognizable feeling. Not just a recognizable logo.</p>
          <p className="type-caption uppercase" data-oid="0b2dd09eca">Illustrator / Photoshop / InDesign</p>
        </div>
      </div>
    </section>
  )
}
