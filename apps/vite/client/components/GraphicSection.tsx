import { ArrowUpRight, PenTool, Plus } from "lucide-react";
import { SunMark } from "./SunMark";
import { useProject } from "./ProjectContext";
import { GraphicProjectPreview } from "./GraphicProjectPreview";

export function GraphicSection() {
  const openProject = useProject();

  return (
    <section id="graphic" className="scroll-mt-ds-3xl bg-foreground py-ds-2xl text-accent lg:scroll-mt-ds-2xl lg:py-ds-3xl" data-oid="7862283366" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto min-w-0 max-w-[1920px] px-ds-md sm:px-ds-lg md:px-ds-2xl" data-oid="8e2be306c1">
        <div className="flex items-center justify-between border-t border-accent/30 pt-ds-md" data-oid="63b5e6840f">
          <p className="type-label uppercase" data-oid="638615f566">03 / The identity</p>
          <PenTool className="size-5" aria-hidden="true" data-oid="b4723c4504" />
        </div>
        <div className="mt-ds-xl grid items-end gap-ds-lg lg:grid-cols-12" data-oid="ecaaeee253">
          <h2 className="type-heading min-w-0 lg:col-span-8 lg:font-display lg:text-display lg:font-extrabold" data-oid="90714a8796">{"GRAPHIC DESIGN"}</h2>
          <p className="type-body max-w-md text-accent/75 lg:col-span-4" data-oid="ffead58711">Clarity with character. Identities, print and visual systems that know who they are—and aren't afraid to show it.</p>
        </div>

        <div className="mt-ds-xl flex flex-wrap items-center justify-between gap-ds-md" data-oid="604d502185">
          <p className="type-caption uppercase text-accent/75" data-oid="e4127fc163">06 projects / A collection of character</p>
          <p className="type-caption flex items-center gap-ds-sm uppercase" data-oid="fcb0335618"><Plus className="size-4" aria-hidden="true" data-oid="47d7151b86" /> Click a frame to take a closer look</p>
        </div>

        <div className="mt-ds-lg grid grid-cols-1 gap-ds-md lg:grid-cols-12" aria-label="Graphic design project collage" data-oid="d8e3d553dc">
          <button
            type="button"
            aria-label="View Less, but Louder poster design and description"
            aria-haspopup="dialog"
            onClick={() => openProject({ title: "Less, but Louder", discipline: "Graphic design", format: "Poster series / Print + digital", description: "A self-initiated poster concept exploring how much can be said with just one color, strong type and a little negative space. Oversized lettering, an offset composition and a single sun motif turn a simple message into a statement. Designed to be seen, and remembered.", preview: <GraphicProjectPreview design="poster" /> })}
            className="ds-button ds-button-secondary group relative flex w-full flex-col overflow-hidden rounded-[calc(var(--radius-xl)*4)] border-accent bg-accent p-0 whitespace-normal text-foreground hover:translate-y-0 hover:border-accent hover:bg-accent hover:text-foreground focus-visible:outline-accent lg:col-span-5 lg:row-span-2" data-oid="10ed54669c">
            
            <span className="flex w-full items-center justify-between gap-ds-md px-ds-lg pt-ds-lg" data-oid="e34efddca1"><span className="type-caption uppercase" data-oid="33921bbb40">G—01 / Poster study</span><span className="flex size-9 items-center justify-center rounded-full border border-foreground/40 group-hover:bg-foreground group-hover:text-accent" data-oid="ff1649cf81"><ArrowUpRight className="size-4" aria-hidden="true" data-oid="5c9ace42c9" /></span></span>
            <span className="relative flex w-full min-w-0 flex-1 items-center justify-center p-ds-lg sm:p-ds-xl lg:p-ds-2xl" data-oid="e14b583fe6">
              <span className="pointer-events-none absolute inset-ds-lg border border-foreground/20" data-oid="5042da9668" />
              <span className="relative flex aspect-[3/4] w-full max-w-sm -rotate-6 flex-col justify-between bg-foreground p-ds-md text-left text-accent shadow-xl sm:w-4/5 sm:p-ds-lg md:p-ds-xl" data-oid="56e99abba1">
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
            className="ds-button ds-button-secondary group relative flex w-full flex-col overflow-hidden rounded-[calc(var(--radius-xl)*4)] border-accent/20 bg-accent/10 p-0 whitespace-normal text-accent hover:translate-y-0 hover:border-accent hover:bg-accent/10 hover:text-accent focus-visible:outline-accent lg:aspect-[2/1] lg:col-span-7" data-oid="5e0f447938">
            
            <span className="flex w-full items-center justify-between gap-ds-md px-ds-lg pt-ds-lg" data-oid="98943bd1d2"><span className="type-caption uppercase" data-oid="764368c920">G—02 / Visual identity</span><span className="flex size-9 items-center justify-center rounded-full border border-accent/40 group-hover:bg-accent group-hover:text-foreground" data-oid="96b5bd464a"><ArrowUpRight className="size-4" aria-hidden="true" data-oid="558ca72a35" /></span></span>
            <span className="relative flex min-h-56 w-full flex-1 items-center justify-center py-ds-lg sm:min-h-0" data-oid="9ff113897a">
              <span className="absolute left-[18%] flex aspect-[5/3] w-2/5 -rotate-12 items-center justify-center border border-accent/20 bg-foreground shadow-lg" data-oid="816d70dbcb"><SunMark className="w-1/3" /></span>
              <span className="relative ml-ds-2xl flex aspect-[5/3] w-3/5 rotate-6 flex-col justify-between bg-accent p-ds-md text-left text-foreground shadow-xl sm:w-2/5 md:p-ds-lg" data-oid="def73e0862">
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
            className="ds-button ds-button-secondary group relative flex w-full flex-col overflow-hidden rounded-[calc(var(--radius-xl)*4)] border-accent/30 bg-foreground p-0 whitespace-normal text-accent hover:translate-y-0 hover:border-accent hover:bg-foreground hover:text-accent focus-visible:outline-accent lg:aspect-[2/1] lg:col-span-7" data-oid="5f2372b6de">
            
            <span className="flex w-full items-center justify-between gap-ds-md px-ds-lg pt-ds-lg" data-oid="1e51469380"><span className="type-caption uppercase" data-oid="c50764549e">G—03 / Type & editorial</span><span className="flex size-9 items-center justify-center rounded-full border border-accent/40 group-hover:bg-accent group-hover:text-foreground" data-oid="f41a9654b1"><ArrowUpRight className="size-4" aria-hidden="true" data-oid="93a97123a0" /></span></span>
            <span className="relative flex min-h-48 w-full flex-1 items-center justify-center gap-ds-md overflow-hidden px-ds-md sm:min-h-0 sm:gap-ds-xl sm:px-ds-lg" data-oid="ce91c38aa7">
              <span className="pointer-events-none absolute inset-x-ds-lg top-1/4 border-t border-dashed border-accent/20" data-oid="6b20e76cdf" />
              <span className="pointer-events-none absolute inset-x-ds-lg bottom-1/4 border-t border-dashed border-accent/20" data-oid="a4c6de5367" />
              <span className="type-heading relative sm:font-display sm:text-display sm:font-extrabold" data-oid="3464db643b">Aa</span>
              <span className="relative flex flex-col gap-ds-md border-l border-accent/25 pl-ds-lg text-left sm:pl-ds-xl" data-oid="53d056c1b7"><span className="type-heading" data-oid="d2fcc6f156">Bb Cc<br data-oid="ce73df80cc" />Dd Ee</span><span className="type-caption uppercase" data-oid="4108ea58ba">A—Z / 0—9 / !?&@</span></span>
            </span>
            <span className="flex w-full flex-col items-start justify-between gap-ds-sm border-t border-accent/20 p-ds-lg text-left sm:flex-row sm:items-end sm:gap-ds-md" data-oid="544accf371"><span className="type-heading" data-oid="21c7968b84">Good Form</span><span className="type-caption shrink-0 uppercase" data-oid="c3203e4747">Character, by design.</span></span>
          </button>

          <button
            type="button"
            aria-label="View Open Pages editorial design and description"
            aria-haspopup="dialog"
            onClick={() => openProject({ title: "Open Pages", discipline: "Graphic design", format: "Editorial / Magazine layout", description: "An independent arts journal concept with room to breathe. Oversized issue numbers meet quiet captions and a carefully balanced two-page grid. The blue-and-white cover and interior spreads explore how pacing, scale and negative space can give a publication its own voice.", preview: <GraphicProjectPreview design="editorial" /> })}
            className="ds-button ds-button-secondary group relative flex w-full flex-col overflow-hidden rounded-[calc(var(--radius-xl)*4)] border-accent/30 bg-foreground p-0 whitespace-normal text-accent hover:translate-y-0 hover:border-accent hover:bg-foreground hover:text-accent focus-visible:outline-accent lg:aspect-square lg:col-span-4" data-oid="28db70b963">
            
            <span className="flex w-full items-center justify-between gap-ds-md px-ds-lg pt-ds-lg" data-oid="ec50c0f986"><span className="type-caption uppercase" data-oid="df328da33c">G—04 / Editorial</span><span className="flex size-9 items-center justify-center rounded-full border border-accent/40 group-hover:bg-accent group-hover:text-foreground" data-oid="adaac4a37c"><ArrowUpRight className="size-4" aria-hidden="true" data-oid="d467747cfb" /></span></span>
            <span className="relative flex w-full flex-1 items-center justify-center p-ds-lg sm:p-ds-xl" data-oid="b43684ae42">
              <span className="grid w-full max-w-sm -rotate-6 grid-cols-2 border border-accent/30 bg-foreground text-left shadow-xl" data-oid="76c63314f3">
                <span className="flex flex-col justify-between gap-ds-xl border-r border-accent/25 p-ds-md" data-oid="f70f8573ab"><span className="type-label uppercase" data-oid="630d6a85c4">Open<br data-oid="0ef3316ee7" />Pages.</span><span className="type-heading" data-oid="7c95b145c6">04</span></span>
                <span className="flex flex-col justify-between gap-ds-xl bg-accent p-ds-md text-foreground" data-oid="774c0092d6"><SunMark className="size-16 self-center" /><span className="type-caption uppercase" data-oid="85f46efa41">A journal for<br data-oid="e3ddce43d1" />curious minds.</span></span>
              </span>
            </span>
            <span className="flex w-full flex-col items-start gap-ds-sm border-t border-accent/20 p-ds-lg text-left" data-oid="378a268f8c"><span className="type-heading" data-oid="5c7fc4e566">Open Pages</span><span className="type-caption uppercase" data-oid="caa0eaaa7c">Magazine / Art direction</span></span>
          </button>

          <button
            type="button"
            aria-label="View Daybreak packaging design and description"
            aria-haspopup="dialog"
            onClick={() => openProject({ title: "Daybreak", discipline: "Graphic design", format: "Packaging / Coffee brand concept", description: "A coffee packaging concept made for brighter mornings. A rising-sun symbol, bold stacked lettering and a clear information hierarchy give the bag a strong shelf presence. The system pairs an expressive front label with practical origin and roast details, bringing a little optimism to an everyday ritual.", preview: <GraphicProjectPreview design="packaging" /> })}
            className="ds-button ds-button-secondary group relative flex w-full flex-col overflow-hidden rounded-[calc(var(--radius-xl)*4)] border-accent/20 bg-accent/10 p-0 whitespace-normal text-accent hover:translate-y-0 hover:border-accent hover:bg-accent/10 hover:text-accent focus-visible:outline-accent lg:aspect-square lg:col-span-4" data-oid="9e75d0ec2f">
            
            <span className="flex w-full items-center justify-between gap-ds-md px-ds-lg pt-ds-lg" data-oid="9ed2433381"><span className="type-caption uppercase" data-oid="3d152b9a09">G—05 / Packaging</span><span className="flex size-9 items-center justify-center rounded-full border border-accent/40 group-hover:bg-accent group-hover:text-foreground" data-oid="814ff5ad5d"><ArrowUpRight className="size-4" aria-hidden="true" data-oid="60e9c2cd25" /></span></span>
            <span className="relative flex w-full flex-1 items-center justify-center p-ds-lg" data-oid="99505220a5">
              <span className="flex w-4/5 max-w-xs rotate-6 flex-col items-start gap-ds-md border border-accent/25 bg-foreground p-ds-lg text-left shadow-xl sm:w-3/5" data-oid="adc80e958b">
                <span className="block w-full border-t-4 border-double border-accent/40" data-oid="2e51ec5dc8" />
                <SunMark className="size-12" />
                <span className="type-heading uppercase" data-oid="f14da2f230">Day<br data-oid="603c377c0f" />break.</span>
                <span className="type-caption w-full border-t border-accent/25 pt-ds-sm uppercase" data-oid="ad802f5541">Fresh perspective.<br data-oid="a3b74c0cdc" />Coffee / 250g</span>
              </span>
            </span>
            <span className="flex w-full flex-col items-start gap-ds-sm border-t border-accent/20 p-ds-lg text-left" data-oid="af893217e8"><span className="type-heading" data-oid="a3b29c03a9">Daybreak</span><span className="type-caption uppercase" data-oid="656dc91437">Packaging / Brand concept</span></span>
          </button>

          <button
            type="button"
            aria-label="View In the Loop festival design and description"
            aria-haspopup="dialog"
            onClick={() => openProject({ title: "In the Loop", discipline: "Graphic design", format: "Event identity / Campaign", description: "A visual identity concept for a gathering of music, art and independent culture. Interlocking circles create a simple, recognizable symbol of connection. Bold blue fields and compact event typography carry the identity across posters, social announcements and festival passes.", preview: <GraphicProjectPreview design="festival" /> })}
            className="ds-button ds-button-secondary group relative flex w-full flex-col overflow-hidden rounded-[calc(var(--radius-xl)*4)] border-accent bg-accent p-0 whitespace-normal text-foreground hover:translate-y-0 hover:border-accent hover:bg-accent hover:text-foreground focus-visible:outline-accent lg:aspect-square lg:col-span-4" data-oid="9d35c44da5">
            
            <span className="flex w-full items-center justify-between gap-ds-md px-ds-lg pt-ds-lg" data-oid="775da7ab78"><span className="type-caption uppercase" data-oid="e066c6d339">G—06 / Event identity</span><span className="flex size-9 items-center justify-center rounded-full border border-foreground/40 group-hover:bg-foreground group-hover:text-accent" data-oid="68fad79f24"><ArrowUpRight className="size-4" aria-hidden="true" data-oid="8d9460c1e6" /></span></span>
            <span className="relative flex w-full flex-1 flex-col items-center justify-center gap-ds-lg p-ds-lg" data-oid="6c0de2c1e0">
              <span className="flex w-full items-center justify-center" aria-hidden="true" data-oid="44145f9eda"><span className="aspect-square w-2/5 rounded-full border-8 border-foreground" data-oid="d61cd3d915" /><span className="-ml-ds-xl aspect-square w-2/5 rounded-full border-8 border-foreground" data-oid="608135a98a" /></span>
              <span className="type-heading text-center uppercase" data-oid="17d1abcadf">Art. Sound.<br data-oid="c3323642c8" />Connection.</span>
            </span>
            <span className="flex w-full flex-col items-start gap-ds-sm border-t border-foreground/25 p-ds-lg text-left" data-oid="f149791697"><span className="type-heading" data-oid="962926d365">In the Loop</span><span className="type-caption uppercase" data-oid="a1ac64a3d6">Festival / Campaign</span></span>
          </button>
        </div>

        <div className="mt-ds-2xl flex flex-wrap items-center justify-between gap-ds-md border-t border-accent/25 pt-ds-lg" data-oid="fd0cf3e8cc">
          <p className="type-caption uppercase text-accent/70" data-oid="b7a8531216">A recognizable feeling. Not just a recognizable logo.</p>
          <p className="type-caption uppercase" data-oid="d7b28c4587">Illustrator / Photoshop / InDesign</p>
        </div>
      </div>
    </section>);

}