import { ArrowLeft, ArrowRight, ArrowUpRight, MoveUpRight } from "lucide-react";
import { SunMark } from "./SunMark";
import { useProject } from "./ProjectContext";
import { useProjectCarousel } from "./useProjectCarousel";

export function MotionSection() {
  const openProject = useProject();
  const carousel = useProjectCarousel();

  return (
    <section id="motion" className="relative scroll-mt-ds-2xl overflow-hidden bg-accent py-ds-2xl text-foreground lg:py-ds-3xl" data-oid="5b3bd3a238" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="pointer-events-none absolute -right-1/4 top-0 aspect-square w-1/2 rounded-full border border-foreground/10" data-oid="fd80f8bf46" />
      <div className="relative mx-auto max-w-[1920px] px-ds-lg md:px-ds-2xl" data-oid="db23c18355">
        <div className="flex items-center justify-between border-t border-foreground/40 pt-ds-md" data-oid="dfd98fff43">
          <p className="type-label uppercase" data-oid="7bbbef9a80">02 / The movement</p>
          <MoveUpRight className="size-5" aria-hidden="true" data-oid="282343f9f3" />
        </div>
        <div className="mt-ds-xl grid items-end gap-ds-lg lg:grid-cols-12" data-oid="df4e0c3088">
          <h2 className="type-heading sm:font-display sm:text-display sm:font-extrabold lg:col-span-8" data-oid="c2b4287674">{"MOTION DESIGN"}</h2>
          <p className="type-body max-w-md text-foreground/80 lg:col-span-4" data-oid="9e63f39c6b">An idea is a good start. Giving it a life of its own? That's where the fun begins. A little rhythm goes a long way.</p>
        </div>

        <div className="mt-ds-xl flex items-center justify-between gap-ds-md" data-oid="6ce9949922">
          <p className="type-caption uppercase text-foreground/80" data-oid="c589ee1ade">03 projects / Scroll to explore</p>
          <div className="flex gap-ds-sm" data-oid="c93105130e">
            <button type="button" aria-label="Previous motion design projects" aria-controls="motion-projects" disabled={!carousel.canGoBack} onClick={() => carousel.move(-1)} className="ds-button ds-button-secondary size-12 shrink-0 rounded-full border-foreground/50 bg-transparent p-ds-sm text-foreground hover:border-foreground hover:bg-foreground hover:text-accent focus-visible:outline-foreground" data-oid="b02f6241ad"><ArrowLeft className="size-5" aria-hidden="true" data-oid="789feed8d0" /></button>
            <button type="button" aria-label="Next motion design projects" aria-controls="motion-projects" disabled={!carousel.canGoForward} onClick={() => carousel.move(1)} className="ds-button ds-button-secondary size-12 shrink-0 rounded-full border-foreground/50 bg-transparent p-ds-sm text-foreground hover:border-foreground hover:bg-foreground hover:text-accent focus-visible:outline-foreground" data-oid="6937cd239d"><ArrowRight className="size-5" aria-hidden="true" data-oid="d63ed2cd8b" /></button>
          </div>
        </div>
        <div id="motion-projects" ref={carousel.trackRef} onScroll={carousel.onScroll} onKeyDown={carousel.onKeyDown} tabIndex={0} role="region" aria-roledescription="carousel" aria-label="Motion design projects. Scroll horizontally or use the left and right arrow keys." className="sol-project-carousel mt-ds-lg flex snap-x snap-mandatory items-start gap-ds-lg overflow-x-auto overscroll-x-contain py-ds-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground" data-oid="1a471931ec">
          <article className="min-w-0 shrink-0 basis-[86%] snap-start md:basis-[45%]" data-oid="b1d2a0e50e">
            <button type="button" aria-label="View A Brighter Side project" onClick={() => openProject({ title: "A Brighter Side", discipline: "Motion design", format: "Brand motion / Loop system", description: "A sunny motion identity for Sol. A modular sun mark stretches, turns and reassembles into a family of playful transitions and brand moments." })} className="group relative flex aspect-square w-full cursor-pointer items-center justify-center overflow-hidden rounded-[calc(var(--radius-xl)*4)] bg-foreground p-ds-xl text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground" data-oid="52f84f2a99">
              <span className="type-caption absolute left-ds-lg top-ds-lg uppercase" data-oid="d7cf0606d1">Sol / Brand in motion</span>
              <span className="pointer-events-none absolute inset-ds-2xl rounded-full border border-accent/20" data-oid="06745f59a6" />
              <SunMark className="pointer-events-none w-2/3 -rotate-12 transition-transform duration-500 group-hover:rotate-0" />
              <span className="type-caption absolute bottom-ds-lg left-ds-lg uppercase" data-oid="aa8b73d9bc">Stay on the bright side.</span>
              <span className="absolute bottom-ds-lg right-ds-lg flex size-10 items-center justify-center rounded-full border border-accent/30" data-oid="1c0223b103"><ArrowUpRight className="size-5" data-oid="136f76c539" /></span>
            </button>
            <div className="mt-ds-lg flex items-start justify-between gap-ds-md" data-oid="0ca8ff61df">
              <div data-oid="bdbf614dab"><h3 className="type-heading" data-oid="d51bada6de">A Brighter Side</h3><p className="type-caption mt-ds-sm uppercase text-foreground/65" data-oid="7ab01d32ca">Brand motion · Concept</p></div>
              <span className="type-caption pt-ds-sm" data-oid="35581d482f">M—01</span>
            </div>
          </article>

          <article className="min-w-0 shrink-0 basis-[86%] snap-start md:basis-[45%]" data-oid="e7576b6eec">
            <button type="button" aria-label="View On and On project" onClick={() => openProject({ title: "On & On", discipline: "Motion design", format: "Kinetic type / Social loops", description: "An exploration of repetition, scale and expressive typography. This kinetic-type concept turns a simple phrase into a seamless visual rhythm for screens of every size." })} className="group relative flex aspect-square w-full cursor-pointer items-center justify-center overflow-hidden rounded-[calc(var(--radius-xl)*4)] border border-foreground/40 bg-accent p-ds-lg text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground" data-oid="ec3eb862a6">
              <span className="pointer-events-none absolute inset-0 grid grid-cols-4 opacity-10" aria-hidden="true" data-oid="96a16a61a1"><span className="border-r border-foreground" data-oid="68bbaa7e04" /><span className="border-r border-foreground" data-oid="439b5f1a92" /><span className="border-r border-foreground" data-oid="ea3c9053dc" /><span data-oid="9e42344559" /></span>
              <span className="type-caption absolute left-ds-lg top-ds-lg uppercase" data-oid="a6e164addc">A study in repetition</span>
              <span className="type-heading block -rotate-12 text-center sm:font-display sm:text-display sm:font-extrabold md:font-heading md:text-heading md:font-bold xl:font-display xl:text-display xl:font-extrabold" data-oid="527a0ccc4a">on<br data-oid="c3a793d507" />& on.</span>
              <span className="type-caption absolute bottom-ds-lg left-ds-lg uppercase" data-oid="3726bd9b78">Type. Timing. Repeat.</span>
              <span className="absolute bottom-ds-lg right-ds-lg flex size-10 items-center justify-center rounded-full bg-foreground text-accent" data-oid="ae00924fed"><ArrowUpRight className="size-5" data-oid="676dedc07b" /></span>
            </button>
            <div className="mt-ds-lg flex items-start justify-between gap-ds-md" data-oid="655b671974">
              <div data-oid="11776f4a94"><h3 className="type-heading" data-oid="513cb037f7">On & On</h3><p className="type-caption mt-ds-sm uppercase text-foreground/65" data-oid="c8a54a97ce">Kinetic typography · Concept</p></div>
              <span className="type-caption pt-ds-sm" data-oid="e14cda5d4d">M—02</span>
            </div>
          </article>

          <article className="min-w-0 shrink-0 basis-[86%] snap-start md:basis-[45%]" data-oid="0417f5307f">
            <button type="button" aria-label="View In Good Orbit project" onClick={() => openProject({ title: "In Good Orbit", discipline: "Motion design", format: "Title sequence / 2D animation", description: "A geometric title-sequence concept where circles become trajectories, orbits become rhythms, and simple forms find unexpected connections. Built for a curious, ever-moving world." })} className="group relative flex aspect-square w-full cursor-pointer items-center justify-center overflow-hidden rounded-[calc(var(--radius-xl)*4)] bg-foreground p-ds-lg text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground" data-oid="cc068e25fd">
              <span className="type-caption absolute left-ds-lg top-ds-lg uppercase" data-oid="f9a5b8b911">An exercise in connection</span>
              <svg viewBox="0 0 400 400" className="pointer-events-none w-full" aria-hidden="true" data-oid="d92879d506">
                <g fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="200" cy="200" r="115" />
                  <ellipse cx="200" cy="200" rx="155" ry="54" transform="rotate(-40 200 200)" />
                  <ellipse cx="200" cy="200" rx="155" ry="54" transform="rotate(40 200 200)" />
                  <ellipse cx="200" cy="200" rx="54" ry="155" />
                </g>
                <circle cx="200" cy="200" r="31" fill="currentColor" />
                <circle cx="313" cy="100" r="11" fill="currentColor" />
                <circle cx="87" cy="300" r="11" fill="currentColor" />
              </svg>
              <span className="type-caption absolute bottom-ds-lg left-ds-lg uppercase" data-oid="618b93d8d5">Everything is connected.</span>
              <span className="absolute bottom-ds-lg right-ds-lg flex size-10 items-center justify-center rounded-full border border-accent/30" data-oid="66ad688c46"><ArrowUpRight className="size-5" data-oid="a60bf5b68d" /></span>
            </button>
            <div className="mt-ds-lg flex items-start justify-between gap-ds-md" data-oid="a9f6939e7e">
              <div data-oid="92cc1d0ec3"><h3 className="type-heading" data-oid="06f9d33a1e">In Good Orbit</h3><p className="type-caption mt-ds-sm uppercase text-foreground/65" data-oid="e78b92e0b3">Title sequence · Concept</p></div>
              <span className="type-caption pt-ds-sm" data-oid="098b92bfe3">M—03</span>
            </div>
          </article>
        </div>
        <div className="mt-ds-2xl flex flex-wrap items-center justify-between gap-ds-md border-t border-foreground/30 pt-ds-lg" data-oid="9a81a86eca">
          <p className="type-caption uppercase text-foreground/70" data-oid="97b3a1eac0">Nothing stands still. Especially a good idea.</p>
          <p className="type-caption uppercase" data-oid="4c4cda2438">After Effects / Illustrator</p>
        </div>
      </div>
    </section>);

}