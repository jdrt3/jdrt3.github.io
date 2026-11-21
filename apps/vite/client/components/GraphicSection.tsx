import { ArrowLeft, ArrowRight, ArrowUpRight, MoveUpRight } from "lucide-react";
import { GraphicProjectPreview } from "./GraphicProjectPreview";
import { DaybreakNotes, GoodFormNotes, InTheLoopNotes, LessButLouderNotes, OpenPagesNotes, SolStudioNotes } from "./GraphicProjectNotes";
import { useProject } from "./ProjectContext";
import { SunMark } from "./SunMark";
import { useProjectCarousel } from "./useProjectCarousel";

export function GraphicSection() {
  const openProject = useProject();
  const carousel = useProjectCarousel();

  return (
    <section id="graphic" aria-labelledby="graphic-heading" className="relative isolate scroll-mt-ds-3xl overflow-hidden bg-accent py-ds-2xl text-accent-foreground lg:scroll-mt-ds-2xl lg:py-ds-3xl" data-oid="d5f812360c" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{ background: "radial-gradient(ellipse at 100% 0%, color-mix(in srgb, var(--foreground) 14%, transparent), transparent 60%), radial-gradient(ellipse at 0% 100%, color-mix(in srgb, var(--background) 24%, transparent), transparent 65%)" }} data-oid="2a63bd3087" />
      <div className="mx-auto min-w-0 max-w-[2400px] px-ds-lg sm:px-ds-xl lg:px-ds-2xl 2xl:px-ds-3xl" data-oid="43ae9db93b">
        <div className="flex items-center justify-between border-t border-accent-foreground/40 pt-ds-md" data-oid="ecaaeee253">
          <p className="type-label uppercase" data-oid="90714a8796">03 / The impression</p>
          <MoveUpRight className="size-5" aria-hidden="true" data-oid="ffead58711" />
        </div>
        <div className="mt-ds-xl grid items-end gap-ds-lg lg:grid-cols-12" data-oid="0bb9905c39">
          <h2 id="graphic-heading" className="type-heading min-w-0 lg:col-span-8 lg:font-display lg:text-display lg:font-extrabold lg:tracking-[var(--text-display--letter-spacing)]" data-oid="bd0d856cd7">GRAPHIC DESIGN<span className="text-accent-foreground/50" data-oid="d9af40e2f8">.</span></h2>
          <p className="type-body max-w-md text-accent-foreground/80 lg:col-span-4" data-oid="e4127fc163">Strong type. Clear ideas. A little unexpected energy. Visual identities and graphic stories made to leave an impression.</p>
        </div>
        <div className="mt-ds-xl flex flex-col items-start justify-between gap-ds-md sm:flex-row sm:items-center" data-oid="56a2936935">
          <p className="type-caption uppercase text-accent-foreground/80" data-oid="559e526b32">06 projects / Click a project for preview + notes</p>
          <div className="flex shrink-0 self-end gap-ds-sm sm:self-auto" data-oid="6cb566ab9c">
            <button type="button" aria-label="Previous graphic design projects" aria-controls="graphic-projects" disabled={!carousel.canGoBack} onClick={() => carousel.move(-1)} className="ds-button ds-button-secondary size-12 shrink-0 rounded-full border-accent-foreground/50 bg-transparent p-ds-sm text-accent-foreground hover:border-accent-foreground hover:bg-accent-foreground hover:text-accent focus-visible:outline-accent-foreground" data-oid="fdeba531f4"><ArrowLeft className="size-5" aria-hidden="true" data-oid="0137c31a94" /></button>
            <button type="button" aria-label="Next graphic design projects" aria-controls="graphic-projects" disabled={!carousel.canGoForward} onClick={() => carousel.move(1)} className="ds-button ds-button-secondary size-12 shrink-0 rounded-full border-accent-foreground/50 bg-transparent p-ds-sm text-accent-foreground hover:border-accent-foreground hover:bg-accent-foreground hover:text-accent focus-visible:outline-accent-foreground" data-oid="4ec58917ca"><ArrowRight className="size-5" aria-hidden="true" data-oid="0d15bc7809" /></button>
          </div>
        </div>
        <div id="graphic-projects" ref={carousel.trackRef} onScroll={carousel.onScroll} onKeyDown={carousel.onKeyDown} tabIndex={0} role="region" aria-roledescription="carousel" aria-label="Graphic design projects. Scroll horizontally or use the left and right arrow keys." className="sol-project-carousel mt-ds-lg flex items-start gap-ds-lg overflow-x-auto overscroll-x-contain py-ds-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-foreground" data-oid="a4b9ce6f1a">
          <article className="min-w-0 shrink-0 basis-[86%] sm:basis-[60%] lg:basis-[31%]" data-oid="899dccab51">
            <button type="button" aria-label="Preview Less, but Louder" aria-haspopup="dialog" onClick={() => openProject({ title: "Less, but Louder", notes: <LessButLouderNotes />, preview: <GraphicProjectPreview design="poster" /> })} className="relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden rounded-md bg-foreground p-ds-lg text-left text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-foreground md:p-ds-xl" data-oid="24511d7ee4">
              <span className="type-caption flex items-center justify-between gap-ds-md uppercase" data-oid="d86a4b3a70">An independent poster study <ArrowUpRight className="size-5 shrink-0" aria-hidden="true" data-oid="365c868c7c" /></span>
              <span className="type-heading uppercase lg:font-display lg:text-display lg:font-extrabold" data-oid="aa0378d021">Less,<br data-oid="f6506c309d" />but<br data-oid="d6a450800a" />louder.</span>
              <span className="flex items-end justify-between gap-ds-md border-t border-accent/25 pt-ds-lg" data-oid="5042da9668"><SunMark className="size-16 shrink-0" /><span className="type-caption text-right uppercase" data-oid="5eb74bcae8">A little less noise.<br data-oid="ceba8ef40b" />A lot more meaning.</span></span>
            </button>
            <div className="mt-ds-lg flex items-start justify-between gap-ds-md" data-oid="4fef7883cb">
              <div className="min-w-0" data-oid="8b0b6e2dac">
                <h3 className="type-heading" data-oid="f973b63363"><button type="button" aria-haspopup="dialog" onClick={() => openProject({ title: "Less, but Louder", notes: <LessButLouderNotes />, preview: <GraphicProjectPreview design="poster" /> })} className="ds-button ds-button-secondary type-heading min-h-0 justify-start whitespace-normal rounded-none border-0 bg-transparent p-0 text-left text-inherit hover:translate-y-0 hover:bg-transparent hover:text-inherit hover:underline focus-visible:outline-accent-foreground" data-oid="86e8da1f0a">Less, but Louder</button></h3>
                <p className="type-caption mt-ds-sm uppercase text-accent-foreground/70" data-oid="cf95fe4e3f">Poster series / Print + digital</p>
              </div>
              <span className="type-caption shrink-0 pt-ds-sm" data-oid="ba0d50c35b">G—01</span>
            </div>
          </article>

          <article className="min-w-0 shrink-0 basis-[86%] sm:basis-[60%] lg:basis-[31%]" data-oid="6252352f6a">
            <button type="button" aria-label="Preview Sol Studio" aria-haspopup="dialog" onClick={() => openProject({ title: "Sol Studio", notes: <SolStudioNotes />, preview: <GraphicProjectPreview design="identity" /> })} className="relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden rounded-md bg-foreground p-ds-lg text-left text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-foreground md:p-ds-xl" data-oid="da1f5d0df0">
              <span className="type-caption uppercase" data-oid="c860532ee7">Sol Studio / Visual identity</span>
              <span className="flex flex-col items-center py-ds-lg" data-oid="aaef0fc5cd">
                <span className="flex aspect-[5/3] w-4/5 -rotate-6 items-center justify-center border border-accent/25 bg-foreground p-ds-lg shadow-lg" data-oid="efdf76632a"><SunMark className="size-20" /></span>
                <span className="relative -mt-ds-xl flex aspect-[5/3] w-full rotate-6 flex-col justify-between bg-accent p-ds-lg text-accent-foreground shadow-xl" data-oid="8de8f46eef"><span className="type-heading flex items-center justify-between" data-oid="7c82aae37d">sol.<SunMark className="size-12" /></span><span className="type-label uppercase" data-oid="a106f77869">Independent mind.<br data-oid="34e8ed74ad" />Bright ideas.</span></span>
              </span>
              <span className="type-caption border-t border-accent/25 pt-ds-lg uppercase" data-oid="ad2365f8e2">One color. Endless possibilities.</span>
            </button>
            <div className="mt-ds-lg flex items-start justify-between gap-ds-md" data-oid="c9878c5637">
              <div className="min-w-0" data-oid="927b4d2a3a">
                <h3 className="type-heading" data-oid="bead125a2f"><button type="button" aria-haspopup="dialog" onClick={() => openProject({ title: "Sol Studio", notes: <SolStudioNotes />, preview: <GraphicProjectPreview design="identity" /> })} className="ds-button ds-button-secondary type-heading min-h-0 justify-start whitespace-normal rounded-none border-0 bg-transparent p-0 text-left text-inherit hover:translate-y-0 hover:bg-transparent hover:text-inherit hover:underline focus-visible:outline-accent-foreground" data-oid="f16432f1d1">Sol Studio</button></h3>
                <p className="type-caption mt-ds-sm uppercase text-accent-foreground/70" data-oid="403e3605c1">Visual identity / Stationery</p>
              </div>
              <span className="type-caption shrink-0 pt-ds-sm" data-oid="cb76854645">G—02</span>
            </div>
          </article>

          <article className="min-w-0 shrink-0 basis-[86%] sm:basis-[60%] lg:basis-[31%]" data-oid="a5b8353178">
            <button type="button" aria-label="Preview Good Form" aria-haspopup="dialog" onClick={() => openProject({ title: "Good Form", notes: <GoodFormNotes />, preview: <GraphicProjectPreview design="type" /> })} className="relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden rounded-md bg-foreground p-ds-lg text-left text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-foreground md:p-ds-xl" data-oid="53234fc120">
              <span className="type-caption flex justify-between gap-ds-md uppercase" data-oid="478bc32621"><span data-oid="5f7df1247d">Good Form</span><span data-oid="3e506ba898">Type study / 03</span></span>
              <span className="relative flex flex-1 items-center justify-center border-y border-accent/25 my-ds-xl" data-oid="61b2dde571">
                <span className="pointer-events-none absolute inset-y-0 left-1/4 border-l border-dashed border-accent/25" aria-hidden="true" data-oid="aab37b66d1" />
                <span className="pointer-events-none absolute inset-y-0 right-1/4 border-l border-dashed border-accent/25" aria-hidden="true" data-oid="4b07ba9dad" />
                <span className="type-display" data-oid="42307eb079">Aa</span>
              </span>
              <span className="type-heading border-b border-accent/25 pb-ds-lg" data-oid="6b20e76cdf">Bb Cc Dd Ee</span>
              <span className="type-label pt-ds-lg uppercase" data-oid="a4c6de5367">Character, by design.</span>
            </button>
            <div className="mt-ds-lg flex items-start justify-between gap-ds-md" data-oid="a6658c5675">
              <div className="min-w-0" data-oid="755e86ec64">
                <h3 className="type-heading" data-oid="b51c547e73"><button type="button" aria-haspopup="dialog" onClick={() => openProject({ title: "Good Form", notes: <GoodFormNotes />, preview: <GraphicProjectPreview design="type" /> })} className="ds-button ds-button-secondary type-heading min-h-0 justify-start whitespace-normal rounded-none border-0 bg-transparent p-0 text-left text-inherit hover:translate-y-0 hover:bg-transparent hover:text-inherit hover:underline focus-visible:outline-accent-foreground" data-oid="ec9219eaaf">Good Form</button></h3>
                <p className="type-caption mt-ds-sm uppercase text-accent-foreground/70" data-oid="e5a7b605ca">Type study / Editorial system</p>
              </div>
              <span className="type-caption shrink-0 pt-ds-sm" data-oid="784c19420d">G—03</span>
            </div>
          </article>

          <article className="min-w-0 shrink-0 basis-[86%] sm:basis-[60%] lg:basis-[31%]" data-oid="7afcfce772">
            <button type="button" aria-label="Preview Open Pages" aria-haspopup="dialog" onClick={() => openProject({ title: "Open Pages", notes: <OpenPagesNotes />, preview: <GraphicProjectPreview design="editorial" /> })} className="relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden rounded-md bg-foreground p-ds-lg text-left text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-foreground md:p-ds-xl" data-oid="87c6adba8b">
              <span className="type-caption uppercase" data-oid="61f6f794eb">Open Pages / Independent arts journal</span>
              <span className="grid -rotate-3 grid-cols-2 border border-accent/30 shadow-xl" data-oid="3955120a5f">
                <span className="flex flex-col justify-between gap-ds-xl p-ds-md" data-oid="50365f01ba"><span className="type-heading uppercase" data-oid="056a4d02ac">Open<br data-oid="519aec9591" />Pages.</span><span className="type-display" data-oid="ba5a27193d">04</span></span>
                <span className="flex flex-col justify-between gap-ds-lg bg-accent p-ds-md text-accent-foreground" data-oid="926163b9b8"><span className="type-caption uppercase" data-oid="a85f464eb9">Art / Design / Culture</span><SunMark className="w-full" /><span className="type-caption uppercase" data-oid="ce0b7960f1">A journal for curious minds.</span></span>
              </span>
              <span className="type-caption border-t border-accent/25 pt-ds-lg uppercase" data-oid="fa71b10b37">Issue 04 / The art of looking closer</span>
            </button>
            <div className="mt-ds-lg flex items-start justify-between gap-ds-md" data-oid="f6c6c00698">
              <div className="min-w-0" data-oid="7f758775ed">
                <h3 className="type-heading" data-oid="2519081bf1"><button type="button" aria-haspopup="dialog" onClick={() => openProject({ title: "Open Pages", notes: <OpenPagesNotes />, preview: <GraphicProjectPreview design="editorial" /> })} className="ds-button ds-button-secondary type-heading min-h-0 justify-start whitespace-normal rounded-none border-0 bg-transparent p-0 text-left text-inherit hover:translate-y-0 hover:bg-transparent hover:text-inherit hover:underline focus-visible:outline-accent-foreground" data-oid="aa29d76ba2">Open Pages</button></h3>
                <p className="type-caption mt-ds-sm uppercase text-accent-foreground/70" data-oid="8b06b55b3a">Editorial / Magazine layout</p>
              </div>
              <span className="type-caption shrink-0 pt-ds-sm" data-oid="15fb268635">G—04</span>
            </div>
          </article>

          <article className="min-w-0 shrink-0 basis-[86%] sm:basis-[60%] lg:basis-[31%]" data-oid="0761ae2022">
            <button type="button" aria-label="Preview Daybreak" aria-haspopup="dialog" onClick={() => openProject({ title: "Daybreak", notes: <DaybreakNotes />, preview: <GraphicProjectPreview design="packaging" /> })} className="relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden rounded-md bg-foreground p-ds-lg text-left text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-foreground md:p-ds-xl" data-oid="6db971e4f0">
              <span className="type-caption uppercase" data-oid="3193ac6690">Daybreak / Coffee packaging</span>
              <span className="mx-auto flex w-4/5 rotate-3 flex-col items-start gap-ds-lg border border-accent/25 bg-foreground p-ds-lg shadow-xl" data-oid="fc09f1676f">
                <span className="w-full border-t-4 border-double border-accent/40" aria-hidden="true" data-oid="7746506e35" />
                <SunMark className="size-16" />
                <span className="type-heading uppercase" data-oid="9f619375e7">Day<br data-oid="7e03a55b40" />break.</span>
                <span className="type-caption border-t border-accent/25 pt-ds-md uppercase" data-oid="f14da2f230">Fresh perspective.<br data-oid="36d6e0bd8c" />Every morning.</span>
              </span>
              <span className="type-caption border-t border-accent/25 pt-ds-lg uppercase" data-oid="6aa76e0b24">A brighter everyday ritual.</span>
            </button>
            <div className="mt-ds-lg flex items-start justify-between gap-ds-md" data-oid="af893217e8">
              <div className="min-w-0" data-oid="08141316b0">
                <h3 className="type-heading" data-oid="540b2650b0"><button type="button" aria-haspopup="dialog" onClick={() => openProject({ title: "Daybreak", notes: <DaybreakNotes />, preview: <GraphicProjectPreview design="packaging" /> })} className="ds-button ds-button-secondary type-heading min-h-0 justify-start whitespace-normal rounded-none border-0 bg-transparent p-0 text-left text-inherit hover:translate-y-0 hover:bg-transparent hover:text-inherit hover:underline focus-visible:outline-accent-foreground" data-oid="f68c68cc3e">Daybreak</button></h3>
                <p className="type-caption mt-ds-sm uppercase text-accent-foreground/70" data-oid="f506acc629">Packaging / Coffee brand concept</p>
              </div>
              <span className="type-caption shrink-0 pt-ds-sm" data-oid="c2bcd9b5a8">G—05</span>
            </div>
          </article>

          <article className="min-w-0 shrink-0 basis-[86%] sm:basis-[60%] lg:basis-[31%]" data-oid="091846e61c">
            <button type="button" aria-label="Preview In the Loop" aria-haspopup="dialog" onClick={() => openProject({ title: "In the Loop", notes: <InTheLoopNotes />, preview: <GraphicProjectPreview design="festival" /> })} className="relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden rounded-md border border-accent-foreground/40 bg-accent p-ds-lg text-left text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-foreground md:p-ds-xl" data-oid="775da7ab78">
              <span className="type-caption uppercase" data-oid="b76f08808d">In the Loop / Independent culture festival</span>
              <span className="flex items-center justify-center py-ds-xl" aria-hidden="true" data-oid="44145f9eda"><span className="aspect-square w-1/2 rounded-full border-8 border-accent-foreground" data-oid="47c6658a5e" /><span className="-ml-ds-xl aspect-square w-1/2 rounded-full border-8 border-accent-foreground" data-oid="b1b7fea93b" /></span>
              <span className="type-heading uppercase" data-oid="17d1abcadf">Art. Sound.<br data-oid="616232217c" />Connection.</span>
              <span className="type-caption border-t border-accent-foreground/30 pt-ds-lg uppercase" data-oid="d95f552f00">One gathering. Endless connections.</span>
            </button>
            <div className="mt-ds-lg flex items-start justify-between gap-ds-md" data-oid="bb900f4746">
              <div className="min-w-0" data-oid="fb16a2d233">
                <h3 className="type-heading" data-oid="6cbd013353"><button type="button" aria-haspopup="dialog" onClick={() => openProject({ title: "In the Loop", notes: <InTheLoopNotes />, preview: <GraphicProjectPreview design="festival" /> })} className="ds-button ds-button-secondary type-heading min-h-0 justify-start whitespace-normal rounded-none border-0 bg-transparent p-0 text-left text-inherit hover:translate-y-0 hover:bg-transparent hover:text-inherit hover:underline focus-visible:outline-accent-foreground" data-oid="2e1f20dd4e">In the Loop</button></h3>
                <p className="type-caption mt-ds-sm uppercase text-accent-foreground/70" data-oid="c47be6b298">Event identity / Campaign</p>
              </div>
              <span className="type-caption shrink-0 pt-ds-sm" data-oid="c5c05601fa">G—06</span>
            </div>
          </article>
        </div>
        <div className="mt-ds-2xl flex flex-wrap items-center justify-between gap-ds-md border-t border-accent-foreground/30 pt-ds-lg" data-oid="0c3b831ab3">
          <p className="type-caption uppercase text-accent-foreground/70" data-oid="39440b513d">A clear idea. A lasting impression.</p>
          <p className="type-caption uppercase" data-oid="9351ead822">Identity / Typography / Print</p>
        </div>
      </div>
    </section>
  );
}
