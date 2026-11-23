import { ArrowLeft, ArrowRight, ArrowUpRight, MoveUpRight } from "lucide-react";
import { assetPath } from "../lib/assetPath";
import { MotionMedia } from "./MotionMedia";
import { MotionProjectPreview } from "./MotionProjectPreview";
import { BadBoyPepperoniNotes, DofannNotes, GoodOrbitNotes, MakeItFizzyNotes } from "./MotionProjectNotes";
import { useProject } from "./ProjectContext";
import { useProjectCarousel } from "./useProjectCarousel";
import { ProjectCarouselScrollbar } from "./ProjectCarouselScrollbar";
import { useLoopingMotionVideo } from "./useLoopingMotionVideo";
import { NeonTitleLayers, useNeonTitle } from "./NeonTitleEffect";
import { carouselTitleEditingProps } from "./carouselTitleEditing";
import { BufferedLoopVideo } from "./BufferedLoopVideo";

export function MotionSection() {
  const openProject = useProject();
  const carousel = useProjectCarousel();
  const titleEffect = useNeonTitle();
  const pepperoniVideoRef = useLoopingMotionVideo(assetPath("mercury-assets/urn_aaid_sc_AP_ec0013bc-61be-4fb6-ae38-f90c4ae995be-291026_CrustieBoy_Halloween_draft3.mp4"));

  return (
    <section id="motion" className="relative scroll-mt-ds-3xl overflow-hidden border-y border-border bg-transparent py-ds-2xl text-foreground lg:scroll-mt-ds-2xl lg:py-ds-3xl" data-oid="5b3bd3a238" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" style={{ borderColor: "transparent", backgroundColor: "transparent" }}>
      <div className="pointer-events-none absolute -right-1/4 top-0 aspect-square w-1/2 rounded-full border border-foreground/10" data-oid="fd80f8bf46" />
      <div className="relative mx-auto min-w-0 max-w-[2400px] px-ds-lg sm:px-ds-xl lg:px-ds-2xl 2xl:px-ds-3xl" data-oid="db23c18355">
        <div className="flex items-center justify-between border-t border-foreground/40 pt-ds-md" data-oid="dfd98fff43">
          <p className="type-label uppercase text-secondary" data-oid="7bbbef9a80" style={{ fontFamily: "Montserrat", fontWeight: "800" }}>{"02 / MOVING PIECES"}</p>
          <MoveUpRight className="size-5" aria-hidden="true" data-oid="282343f9f3" />
        </div>
        <div className="mt-ds-xl grid items-end gap-ds-lg lg:grid-cols-12" data-oid="df4e0c3088">
          <h2 ref={titleEffect.ref} data-neon-active={titleEffect.active} className="sol-neon-title type-heading min-w-0 lg:col-span-8 lg:font-display lg:text-display lg:font-extrabold lg:tracking-[var(--text-display--letter-spacing)]" data-oid="c2b4287674">{"MOTION DESIGN"}<span className="text-secondary" data-oid="34c5918632">.</span><NeonTitleLayers effect={titleEffect} /></h2>
          <p className="type-body max-w-md text-foreground/80 lg:col-span-4" data-oid="9e63f39c6b">An idea is a good start. Giving it a life of its own? That's where the fun begins. A little rhythm goes a long way.</p>
        </div>

        <div className="mt-ds-xl flex flex-col items-start justify-between gap-ds-md sm:flex-row sm:items-center" data-oid="6ce9949922">
          <p className="type-caption uppercase text-foreground/80" data-oid="c589ee1ade">04 projects / Click a title for preview + notes</p>
          <div className="flex shrink-0 self-end gap-ds-sm sm:self-auto" data-oid="c93105130e">
            <button type="button" aria-label="Previous motion design projects" aria-controls="motion-projects" disabled={!carousel.canGoBack} onClick={() => carousel.move(-1)} className="ds-button ds-button-secondary size-12 shrink-0 rounded-full border-foreground/50 bg-transparent p-ds-sm text-foreground hover:border-foreground hover:bg-foreground hover:text-accent focus-visible:outline-foreground" data-oid="b02f6241ad"><ArrowLeft className="size-5" aria-hidden="true" data-oid="789feed8d0" /></button>
            <button type="button" aria-label="Next motion design projects" aria-controls="motion-projects" disabled={!carousel.canGoForward} onClick={() => carousel.move(1)} className="ds-button ds-button-secondary size-12 shrink-0 rounded-full border-foreground/50 bg-transparent p-ds-sm text-foreground hover:border-foreground hover:bg-foreground hover:text-accent focus-visible:outline-foreground" data-oid="6937cd239d"><ArrowRight className="size-5" aria-hidden="true" data-oid="d63ed2cd8b" /></button>
          </div>
        </div>
        <div id="motion-projects" ref={carousel.trackRef} onScroll={carousel.onScroll} onKeyDown={carousel.onKeyDown} tabIndex={0} role="region" aria-roledescription="carousel" aria-label="Motion design projects. Scroll horizontally or use the left and right arrow keys." className="sol-project-carousel mt-ds-lg flex snap-x snap-mandatory items-start gap-ds-lg overflow-x-auto overscroll-x-contain py-ds-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground" data-oid="1a471931ec">
          {/* The replacement poster fills the shared portrait frame without stretching. */}
          <article className="min-w-0 shrink-0 basis-[70%] snap-start sm:basis-[48.375%] lg:basis-[25.3125%]" data-oid="b1d2a0e50e">
            <BufferedLoopVideo
              src={assetPath("mercury-assets/urn_aaid_sc_AP_6c304dd7-e3c1-4fed-a162-7b34072f687d-170826_crustieboy_motiongraphic1.mp4")}
              title={'Crustie Boy "Make it Fizzy"'} />
            
            <div className="mt-ds-lg flex items-start justify-between gap-ds-md max-sm:flex-col max-sm:gap-ds-sm" data-oid="0ca8ff61df">
              <div data-oid="bdbf614dab">
                <h3 className="type-heading" data-oid="d51bada6de">
                  <button type="button" aria-haspopup="dialog"
                  onKeyDownCapture={(event) => {
                    if (!event.currentTarget.isContentEditable || event.key !== " " || event.ctrlKey || event.metaKey || event.altKey) return;
                    // Keep Space as text input while the editor owns this button.
                    event.preventDefault();
                    event.stopPropagation();
                    event.currentTarget.ownerDocument.execCommand("insertText", false, " ");
                  }}
                  onKeyUpCapture={(event) => {
                    if (!event.currentTarget.isContentEditable || event.key !== " ") return;
                    event.preventDefault();
                    event.stopPropagation();
                  }}
                  onClick={(event) => {
                    if (event.currentTarget.isContentEditable) {
                      event.preventDefault();
                      return;
                    }
                    openProject({
                      title: 'Crustie Boy "Make it Fizzy"',
                      notes: <MakeItFizzyNotes />,
                      appearance: "video",
                      preview: <BufferedLoopVideo src={assetPath("mercury-assets/urn_aaid_sc_AP_6c304dd7-e3c1-4fed-a162-7b34072f687d-170826_crustieboy_motiongraphic1.mp4")} title={'Crustie Boy "Make it Fizzy" — motion design preview'} presentation="preview" />
                    });
                  }} className="ds-button ds-button-secondary type-heading min-h-0 justify-start whitespace-normal rounded-none border-0 bg-transparent p-0 text-left text-inherit hover:translate-y-0 hover:bg-transparent hover:text-inherit hover:underline focus-visible:outline-foreground" style={{ whiteSpace: "pre-wrap", fontFamily: "Montserrat" }} data-oid="bebaf2144f">{"MAKE IT FIZZY"}</button>
                </h3>
                <p className="type-caption mt-ds-sm uppercase text-foreground/65" data-oid="7ab01d32ca">Looping · Starts muted</p>
              </div>
              <span className="type-caption pt-ds-sm" data-oid="35581d482f">M—01</span>
            </div>
          </article>

          <article className="min-w-0 shrink-0 basis-[70%] snap-start sm:basis-[48.375%] lg:basis-[25.3125%]" data-oid="e7576b6eec">
            <MotionMedia
              kind="video"
              aspectRatio={9 / 16}
              fit="cover"
              src={assetPath("mercury-assets/urn_aaid_sc_AP_3dc96992-7d7c-4a1f-a635-26c1d458a386-southeasterbluegrass_animatedposterdraft4.mp4")}
              title="Motion Study 02" />
            
            <div className="mt-ds-lg flex items-start justify-between gap-ds-md max-sm:flex-col max-sm:gap-ds-sm" data-oid="655b671974">
              <div data-oid="11776f4a94">
                <h3 className="type-heading" data-oid="513cb037f7">
                  <button type="button" aria-haspopup="dialog" data-oid="468e3c025b" {...carouselTitleEditingProps} style={{ whiteSpace: "pre-wrap", fontFamily: "Montserrat" }} onClick={() => openProject({
                    title: "Dofann Cheese Motion Logo",
                    notes: <DofannNotes />,
                    appearance: "video",
                    preview: <MotionProjectPreview src={assetPath("mercury-assets/urn_aaid_sc_AP_3dc96992-7d7c-4a1f-a635-26c1d458a386-southeasterbluegrass_animatedposterdraft4.mp4")} title="Dofann Cheese Motion Logo" />
                  })} className="ds-button ds-button-secondary type-heading min-h-0 justify-start whitespace-normal rounded-none border-0 bg-transparent p-0 text-left text-inherit hover:translate-y-0 hover:bg-transparent hover:text-inherit hover:underline focus-visible:outline-foreground" data-oid-component="468e3c025b" data-oid-attr-dynamic="placeholder">{"SOUTHEASTERN GATHERING"}</button>
                </h3>
                <p className="type-caption mt-ds-sm uppercase text-foreground/65" data-oid="c8a54a97ce">Looping · Starts muted</p>
              </div>
              <span className="type-caption pt-ds-sm" data-oid="e14cda5d4d">M—02</span>
            </div>
          </article>

          <article className="min-w-0 shrink-0 basis-[70%] snap-start sm:basis-[48.375%] lg:basis-[25.3125%]" data-oid="3614eae1fc">
            <div className="relative w-full overflow-hidden rounded-md bg-muted" data-oid="3ddd55c6d2">
              <video
                ref={pepperoniVideoRef}
                src={assetPath("mercury-assets/urn_aaid_sc_AP_ec0013bc-61be-4fb6-ae38-f90c4ae995be-291026_CrustieBoy_Halloween_draft3.mp4")}
                aria-label="CrustieBoy Halloween — Motion Study 03"
                autoPlay
                muted
                loop
                controls
                playsInline
                preload="auto"
                className="block h-auto w-full" data-oid="59c4e974b9" />
              
            </div>
            <div className="mt-ds-lg flex items-start justify-between gap-ds-md max-sm:flex-col max-sm:gap-ds-sm" data-oid="19882bde63">
              <div data-oid="0373d2e33f">
                <h3 className="type-heading" data-oid="e8d2a79a01">
                  <button type="button" aria-haspopup="dialog" data-oid="9448fa750f" {...carouselTitleEditingProps} style={{ whiteSpace: "pre-wrap", fontFamily: "Montserrat" }} onClick={() => openProject({
                    title: "Bad Boy Pepperoni Promo",
                    notes: <BadBoyPepperoniNotes />,
                    appearance: "video",
                    preview: <MotionProjectPreview src={assetPath("mercury-assets/urn_aaid_sc_AP_ec0013bc-61be-4fb6-ae38-f90c4ae995be-291026_CrustieBoy_Halloween_draft3.mp4")} title="Bad Boy Pepperoni Promo" />
                  })} className="ds-button ds-button-secondary type-heading min-h-0 justify-start whitespace-normal rounded-none border-0 bg-transparent p-0 text-left text-inherit hover:translate-y-0 hover:bg-transparent hover:text-inherit hover:underline focus-visible:outline-foreground" data-oid-component="9448fa750f" data-oid-attr-dynamic="placeholder">{"HALLOWEEN POCKET PIZZA"}</button>
                </h3>
                <p className="type-caption mt-ds-sm uppercase text-foreground/65" data-oid="8770d69488">Looping · Starts muted</p>
              </div>
              <span className="type-caption pt-ds-sm" data-oid="8dead49c4a">M—03</span>
            </div>
          </article>

          <article className="min-w-0 shrink-0 basis-[86%] snap-start lg:basis-[45%]" data-oid="0417f5307f">
            <button type="button" aria-label="View In Good Orbit project" onClick={() => openProject({ title: "In Good Orbit", notes: <GoodOrbitNotes /> })} className="group relative flex aspect-square w-full cursor-pointer items-center justify-center overflow-hidden rounded-md bg-secondary p-ds-lg text-secondary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground" data-oid="cc068e25fd">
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
            <div className="mt-ds-lg flex items-start justify-between gap-ds-md max-sm:flex-col max-sm:gap-ds-sm" data-oid="a9f6939e7e">
              <div data-oid="92cc1d0ec3">
                <h3 className="type-heading" data-oid="06f9d33a1e">
                  <button type="button" aria-haspopup="dialog" data-oid="cd84e0f904" {...carouselTitleEditingProps} style={{ whiteSpace: "pre-wrap" }} onClick={() => openProject({ title: "In Good Orbit", notes: <GoodOrbitNotes />, appearance: "video" })} className="ds-button ds-button-secondary type-heading min-h-0 justify-start whitespace-normal rounded-none border-0 bg-transparent p-0 text-left text-inherit hover:translate-y-0 hover:bg-transparent hover:text-inherit hover:underline focus-visible:outline-foreground" data-oid-component="cd84e0f904" data-oid-attr-dynamic="placeholder">In Good Orbit</button>
                </h3>
                <p className="type-caption mt-ds-sm uppercase text-foreground/65" data-oid="e78b92e0b3">Title sequence · Concept</p>
              </div>
              <span className="type-caption pt-ds-sm" data-oid="098b92bfe3">M—04</span>
            </div>
          </article>
        </div>
        <ProjectCarouselScrollbar trackRef={carousel.trackRef} controls="motion-projects" label="Scroll motion design projects" />
        <div className="mt-ds-2xl flex flex-wrap items-center justify-between gap-ds-md border-t border-foreground/30 pt-ds-lg" data-oid="9a81a86eca">
          <p className="type-caption uppercase text-foreground/70" data-oid="97b3a1eac0">Nothing stands still. Especially a good idea.</p>
          <p className="type-caption uppercase" data-oid="4c4cda2438">After Effects / Illustrator</p>
        </div>
      </div>
    </section>);

}