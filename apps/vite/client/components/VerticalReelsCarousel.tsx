import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useProjectCarousel } from "./useProjectCarousel";
import { ProjectCarouselScrollbar } from "./ProjectCarouselScrollbar";
import { useProject } from "./ProjectContext";
import { VideoProjectPreview } from "./VideoProjectPreview";
import { AdjustmentNotes, RedBullNotes, ReelFiveNotes, StorefrontNotes, SwingTradingNotes } from "./ReelProjectNotes";
import { carouselTitleEditingProps } from "./carouselTitleEditing";
import { CursorSafeEmbed } from "./CursorSafeEmbed";

export function VerticalReelsCarousel() {
  const carousel = useProjectCarousel();
  const openProject = useProject();
  return (
    <section aria-labelledby="vertical-reels-title" className="mt-ds-2xl border-t border-foreground/20 pt-ds-xl" data-oid="08bc70519b" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="flex flex-wrap items-end justify-between gap-ds-lg" data-oid="c29487789f">
        <div data-oid="a7b3ac50b5">
          
          <h3 id="vertical-reels-title" className="type-heading text-foreground" data-oid="ee54f97b84">Small screen. Full story.</h3>
          <p className="type-body mt-ds-sm text-foreground/70" data-oid="447944ad27">{"A collection of vertical short-form content I worked on."}</p>
        </div>
        <div className="flex items-center gap-ds-lg" data-oid="8e1dc36e7d">
          
          <div className="flex gap-ds-sm" data-oid="fa52b08667">
            <button type="button" aria-label="Previous vertical reels" aria-controls="vertical-reels" disabled={!carousel.canGoBack} onClick={() => carousel.move(-1)} className="ds-button ds-button-secondary size-12 rounded-full border-foreground/30 bg-transparent p-ds-sm text-foreground hover:bg-foreground hover:text-background" data-oid="a406f7fe02"><ArrowLeft className="size-5" data-oid="73f2d1b686" /></button>
            <button type="button" aria-label="Next vertical reels" aria-controls="vertical-reels" disabled={!carousel.canGoForward} onClick={() => carousel.move(1)} className="ds-button ds-button-secondary size-12 rounded-full border-foreground/30 bg-transparent p-ds-sm text-foreground hover:bg-foreground hover:text-background" data-oid="a53ef4b61c"><ArrowRight className="size-5" data-oid="547f742653" /></button>
          </div>
        </div>
      </div>
      <div id="vertical-reels" ref={carousel.trackRef} onScroll={carousel.onScroll} onKeyDown={carousel.onKeyDown} tabIndex={0} role="region" aria-roledescription="carousel" aria-label="Five vertical reels. Use arrow keys to browse." className="sol-project-carousel mt-ds-xl flex items-start gap-ds-lg overflow-x-auto overscroll-x-contain pb-ds-lg pt-ds-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground" data-oid="069a45af79">
        <article className="min-w-0 shrink-0 basis-[78%] sm:basis-[40%] lg:basis-[22%]" data-oid="b6277aad59">
          <div className="aspect-[9/16] overflow-hidden rounded-md border border-foreground/20 bg-muted" data-oid="de525ea377">
            <CursorSafeEmbed>
              <iframe src="https://drive.google.com/file/d/1sQ3moJN8J14cz1f8xh9vmCuovrxKLQq9/preview" title="RedBull Case Study — play preview" loading="lazy" allow="fullscreen; encrypted-media; picture-in-picture" allowFullScreen className="block h-full w-full border-0" data-oid="d865eec84f" />
            </CursorSafeEmbed>
          </div>
          <p className="type-caption mb-ds-sm mt-ds-lg uppercase text-foreground/60" data-oid="1dcbc7f36f" style={{ fontFamily: "Poppins", fontWeight: "700", color: "#ff6a00" }}>01 / Brand energy</p>
          <h4 className="type-body font-bold" data-oid="037ec8f119"><button type="button" aria-haspopup="dialog" data-oid="7eec2af0b8" {...carouselTitleEditingProps} style={{ whiteSpace: "pre-wrap" }} onClick={() => openProject({ title: "RedBull Case Study", notes: <RedBullNotes />, appearance: "video", preview: <VideoProjectPreview src="https://drive.google.com/file/d/1sQ3moJN8J14cz1f8xh9vmCuovrxKLQq9/preview" title="RedBull Case Study" portrait /> })} className="flex w-full cursor-pointer items-start justify-between gap-ds-sm text-left text-foreground hover:underline" data-oid-component="7eec2af0b8" data-oid-attr-dynamic="placeholder">{"REDBULL BRAND CASE STUDY "}<ArrowUpRight className="size-5 shrink-0" data-oid="8fe8a7bbbf" /></button></h4>
        </article>
        <article className="min-w-0 shrink-0 basis-[78%] sm:basis-[40%] lg:basis-[22%]" data-oid="a901d61438">
          <div className="aspect-[9/16] overflow-hidden rounded-md border border-foreground/20 bg-muted" data-oid="f101e2b304">
            <CursorSafeEmbed>
              <iframe src="https://drive.google.com/file/d/1BMawbAQWUw4RVPun2lDQ8iuHEHbZB_t9/preview" title="Storefront Reveal — play preview" loading="lazy" allow="fullscreen; encrypted-media; picture-in-picture" allowFullScreen className="block h-full w-full border-0" data-oid="235c5974f8" />
            </CursorSafeEmbed>
          </div>
          <p className="type-caption mb-ds-sm mt-ds-lg uppercase text-foreground/60" data-oid="e0ff3e5a14" style={{ fontFamily: "Poppins", fontWeight: "700", color: "#ff6a00" }}>02 / Crustie Boy</p>
          <h4 className="type-body font-bold" data-oid="91ca180b81"><button type="button" aria-haspopup="dialog" data-oid="add61e46c5" {...carouselTitleEditingProps} style={{ whiteSpace: "pre-wrap" }} onClick={() => openProject({ title: "Storefront Reveal", notes: <StorefrontNotes />, appearance: "video", preview: <VideoProjectPreview src="https://drive.google.com/file/d/1BMawbAQWUw4RVPun2lDQ8iuHEHbZB_t9/preview" title="Storefront Reveal" portrait /> })} className="flex w-full cursor-pointer items-start justify-between gap-ds-sm text-left text-foreground hover:underline" data-oid-component="add61e46c5" data-oid-attr-dynamic="placeholder">{"STOREFRONT REVEAL"}<ArrowUpRight className="size-5 shrink-0" data-oid="1094cd3946" /></button></h4>
        </article>
        <article className="min-w-0 shrink-0 basis-[78%] sm:basis-[40%] lg:basis-[22%]" data-oid="1642ebf8f3">
          <div className="aspect-[9/16] overflow-hidden rounded-md border border-foreground/20 bg-muted" data-oid="0c65739a08">
            <CursorSafeEmbed>
              <iframe src="https://drive.google.com/file/d/1il8THsjP64vAWH03gktLsV0jHKunX9I9/preview" title="Swing Trading Promo — play preview" loading="lazy" allow="fullscreen; encrypted-media; picture-in-picture" allowFullScreen className="block h-full w-full border-0" data-oid="02a1a26047" />
            </CursorSafeEmbed>
          </div>
          <p className="type-caption mb-ds-sm mt-ds-lg uppercase text-foreground/60" data-oid="ea4c04f3e7" style={{ fontFamily: "Poppins", color: "#ff6a00", fontWeight: "700" }}>03 / Promotional edit</p>
          <h4 className="type-body font-bold" data-oid="ef5d790740"><button type="button" aria-haspopup="dialog" data-oid="85dab5546e" {...carouselTitleEditingProps} style={{ whiteSpace: "pre-wrap" }} onClick={() => openProject({ title: "Swing Trading Promo", notes: <SwingTradingNotes />, appearance: "video", preview: <VideoProjectPreview src="https://drive.google.com/file/d/1il8THsjP64vAWH03gktLsV0jHKunX9I9/preview" title="Swing Trading Promo" portrait /> })} className="flex w-full cursor-pointer items-start justify-between gap-ds-sm text-left text-foreground hover:underline" data-oid-component="85dab5546e" data-oid-attr-dynamic="placeholder">{"SWING TRADING UNIVERSITY PROMO"}<ArrowUpRight className="size-5 shrink-0" data-oid="21f71b51b8" /></button></h4>
        </article>
        <article className="min-w-0 shrink-0 basis-[78%] sm:basis-[40%] lg:basis-[22%]" data-oid="b5067775cc">
          <div className="aspect-[9/16] overflow-hidden rounded-md border border-foreground/20 bg-muted" data-oid="a293c9a21d">
            <CursorSafeEmbed>
              <iframe src="https://drive.google.com/file/d/1eDAWGDgFBvgJJlwKuKZJznpvdnWWRhSM/preview" title="Adjustment song promo — play preview" loading="lazy" allow="fullscreen; encrypted-media; picture-in-picture" allowFullScreen className="block h-full w-full border-0" data-oid="d53ce87f6d" />
            </CursorSafeEmbed>
          </div>
          <p className="type-caption mb-ds-sm mt-ds-lg uppercase text-foreground/60" data-oid="118f03a3fe" style={{ fontFamily: "Poppins", color: "#ff6a00", fontWeight: "700" }}>04 / Music in motion</p>
          <h4 className="type-body font-bold" data-oid="1a13d1e63b"><button type="button" aria-haspopup="dialog" data-oid="be4a6888b4" {...carouselTitleEditingProps} style={{ whiteSpace: "pre-wrap" }} onClick={() => openProject({ title: '“Adjustment” Song Promo', notes: <AdjustmentNotes />, appearance: "video", preview: <VideoProjectPreview src="https://drive.google.com/file/d/1eDAWGDgFBvgJJlwKuKZJznpvdnWWRhSM/preview" title="Adjustment Song Promo" portrait /> })} className="flex w-full cursor-pointer items-start justify-between gap-ds-sm text-left text-foreground hover:underline" data-oid-component="be4a6888b4" data-oid-attr-dynamic="placeholder">{"\"ADJUSTMENT\" SONG PROMO"}<ArrowUpRight className="size-5 shrink-0" data-oid="ac1579e0fc" /></button></h4>
        </article>
        <article className="min-w-0 shrink-0 basis-[78%] sm:basis-[40%] lg:basis-[22%]" data-oid="230f018f4b">
          <div className="aspect-[9/16] overflow-hidden rounded-md border border-foreground/20 bg-muted" data-oid="fe32b41057">
            <CursorSafeEmbed>
              <iframe src="https://drive.google.com/file/d/1kEVwq6RLlNdy3FbV_UQifbBj5NBHsFhH/preview" title="Reel 05 — play preview" loading="lazy" allow="fullscreen; encrypted-media; picture-in-picture" allowFullScreen className="block h-full w-full border-0" data-oid="291bd1f403" />
            </CursorSafeEmbed>
          </div>
          <p className="type-caption mb-ds-sm mt-ds-lg uppercase text-foreground/60" data-oid="06f8c27042" style={{ fontFamily: "Poppins" }}>05 / Vertical edit</p>
          <h4 className="type-body font-bold" data-oid="098ef019c8"><button type="button" aria-haspopup="dialog" data-oid="67004617e9" {...carouselTitleEditingProps} style={{ whiteSpace: "pre-wrap" }} onClick={() => openProject({ title: "Reel 05", notes: <ReelFiveNotes />, appearance: "video", preview: <VideoProjectPreview src="https://drive.google.com/file/d/1kEVwq6RLlNdy3FbV_UQifbBj5NBHsFhH/preview" title="Reel 05" portrait /> })} className="flex w-full cursor-pointer items-start justify-between gap-ds-sm text-left text-foreground hover:underline" data-oid-component="67004617e9" data-oid-attr-dynamic="placeholder">{"DESIGNING A COFFEE BRAND'S IDENTITY"}<ArrowUpRight className="size-5 shrink-0" data-oid="65d792aae7" /></button></h4>
        </article>
      </div>
      <ProjectCarouselScrollbar trackRef={carousel.trackRef} controls="vertical-reels" label="Scroll vertical reels" />
    </section>);

}