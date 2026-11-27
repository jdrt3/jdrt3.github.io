import type { CSSProperties } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Film } from "lucide-react";
import { assetPath } from "../lib/assetPath";
import { useProject } from "./ProjectContext";
import { useProjectCarousel } from "./useProjectCarousel";
import { ProjectCarouselScrollbar } from "./ProjectCarouselScrollbar";
import { VerticalReelsCarousel } from "./VerticalReelsCarousel";
import { VideoProjectPreview } from "./VideoProjectPreview";
import { CityInBlueNotes, EyesOpenNotes, LiveSessionNotes } from "./VideoProjectNotes";
import { NeonTitleLayers, useNeonTitle } from "./NeonTitleEffect";
import { carouselTitleEditingProps } from "./carouselTitleEditing";
import { CursorSafeEmbed } from "./CursorSafeEmbed";

export function VideoSection() {
  const openProject = useProject();
  const carousel = useProjectCarousel();
  const titleEffect = useNeonTitle();
  return (
    <section id="video" className="relative isolate scroll-mt-ds-2xl overflow-hidden bg-transparent py-ds-2xl text-foreground lg:py-ds-3xl" style={{ "--accent": "var(--foreground)", "--ring": "var(--foreground)" } as CSSProperties} data-oid="e193721606" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="relative z-10 mx-auto min-w-0 max-w-[2400px] px-ds-lg sm:px-ds-xl lg:px-ds-2xl 2xl:px-ds-3xl" data-oid="adc4437f08">
        <div className="flex items-center justify-between border-t border-foreground/25 pt-ds-md" data-oid="2cbbffe004">
          <p className="type-label uppercase" data-oid="d984356acc" style={{ fontFamily: "Montserrat", color: "#ff4d1f", fontWeight: "800" }}>{"01 / The FINAL cuts"}</p><Film className="size-5" aria-hidden="true" data-oid="d9833d0a9b" />
        </div>
        <div className="mt-ds-xl grid items-end gap-ds-lg lg:grid-cols-12" data-oid="efc92a00c0">
          <h2 ref={titleEffect.ref} data-neon-active={titleEffect.active} className="sol-neon-title type-heading min-w-0 lg:col-span-8 lg:font-display lg:text-display lg:font-extrabold lg:tracking-[var(--text-display--letter-spacing)]" data-oid="69a1ad1ecf">{"VIDEO EDITING"}<span className="text-primary" data-oid="92c946112c">.</span><NeonTitleLayers effect={titleEffect} /></h2>
          <p className="type-body max-w-md text-foreground/75 lg:col-span-4" data-oid="b110cb2ea9" style={{ fontSize: "22px" }}>{"a good video is filled with cool edits and great visuals. a GREAT video has substance, balance, and each element has purpose."}</p>
        </div>
        <div className="mt-ds-xl flex items-center justify-between gap-ds-lg" data-oid="71bfd6f086">
          <p className="type-caption uppercase text-foreground/65" data-oid="d1ce7941e0">Selected films / 01—03</p>
          <div className="flex gap-ds-sm" data-oid="d2fee93018">
            <button type="button" aria-label="Previous video projects" aria-controls="video-projects" disabled={!carousel.canGoBack} onClick={() => carousel.move(-1)} className="ds-button ds-button-secondary size-12 rounded-full border-foreground/30 bg-transparent p-ds-sm text-foreground hover:bg-foreground hover:text-background" data-oid="5796ad9628"><ArrowLeft className="size-5" data-oid="81832b5bb5" /></button>
            <button type="button" aria-label="Next video projects" aria-controls="video-projects" disabled={!carousel.canGoForward} onClick={() => carousel.move(1)} className="ds-button ds-button-secondary size-12 rounded-full border-foreground/30 bg-transparent p-ds-sm text-foreground hover:bg-foreground hover:text-background" data-oid="92a42fd9d7"><ArrowRight className="size-5" data-oid="d2bd6c34f4" /></button>
          </div>
        </div>
        <div id="video-projects" ref={carousel.trackRef} onScroll={carousel.onScroll} onKeyDown={carousel.onKeyDown} tabIndex={0} role="region" aria-roledescription="carousel" aria-label="Video editing projects. One project per slide. Use arrow keys to browse." className="sol-project-carousel mx-auto mt-ds-lg flex w-full max-w-[120rem] items-start gap-ds-lg overflow-x-auto overscroll-x-contain py-ds-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground" data-oid="423c8d7a80">
          <article className="min-w-0 shrink-0 basis-full" data-oid="622eab2c0d">
            <div className="aspect-video w-full overflow-hidden rounded-md border border-foreground/20 bg-muted" data-oid="df703b7350">
              <CursorSafeEmbed>
                <iframe src="https://drive.google.com/file/d/1e4wBIolycVUZiJWxzBwB796-RpQBVDSK/preview" title="Eyes Open music video — play preview" loading="lazy" allow="fullscreen; encrypted-media; picture-in-picture" allowFullScreen className="block h-full w-full border-0" data-oid="9052e6a3e3" />
              </CursorSafeEmbed>
            </div>
            <div className="mt-ds-lg flex items-start justify-between gap-ds-md" data-oid="4a896488be">
              <div className="min-w-0" data-oid="c4e9284cb3">
                <p className="type-caption mb-ds-sm uppercase text-foreground/60" data-oid="27b6351587" style={{ color: "#ff3400" }}>Music video / THORN</p>
                <h3 className="type-heading" data-oid="f0fcf26057"><button
                    type="button"
                    aria-haspopup="dialog"
                    onKeyDownCapture={(event) => {
                      if (!event.currentTarget.isContentEditable || event.key !== " " || event.ctrlKey || event.metaKey || event.altKey) return;
                      // While the visual editor owns this label, insert a space
                      // instead of letting the native button consume the key.
                      // insertText preserves the caret, undo history and input events.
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
                      openProject({ title: '“Eyes Open” Music Video', notes: <EyesOpenNotes />, appearance: "video", preview: <VideoProjectPreview src="https://drive.google.com/file/d/1e4wBIolycVUZiJWxzBwB796-RpQBVDSK/preview" title="Eyes Open music video" /> });
                    }}
                    className="max-w-full cursor-pointer text-left hover:underline focus-visible:outline-2 focus-visible:outline-foreground"
                    data-oid="53957f3420"
                    style={{ whiteSpace: "pre-wrap" }}>{"“EYES OPEN” "}
                  </button></h3>
              </div>
              <span className="type-caption shrink-0 text-foreground/65" data-oid="ab9ce24b68">V—01 <ArrowUpRight className="mt-ds-sm ml-auto size-5" data-oid="e7d7f56a77" /></span>
            </div>
          </article>
          <article className="min-w-0 shrink-0 basis-full" data-oid="bfe49a584c">
            <div className="aspect-video w-full overflow-hidden rounded-md border border-foreground/20 bg-muted" data-oid="bcc8991a25">
              <CursorSafeEmbed>
                <iframe src="https://drive.google.com/file/d/1z-tqoaxA8rPoPuf4YlDF7f5ICmmjhAZQ/preview" title="Live Session Podcast EP. 1 — play preview" loading="lazy" allow="fullscreen; encrypted-media; picture-in-picture" allowFullScreen className="block h-full w-full border-0" data-oid="8fdd70f68d" />
              </CursorSafeEmbed>
            </div>
            <div className="mt-ds-lg flex items-start justify-between gap-ds-md" data-oid="34368b52c9">
              <div className="min-w-0" data-oid="34ef3704f7">
                <p className="type-caption mb-ds-sm uppercase text-foreground/60" data-oid="7177a97d8c" style={{ color: "#ff3500" }}>Podcast / Dad Squad Solutions</p>
                <h3 className="type-heading" data-oid="4eb3ef66e9"><button type="button" aria-haspopup="dialog" data-oid="7a7b865e8a" {...carouselTitleEditingProps} style={{ whiteSpace: "pre-wrap" }} onClick={() => openProject({ title: "Live Session Podcast EP. 1", notes: <LiveSessionNotes />, appearance: "video", preview: <VideoProjectPreview src="https://drive.google.com/file/d/1z-tqoaxA8rPoPuf4YlDF7f5ICmmjhAZQ/preview" title="Live Session Podcast EP. 1" /> })} className="cursor-pointer text-left hover:underline focus-visible:outline-2 focus-visible:outline-foreground" data-oid-component="7a7b865e8a" data-oid-attr-dynamic="placeholder">Live Session / EP. 1</button></h3>
              </div>
              <span className="type-caption shrink-0 text-foreground/65" data-oid="d9665f7a9a">V—02 <ArrowUpRight className="mt-ds-sm ml-auto size-5" data-oid="8eb8920aba" /></span>
            </div>
          </article>
          <article className="min-w-0 shrink-0 basis-full" data-oid="a611b3ba02">
            <button type="button" aria-haspopup="dialog" aria-label="Explore City in Blue concept and notes" onClick={() => openProject({ title: "City in Blue", notes: <CityInBlueNotes />, appearance: "video" })} className="group relative block aspect-video w-full cursor-pointer overflow-hidden rounded-md border border-foreground/20 bg-muted text-foreground focus-visible:outline-2 focus-visible:outline-foreground" data-oid="1d9ff9b3ad">
              <img src={assetPath("mercury-stock/adobe-stock-266747790-efcc491ac1ef.jpg")} alt="Sculptural geometry of a contemporary building" loading="lazy" className="h-full w-full object-cover grayscale" onError={(event) => {event.currentTarget.hidden = true;}} data-oid="6157ff8f12" />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" data-oid="faeb581dce" />
              <span className="type-caption absolute bottom-ds-lg left-ds-lg uppercase" data-oid="66807cf6fe">City in Blue / Visual concept</span>
              <ArrowUpRight className="absolute right-ds-lg bottom-ds-lg size-6" data-oid="805b508d8a" />
            </button>
            <div className="mt-ds-lg flex items-start justify-between gap-ds-md" data-oid="44cbefc602">
              <div className="min-w-0" data-oid="2a26b0e349">
                <p className="type-caption mb-ds-sm uppercase text-foreground/60" data-oid="0a2f7f8a4f">Brand film / Visual development</p>
                <h3 className="type-heading" data-oid="7e3ba5546f"><button type="button" aria-haspopup="dialog" data-oid="e59f253912" {...carouselTitleEditingProps} style={{ whiteSpace: "pre-wrap" }} onClick={() => openProject({ title: "City in Blue", notes: <CityInBlueNotes />, appearance: "video" })} className="cursor-pointer text-left hover:underline focus-visible:outline-2 focus-visible:outline-foreground" data-oid-component="e59f253912" data-oid-attr-dynamic="placeholder">City in Blue</button></h3>
              </div>
              <span className="type-caption text-foreground/65" data-oid="853e02d06c">V—03</span>
            </div>
          </article>
        </div>
        <ProjectCarouselScrollbar trackRef={carousel.trackRef} controls="video-projects" label="Scroll video editing projects" className="mx-auto max-w-[120rem]" />
        <VerticalReelsCarousel />
        <div className="mt-ds-xl flex flex-wrap justify-between gap-ds-md border-t border-foreground/20 pt-ds-lg" data-oid="d7bec8dbe8">
          <p className="type-caption uppercase text-foreground/60" data-oid="2074fdbc3c">Every cut has a reason.</p>
          <p className="type-caption uppercase text-foreground/60" data-oid="aafe9df23f">Premiere Pro / After Effects / Sound & color</p>
        </div>
      </div>
    </section>);

}