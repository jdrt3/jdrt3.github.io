import type { CSSProperties } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Film } from "lucide-react";
import { assetPath } from "../lib/assetPath";
import { useProject } from "./ProjectContext";
import { useProjectCarousel } from "./useProjectCarousel";
import { VerticalReelsCarousel } from "./VerticalReelsCarousel";
import { VideoAtmosphere } from "./VideoAtmosphere";
import { VideoProjectPreview } from "./VideoProjectPreview";

export function VideoSection() {
  const openProject = useProject();
  const carousel = useProjectCarousel();

  return (
    <section id="video" className="relative isolate overflow-hidden scroll-mt-ds-3xl bg-foreground py-ds-2xl text-accent lg:scroll-mt-ds-2xl lg:py-ds-3xl" data-oid="fb968237ac" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" style={{ backgroundColor: "#080808", "--accent": "#ffffff", "--foreground": "#ffffff", "--ring": "#ffffff", "--accent-foreground": "var(--background)" } as CSSProperties}>
      <VideoAtmosphere />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ backgroundColor: "rgba(0, 0, 0, 0.88)" }} data-oid="cba407374e" />
      <div className="relative z-10 mx-auto min-w-0 max-w-[1920px] px-ds-md sm:px-ds-lg md:px-ds-2xl" data-oid="a4b8b6f072">
        <div className="flex items-center justify-between border-t border-accent/30 pt-ds-md" data-oid="5130c96065">
          <p className="type-label uppercase" data-oid="1294ed013d" style={{ color: "#ffffff" }}>01 / The cut</p>
          <Film className="size-5" aria-hidden="true" data-oid="0b27c34e42" />
        </div>
        <div className="mt-ds-xl grid items-end gap-ds-lg lg:grid-cols-12" data-oid="c1a66d7490">
          <h2 className="type-heading min-w-0 lg:col-span-8 lg:font-display lg:text-display lg:font-extrabold" data-oid="72f13c0b29" style={{ color: "#ffffff" }}>{"VIDEO EDITING"}</h2>
          <p className="type-body max-w-md lg:col-span-4" data-oid="216314dd05" style={{ color: "#ffffff" }}>Finding the feeling between the frames. Films with rhythm, stories with purpose, and cuts that stay with you.</p>
        </div>

        <div className="mt-ds-xl flex flex-col items-start justify-between gap-ds-md sm:flex-row sm:items-center" data-oid="efc92a00c0">
          <p className="type-caption uppercase" data-oid="69a1ad1ecf" style={{ color: "#ffffff" }}>03 projects / Click a title for preview + notes</p>
          <div className="flex shrink-0 self-end gap-ds-sm sm:self-auto" data-oid="b110cb2ea9">
            <button type="button" aria-label="Previous video editing projects" aria-controls="video-projects" disabled={!carousel.canGoBack} onClick={() => carousel.move(-1)} className="ds-button ds-button-secondary size-12 shrink-0 rounded-full border-accent/40 bg-transparent p-ds-sm text-accent hover:border-accent hover:bg-accent hover:text-background focus-visible:outline-accent" data-oid="418435c4f3"><ArrowLeft className="size-5" aria-hidden="true" data-oid="ddc484e7e9" /></button>
            <button type="button" aria-label="Next video editing projects" aria-controls="video-projects" disabled={!carousel.canGoForward} onClick={() => carousel.move(1)} className="ds-button ds-button-secondary size-12 shrink-0 rounded-full border-accent/40 bg-transparent p-ds-sm text-accent hover:border-accent hover:bg-accent hover:text-background focus-visible:outline-accent" data-oid="b27aeef253"><ArrowRight className="size-5" aria-hidden="true" data-oid="472d05630f" /></button>
          </div>
        </div>
        <div id="video-projects" ref={carousel.trackRef} onScroll={carousel.onScroll} onKeyDown={carousel.onKeyDown} tabIndex={0} role="region" aria-roledescription="carousel" aria-label="Video editing projects. Scroll horizontally or use the left and right arrow keys." className="sol-project-carousel mt-ds-lg flex items-start gap-ds-lg overflow-x-auto overscroll-x-contain py-ds-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" style={{ scrollSnapType: "none", scrollBehavior: "auto" }} data-oid="3964f1076b">
          <article className="min-w-0 shrink-0 basis-[86%] snap-start md:basis-[45%]" data-oid="5bdcc01631">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-[calc(var(--radius-xl)*4)] bg-accent" data-oid="311f71d547">
              <iframe
                src="https://drive.google.com/file/d/1e4wBIolycVUZiJWxzBwB796-RpQBVDSK/preview"
                title="Video 01 — click to play"
                loading="lazy"
                allow="fullscreen; encrypted-media; picture-in-picture"
                allowFullScreen
                className="block h-full w-full border-0" data-oid="252236d868" />
              
            </div>
            <div className="mt-ds-lg flex items-start justify-between gap-ds-md" data-oid="0692d19728">
              <div data-oid="9ac12aa833"><h3 className="type-heading" data-oid="d121e743f6" style={{ color: "#ffffff" }}><button type="button" aria-haspopup="dialog" onClick={() => openProject({ title: '"Eyes Open" Music Video', discipline: "Video editing / THORN", format: "Music video / Landscape", status: "Selected work", appearance: "video", description: 'The music video for THORN’s “Eyes Open.” Watch the full edit and explore the connection between the music and its visual story.', preview: <VideoProjectPreview src="https://drive.google.com/file/d/1e4wBIolycVUZiJWxzBwB796-RpQBVDSK/preview" title='"Eyes Open" Music Video' /> })} className="ds-button ds-button-secondary type-heading min-h-0 justify-start whitespace-normal rounded-none border-0 bg-transparent p-0 text-left text-inherit hover:translate-y-0 hover:bg-transparent hover:text-inherit hover:underline focus-visible:outline-accent" data-oid="8c50b4f1b6">{"\"Eyes Open\" Music Video"}</button></h3><p className="type-caption mt-ds-sm uppercase" data-oid="b566a366e3" style={{ color: "#ffffff" }}>{"THORN"}</p></div>
              <span className="type-caption pt-ds-sm" data-oid="27ddb46f4a" style={{ color: "#ffffff" }}>V—01</span>
            </div>
          </article>

          <article className="min-w-0 shrink-0 basis-[86%] snap-start md:basis-[45%]" data-oid="622eab2c0d">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-[calc(var(--radius-xl)*4)] bg-accent" data-oid="df703b7350">
              <iframe
                src="https://drive.google.com/file/d/1z-tqoaxA8rPoPuf4YlDF7f5ICmmjhAZQ/preview"
                title="Video 02 — click to play"
                loading="lazy"
                allow="fullscreen; encrypted-media; picture-in-picture"
                allowFullScreen
                className="block h-full w-full border-0" data-oid="bc2ff6706d" />
            </div>
            <div className="mt-ds-lg flex items-start justify-between gap-ds-sm" data-oid="bbdb26d599">
              <div data-oid="1386bd26de"><h3 className="type-heading" data-oid="238f0dce70" style={{ color: "#ffffff" }}><button type="button" aria-haspopup="dialog" onClick={() => openProject({ title: "Live Session Podcast EP. 1", discipline: "Video editing / Dad Squad Solutions", format: "Podcast / Landscape", status: "Selected work", appearance: "video", description: "Episode one of the Live Session Podcast for Dad Squad Solutions. Watch the session in a larger player, with the conversation at the center of the edit.", preview: <VideoProjectPreview src="https://drive.google.com/file/d/1z-tqoaxA8rPoPuf4YlDF7f5ICmmjhAZQ/preview" title="Live Session Podcast EP. 1" /> })} className="ds-button ds-button-secondary type-heading min-h-0 justify-start whitespace-normal rounded-none border-0 bg-transparent p-0 text-left text-inherit hover:translate-y-0 hover:bg-transparent hover:text-inherit hover:underline focus-visible:outline-accent" data-oid="6847847563">Live Session Podcast EP. 1</button></h3><p className="type-caption mt-ds-sm uppercase" data-oid="8195bac8eb" style={{ color: "#ffffff" }}>{"DAD SQUAD SOLUTIONS"}</p></div>
              <span className="type-caption shrink-0 pt-ds-sm" data-oid="51448ef793" style={{ color: "#ffffff" }}>V—02</span>
            </div>
          </article>

          <article className="min-w-0 shrink-0 basis-[86%] snap-start md:basis-[45%]" data-oid="bfe49a584c">
            <button type="button" aria-label="View City in Blue project" onClick={() => openProject({ title: "City in Blue", discipline: "Video editing", format: "Brand film / 16:9 + 9:16", description: "A visual love letter to urban geometry. This brand-film concept pairs architectural detail with precise cuts, layered sound and an unmistakably blue point of view." })} className="group relative isolate block aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-[calc(var(--radius-xl)*4)] bg-background text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" data-oid="06a73bac50">
              <img src={assetPath("mercury-stock/adobe-stock-266747790-efcc491ac1ef.jpg")} alt="Sculptural lines of a contemporary office building" className="h-full w-full object-cover grayscale mix-blend-screen transition-transform duration-500 group-hover:scale-105" onError={(event) => {event.currentTarget.hidden = true;}} data-oid="8fdd70f68d" />
              <span className="type-caption absolute left-ds-lg top-ds-lg border border-foreground/60 bg-background/70 px-ds-sm py-ds-xs uppercase" data-oid="a4d5eae063" style={{ color: "#ffffff" }}>Brand film / Concept</span>
              <span className="absolute bottom-ds-lg right-ds-lg flex size-10 items-center justify-center rounded-full bg-foreground text-background transition-transform group-hover:-translate-y-1" data-oid="070a4b55fc"><ArrowUpRight className="size-5" data-oid="77c61e1c4e" /></span>
            </button>
            <div className="mt-ds-lg flex items-start justify-between gap-ds-sm" data-oid="8ba0308c03">
              <div data-oid="920f6e3eab"><h3 className="type-heading" data-oid="7e2eb02303" style={{ color: "#ffffff" }}><button type="button" aria-haspopup="dialog" onClick={() => openProject({ title: "City in Blue", discipline: "Video editing", format: "Brand film / 16:9 + 9:16", appearance: "video", description: "A visual love letter to urban geometry. This brand-film concept pairs architectural detail with precise cuts, layered sound and an unmistakably blue point of view. The film preview is coming soon." })} className="ds-button ds-button-secondary type-heading min-h-0 justify-start whitespace-normal rounded-none border-0 bg-transparent p-0 text-left text-inherit hover:translate-y-0 hover:bg-transparent hover:text-inherit hover:underline focus-visible:outline-accent" data-oid="aa05d8f7c0">City in Blue</button></h3><p className="type-caption mt-ds-sm uppercase" data-oid="856c10640b" style={{ color: "#ffffff" }}>Editing · Sound design</p></div>
              <span className="type-caption shrink-0 pt-ds-sm" data-oid="8d2adb05ea" style={{ color: "#ffffff" }}>V—03</span>
            </div>
          </article>
        </div>
        <VerticalReelsCarousel />
        <div className="mt-ds-2xl flex flex-wrap items-center justify-between gap-ds-md border-t border-accent/25 pt-ds-lg" data-oid="b0267db6ad">
          <p className="type-caption uppercase" data-oid="6e296765d0" style={{ color: "#ffffff" }}>A story is only as good as the way it feels.</p>
          <p className="type-caption uppercase" data-oid="67fffa7928" style={{ color: "#ffffff" }}>Premiere Pro / DaVinci Resolve</p>
        </div>
      </div>
    </section>);

}