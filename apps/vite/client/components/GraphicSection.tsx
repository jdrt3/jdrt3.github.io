import { ArrowUpRight, PenTool, Plus } from "lucide-react"
import { SunMark } from "./SunMark"
import { useProject } from "./ProjectContext"
import { GraphicProjectPreview } from "./GraphicProjectPreview"

export function GraphicSection() {
  const openProject = useProject()

  return (
    <section id="graphic" className="scroll-mt-ds-2xl bg-foreground py-ds-2xl text-accent lg:py-ds-3xl" data-oid="7862283366" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto max-w-[1920px] px-ds-lg md:px-ds-2xl" data-oid="8e2be306c1">
        <div className="flex items-center justify-between border-t border-accent/30 pt-ds-md" data-oid="63b5e6840f">
          <p className="type-label uppercase" data-oid="638615f566">03 / The identity</p>
          <PenTool className="size-5" aria-hidden="true" data-oid="b4723c4504" />
        </div>
        <div className="mt-ds-xl grid items-end gap-ds-lg lg:grid-cols-12" data-oid="ecaaeee253">
          <h2 className="type-heading sm:font-display sm:text-display sm:font-extrabold lg:col-span-8" data-oid="90714a8796">Graphic design.</h2>
          <p className="type-body max-w-md text-accent/75 lg:col-span-4" data-oid="ffead58711">Clarity with character. Identities, print and visual systems that know who they are—and aren't afraid to show it.</p>
        </div>

        <div className="mt-ds-xl flex flex-wrap items-center justify-between gap-ds-md" data-oid="604d502185">
          <p className="type-caption uppercase text-accent/75" data-oid="e4127fc163">03 projects / A collection of character</p>
          <p className="type-caption flex items-center gap-ds-sm uppercase" data-oid="fcb0335618"><Plus className="size-4" aria-hidden="true" data-oid="47d7151b86" /> Click a frame to take a closer look</p>
        </div>

        <div className="mt-ds-lg grid grid-cols-1 gap-ds-md lg:grid-cols-12 lg:grid-rows-2" aria-label="Graphic design project collage" data-oid="d8e3d553dc">
          <button
            type="button"
            aria-label="View Less, but Louder poster design and description"
            aria-haspopup="dialog"
            onClick={() => openProject({ title: "Less, but Louder", discipline: "Graphic design", format: "Poster series / Print + digital", description: "A self-initiated poster concept exploring how much can be said with just one color, strong type and a little negative space. Oversized lettering, an offset composition and a single sun motif turn a simple message into a statement. Designed to be seen, and remembered.", preview: <GraphicProjectPreview design="poster" /> })}
            className="ds-button ds-button-secondary group relative flex w-full flex-col overflow-hidden rounded-md border-accent bg-accent p-0 whitespace-normal text-foreground hover:translate-y-0 hover:border-accent hover:bg-accent hover:text-foreground focus-visible:outline-accent lg:col-span-5 lg:row-span-2" data-oid="10ed54669c"
          >
            <span className="flex w-full items-center justify-between gap-ds-md px-ds-lg pt-ds-lg" data-oid="e34efddca1"><span className="type-caption uppercase" data-oid="33921bbb40">G—01 / Poster study</span><span className="flex size-9 items-center justify-center rounded-full border border-foreground/40 group-hover:bg-foreground group-hover:text-accent" data-oid="ff1649cf81"><ArrowUpRight className="size-4" aria-hidden="true" data-oid="5c9ace42c9" /></span></span>
            <span className="relative flex w-full min-w-0 flex-1 items-center justify-center p-ds-xl lg:p-ds-2xl" data-oid="e14b583fe6">
              <span className="pointer-events-none absolute inset-ds-lg border border-foreground/20" data-oid="5042da9668" />
              <span className="relative flex aspect-[3/4] w-4/5 max-w-sm -rotate-6 flex-col justify-between bg-foreground p-ds-lg text-left text-accent shadow-xl md:p-ds-xl" data-oid="56e99abba1">
                <span className="type-caption flex justify-between gap-ds-sm uppercase" data-oid="0530b553f2">Less is more.<ArrowUpRight className="size-4 shrink-0" aria-hidden="true" data-oid="2104f68374" /></span>
                <span className="type-heading block uppercase" data-oid="a3fc71b9d6">Less,<br data-oid="1910ae3299" />but<br data-oid="e73ab5440b" />louder.</span>
                <span className="flex items-end justify-between gap-ds-md" data-oid="f973b63363"><SunMark className="size-12 shrink-0" /><span className="type-caption text-right uppercase" data-oid="3eb3b90ef9">A little less noise.<br data-oid="db9ee21f3d" />A lot more meaning.</span></span>
              </span>
            </span>
            <span className="flex w-full flex-col items-start justify-between gap-ds-sm border-t border-foreground/25 p-ds-lg text-left sm:flex-row sm:items-end sm:gap-ds-md" data-oid="edf2835ce6"><span className="type-heading" data-oid="4c1899c99a">Less, but Louder</span><span className="type-caption shrink-0 uppercase" data-oid="8d4a5ee638">Print / Digital</span></span>
          </button>

          <button
            type="button"
            aria-label="View Sol Studio identity design and description"
            aria-haspopup="dialog"
            onClick={() => openProject({ title: "Sol Studio", discipline: "Graphic design", format: "Visual identity / Stationery", description: "A fresh identity for an independent creative practice. An expressive sun, a confident wordmark and a simple blue-and-white palette come together in a flexible, personality-filled system. From a business card to a studio signature, every touchpoint carries the same optimistic energy.", preview: <GraphicProjectPreview design="identity" /> })}
            className="ds-button ds-button-secondary group relative flex aspect-[5/4] w-full flex-col overflow-hidden rounded-md border-accent/20 bg-accent/10 p-0 whitespace-normal text-accent hover:translate-y-0 hover:border-accent hover:bg-accent/10 hover:text-accent focus-visible:outline-accent sm:aspect-[2/1] lg:col-span-7" data-oid="5e0f447938"
          >
            <span className="flex w-full items-center justify-between gap-ds-md px-ds-lg pt-ds-lg" data-oid="98943bd1d2"><span className="type-caption uppercase" data-oid="764368c920">G—02 / Visual identity</span><span className="flex size-9 items-center justify-center rounded-full border border-accent/40 group-hover:bg-accent group-hover:text-foreground" data-oid="96b5bd464a"><ArrowUpRight className="size-4" aria-hidden="true" data-oid="558ca72a35" /></span></span>
            <span className="relative flex w-full flex-1 items-center justify-center py-ds-lg" data-oid="9ff113897a">
              <span className="absolute left-[18%] flex aspect-[5/3] w-2/5 -rotate-12 items-center justify-center border border-accent/20 bg-foreground shadow-lg" data-oid="816d70dbcb"><SunMark className="w-1/3" /></span>
              <span className="relative ml-ds-2xl flex aspect-[5/3] w-2/5 rotate-6 flex-col justify-between bg-accent p-ds-md text-left text-foreground shadow-xl md:p-ds-lg" data-oid="def73e0862">
                <span className="flex items-center justify-between" data-oid="46c5c257f7"><span className="type-heading" data-oid="edde62d9c6">sol.</span><SunMark className="size-8" /></span>
                <span className="type-caption uppercase" data-oid="bead125a2f">Independent mind.<br data-oid="e2ce2cc35c" />Bright ideas.</span>
              </span>
            </span>
            <span className="flex w-full flex-col items-start justify-between gap-ds-sm border-t border-accent/20 p-ds-lg text-left sm:flex-row sm:items-end sm:gap-ds-md" data-oid="4688447b68"><span className="type-heading" data-oid="19f255c40c">Sol Studio</span><span className="type-caption shrink-0 uppercase" data-oid="1d34b96b5e">Brand / Stationery</span></span>
          </button>

          <button
            type="button"
            aria-label="View Good Form typography design and description"
            aria-haspopup="dialog"
            onClick={() => openProject({ title: "Good Form", discipline: "Graphic design", format: "Type study / Editorial system", description: "An editorial concept built around expressive letterforms and a disciplined grid. Construction lines reveal the rhythm behind the characters, while a restrained palette lets the typography do the talking. A study in the balance between playful personality and effortless readability.", preview: <GraphicProjectPreview design="type" /> })}
            className="ds-button ds-button-secondary group relative flex aspect-[5/4] w-full flex-col overflow-hidden rounded-md border-accent/30 bg-foreground p-0 whitespace-normal text-accent hover:translate-y-0 hover:border-accent hover:bg-foreground hover:text-accent focus-visible:outline-accent sm:aspect-[2/1] lg:col-span-7" data-oid="5f2372b6de"
          >
            <span className="flex w-full items-center justify-between gap-ds-md px-ds-lg pt-ds-lg" data-oid="1e51469380"><span className="type-caption uppercase" data-oid="c50764549e">G—03 / Type & editorial</span><span className="flex size-9 items-center justify-center rounded-full border border-accent/40 group-hover:bg-accent group-hover:text-foreground" data-oid="f41a9654b1"><ArrowUpRight className="size-4" aria-hidden="true" data-oid="93a97123a0" /></span></span>
            <span className="relative flex w-full flex-1 items-center justify-center gap-ds-lg overflow-hidden px-ds-lg sm:gap-ds-xl" data-oid="ce91c38aa7">
              <span className="pointer-events-none absolute inset-x-ds-lg top-1/4 border-t border-dashed border-accent/20" data-oid="6b20e76cdf" />
              <span className="pointer-events-none absolute inset-x-ds-lg bottom-1/4 border-t border-dashed border-accent/20" data-oid="a4c6de5367" />
              <span className="type-heading relative sm:font-display sm:text-display sm:font-extrabold" data-oid="3464db643b">Aa</span>
              <span className="relative flex flex-col gap-ds-md border-l border-accent/25 pl-ds-lg text-left sm:pl-ds-xl" data-oid="53d056c1b7"><span className="type-heading" data-oid="d2fcc6f156">Bb Cc<br data-oid="ce73df80cc" />Dd Ee</span><span className="type-caption uppercase" data-oid="4108ea58ba">A—Z / 0—9 / !?&@</span></span>
            </span>
            <span className="flex w-full flex-col items-start justify-between gap-ds-sm border-t border-accent/20 p-ds-lg text-left sm:flex-row sm:items-end sm:gap-ds-md" data-oid="544accf371"><span className="type-heading" data-oid="21c7968b84">Good Form</span><span className="type-caption shrink-0 uppercase" data-oid="c3203e4747">Character, by design.</span></span>
          </button>
        </div>

        <div className="mt-ds-2xl flex flex-wrap items-center justify-between gap-ds-md border-t border-accent/25 pt-ds-lg" data-oid="fd0cf3e8cc">
          <p className="type-caption uppercase text-accent/70" data-oid="b7a8531216">A recognizable feeling. Not just a recognizable logo.</p>
          <p className="type-caption uppercase" data-oid="d7b28c4587">Illustrator / Photoshop / InDesign</p>
        </div>
      </div>
    </section>
  )
}
