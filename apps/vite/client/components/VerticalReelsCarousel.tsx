import { ArrowLeft, ArrowRight, Film, MousePointer2 } from "lucide-react";
import { useProjectCarousel } from "./useProjectCarousel";
import { useProject } from "./ProjectContext";
import { VideoProjectPreview } from "./VideoProjectPreview";

export function VerticalReelsCarousel() {
  const carousel = useProjectCarousel();
  const openProject = useProject();

  return (
    <section aria-labelledby="vertical-reels-title" className="mt-ds-2xl border-t border-accent/25 pt-ds-xl" data-oid="db2ae0f2dc" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="flex flex-wrap items-end justify-between gap-ds-lg" data-oid="3b48449400">
        <div data-oid="82e3398de9">
          <p className="type-caption mb-ds-sm uppercase" data-oid="d036581b74" style={{ color: "#ffffff" }}>The short-form collection</p>
          <h3 id="vertical-reels-title" className="type-heading" data-oid="94ffadaa29" style={{ color: "#ffffff" }}>{"VERTICAL REELS"}</h3>
          <p className="type-body mt-ds-sm max-w-xl" data-oid="d104c253c6" style={{ color: "#ffffff" }}>Small screen. Full story. A collection of vertical edits, ready when you are.</p>
        </div>
        <div className="flex items-center gap-ds-lg" data-oid="babf4976de">
          <p className="type-caption hidden text-right uppercase sm:block" data-oid="447944ad27" style={{ color: "#ffffff" }}>{"Scroll to see\neverything\n"}<br data-oid="e5f4306330" />{""}</p>
          <div className="flex shrink-0 gap-ds-sm" data-oid="1e6b4535c3">
            <button type="button" aria-label="Previous vertical reels" aria-controls="vertical-reels" disabled={!carousel.canGoBack} onClick={() => carousel.move(-1)} className="ds-button ds-button-secondary size-12 shrink-0 rounded-full border-accent/40 bg-transparent p-ds-sm text-accent hover:border-accent hover:bg-accent hover:text-background focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-30" data-oid="bd8562fbb3">
              <ArrowLeft className="size-5" aria-hidden="true" data-oid="3ddda9a55d" />
            </button>
            <button type="button" aria-label="Next vertical reels" aria-controls="vertical-reels" disabled={!carousel.canGoForward} onClick={() => carousel.move(1)} className="ds-button ds-button-secondary size-12 shrink-0 rounded-full border-accent/40 bg-transparent p-ds-sm text-accent hover:border-accent hover:bg-accent hover:text-background focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-30" data-oid="a406f7fe02">
              <ArrowRight className="size-5" aria-hidden="true" data-oid="d29911fdf1" />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-ds-lg flex flex-wrap items-center justify-between gap-ds-sm border-b border-accent/20 pb-ds-md" data-oid="8a56549e16">
        <p id="reels-playback-note" className="type-caption flex items-center gap-ds-sm" data-oid="f96dfc8c28" style={{ color: "#ffffff" }}><MousePointer2 className="size-4 shrink-0" aria-hidden="true" data-oid="f3401d3b29" />Play a preview, or click its title for video + notes</p>
        
      </div>

      <div id="vertical-reels" ref={carousel.trackRef} onScroll={carousel.onScroll} onKeyDown={carousel.onKeyDown} tabIndex={0} role="region" aria-roledescription="carousel" aria-label="Six vertical reels: five videos and one upcoming project. Scroll horizontally or use the left and right arrow keys." aria-describedby="reels-playback-note" className="sol-project-carousel mt-ds-lg flex snap-x snap-mandatory items-start gap-ds-lg overflow-x-auto overscroll-x-contain pb-ds-lg pt-ds-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" data-oid="8583abbd12">
        <article aria-labelledby="reel-01-title" className="min-w-0 shrink-0 basis-[82%] snap-start sm:basis-[44%] lg:basis-[23%]" data-oid="a901d61438">
          <div className="overflow-hidden rounded-[calc(var(--radius-xl)*4)] border border-accent/20 bg-accent/5 p-ds-sm shadow-lg shadow-accent/5" data-oid="f101e2b304">
            <div className="flex items-center justify-between gap-ds-sm px-ds-md pb-ds-sm pt-ds-xs" data-oid="235c5974f8">
              <span className="type-caption" data-oid="3aba75abc7" style={{ color: "#ffffff", whiteSpace: "pre-wrap" }}>{"\n"}</span>
              <span className="type-caption uppercase" data-oid="a951452758" style={{ color: "#ffffff", whiteSpace: "pre-wrap" }}>{"\n"}</span>
            </div>
            <div className="aspect-[9/16] overflow-hidden rounded-[calc(var(--radius-xl)*3)] bg-accent/10" data-oid="df23c6e494">
              <iframe
                src="https://drive.google.com/file/d/1sQ3moJN8J14cz1f8xh9vmCuovrxKLQq9/preview"
                title="Reel 01 — click to play"
                loading="lazy"
                allow="fullscreen; encrypted-media; picture-in-picture"
                allowFullScreen
                className="block h-full w-full border-0" data-oid="f5f8653514" />
              
            </div>
          </div>
          <div className="px-ds-sm pt-ds-lg" data-oid="118f03a3fe">
            <p className="type-caption mb-ds-sm uppercase" data-oid="7c6e3524e8" style={{ color: "#ffffff" }}>{"Vertical edit / Burnning concept"}</p>
            <h4 id="reel-01-title" className="type-heading" data-oid="8148048ded" style={{ whiteSpace: "pre-wrap", color: "#ffffff" }}><button type="button" aria-haspopup="dialog" onClick={() => openProject({ title: "RedBull Case Study", discipline: "Video editing / Burnning concept", format: "Vertical reel / 9:16", status: "Selected work", appearance: "video", description: "A vertical case-study edit for Burnning Concept centered on RedBull. A short-form presentation designed for portrait viewing; watch the complete reel here.", preview: <VideoProjectPreview src="https://drive.google.com/file/d/1sQ3moJN8J14cz1f8xh9vmCuovrxKLQq9/preview" title="RedBull Case Study" portrait /> })} className="ds-button ds-button-secondary type-heading min-h-0 justify-start whitespace-pre-wrap rounded-none border-0 bg-transparent p-0 text-left text-inherit hover:translate-y-0 hover:bg-transparent hover:text-inherit hover:underline focus-visible:outline-accent" data-oid="e5b904f6f8">{"RedBull Case \nStudy"}</button></h4>
          </div>
        </article>

        <article aria-labelledby="reel-02-title" className="min-w-0 shrink-0 basis-[82%] snap-start sm:basis-[44%] lg:basis-[23%]" data-oid="5f0c9d8159">
          <div className="overflow-hidden rounded-[calc(var(--radius-xl)*4)] border border-accent/20 bg-accent/5 p-ds-sm shadow-lg shadow-accent/5" data-oid="098ef019c8">
            <div className="flex items-center justify-between gap-ds-sm px-ds-md pb-ds-sm pt-ds-xs" data-oid="809e265a40">
              <span className="type-caption" data-oid="35430f49aa" style={{ color: "#ffffff", whiteSpace: "pre-wrap" }}>{"\n"}</span>
              <span className="type-caption uppercase" data-oid="ddab22e4bf" style={{ color: "#ffffff", whiteSpace: "pre-wrap" }}>{"\n"}</span>
            </div>
            <div className="aspect-[9/16] overflow-hidden rounded-[calc(var(--radius-xl)*3)] bg-accent/10" data-oid="670d562981">
              <iframe
                src="https://drive.google.com/file/d/1BMawbAQWUw4RVPun2lDQ8iuHEHbZB_t9/preview"
                title="Reel 02 — click to play"
                loading="lazy"
                allow="fullscreen; encrypted-media; picture-in-picture"
                allowFullScreen
                className="block h-full w-full border-0" data-oid="7867f2dab5" />
              
            </div>
          </div>
          <div className="px-ds-sm pt-ds-lg" data-oid="68a72bf713">
            <p className="type-caption mb-ds-sm uppercase" data-oid="ad7b78e3bc" style={{ color: "#ffffff" }}>{"Vertical edit / crustie boy"}</p>
            <h4 id="reel-02-title" className="type-heading" data-oid="c37f2d1028" style={{ whiteSpace: "pre-wrap", color: "#ffffff" }}><button type="button" aria-haspopup="dialog" onClick={() => openProject({ title: "Storefront Reveal", discipline: "Video editing / Crustie Boy", format: "Vertical reel / 9:16", status: "Selected work", appearance: "video", description: "A storefront reveal for Crustie Boy, presented as a vertical social edit. Watch the full reel for a closer look at the reveal.", preview: <VideoProjectPreview src="https://drive.google.com/file/d/1BMawbAQWUw4RVPun2lDQ8iuHEHbZB_t9/preview" title="Storefront Reveal" portrait /> })} className="ds-button ds-button-secondary type-heading min-h-0 justify-start whitespace-pre-wrap rounded-none border-0 bg-transparent p-0 text-left text-inherit hover:translate-y-0 hover:bg-transparent hover:text-inherit hover:underline focus-visible:outline-accent" data-oid="61172d4afa">{"Storefront\nReveal"}</button></h4>
          </div>
        </article>

        <article aria-labelledby="reel-03-title" className="min-w-0 shrink-0 basis-[82%] snap-start sm:basis-[44%] lg:basis-[23%]" data-oid="0b4f483fb4">
          <div className="overflow-hidden rounded-[calc(var(--radius-xl)*4)] border border-accent/20 bg-accent/5 p-ds-sm shadow-lg shadow-accent/5" data-oid="921cf351a2">
            <div className="flex items-center justify-between gap-ds-sm px-ds-md pb-ds-sm pt-ds-xs" data-oid="dc1a3a30f5">
              <span className="type-caption" data-oid="2428be3be5" style={{ color: "#ffffff", whiteSpace: "pre-wrap" }}>{"\n"}</span>
              <span className="type-caption uppercase" data-oid="6c72b0b85d" style={{ color: "#ffffff", whiteSpace: "pre-wrap" }}>{"\n"}</span>
            </div>
            <div className="aspect-[9/16] overflow-hidden rounded-[calc(var(--radius-xl)*3)] bg-accent/10" data-oid="2f9333e040">
              <iframe
                src="https://drive.google.com/file/d/1il8THsjP64vAWH03gktLsV0jHKunX9I9/preview"
                title="Reel 03 — click to play"
                loading="lazy"
                allow="fullscreen; encrypted-media; picture-in-picture"
                allowFullScreen
                className="block h-full w-full border-0" data-oid="a9f198132f" />
              
            </div>
          </div>
          <div className="px-ds-sm pt-ds-lg" data-oid="1b75be76ce">
            <p className="type-caption mb-ds-sm uppercase" data-oid="c9e17a15cd" style={{ color: "#ffffff" }}>{"Vertical edit / fullport university"}</p>
            <h4 id="reel-03-title" className="type-heading" data-oid="22a498428c" style={{ color: "#ffffff" }}><button type="button" aria-haspopup="dialog" onClick={() => openProject({ title: "Swing Trading Promo", discipline: "Video editing / Fullport University", format: "Vertical reel / 9:16", status: "Selected work", appearance: "video", description: "A short-form promotional edit for Fullport University’s swing trading content. Presented in a vertical frame for social viewing, with the complete promo available here.", preview: <VideoProjectPreview src="https://drive.google.com/file/d/1il8THsjP64vAWH03gktLsV0jHKunX9I9/preview" title="Swing Trading Promo" portrait /> })} className="ds-button ds-button-secondary type-heading min-h-0 justify-start whitespace-normal rounded-none border-0 bg-transparent p-0 text-left text-inherit hover:translate-y-0 hover:bg-transparent hover:text-inherit hover:underline focus-visible:outline-accent" data-oid="bcac80c23c">Swing Trading Promo</button></h4>
          </div>
        </article>

        <article aria-labelledby="reel-04-title" className="min-w-0 shrink-0 basis-[82%] snap-start sm:basis-[44%] lg:basis-[23%]" data-oid="0bce585f7e">
          <div className="overflow-hidden rounded-[calc(var(--radius-xl)*4)] border border-accent/20 bg-accent/5 p-ds-sm shadow-lg shadow-accent/5" data-oid="6d2bba3c9c">
            <div className="flex items-center justify-between gap-ds-sm px-ds-md pb-ds-sm pt-ds-xs" data-oid="6bcde5a4c7">
              <span className="type-caption" data-oid="407ffdd36e" style={{ color: "#ffffff", whiteSpace: "pre-wrap" }}>{"\n"}</span>
              
            </div>
            <div className="aspect-[9/16] overflow-hidden rounded-[calc(var(--radius-xl)*3)] bg-accent/10" data-oid="d42a8ba2a8">
              <iframe
                src="https://drive.google.com/file/d/1eDAWGDgFBvgJJlwKuKZJznpvdnWWRhSM/preview"
                title="Reel 04 — click to play"
                loading="lazy"
                allow="fullscreen; encrypted-media; picture-in-picture"
                allowFullScreen
                className="block h-full w-full border-0" data-oid="069c561132" />
              
            </div>
          </div>
          <div className="px-ds-sm pt-ds-lg" data-oid="b6c5d6feaf">
            <p className="type-caption mb-ds-sm uppercase" data-oid="0c0f884420" style={{ color: "#ffffff" }}>{"Vertical edit / THORN"}</p>
            <h4 id="reel-04-title" className="type-heading" data-oid="a537582e71" style={{ color: "#ffffff" }}><button type="button" aria-haspopup="dialog" onClick={() => openProject({ title: '"Adjustment" Song Promo', discipline: "Video editing / THORN", format: "Vertical reel / 9:16", status: "Selected work", appearance: "video", description: 'A vertical song promo for THORN’s “Adjustment.” A short-form companion to the track, bringing the music into a portrait-format edit.', preview: <VideoProjectPreview src="https://drive.google.com/file/d/1eDAWGDgFBvgJJlwKuKZJznpvdnWWRhSM/preview" title='"Adjustment" Song Promo' portrait /> })} className="ds-button ds-button-secondary type-heading min-h-0 justify-start whitespace-normal rounded-none border-0 bg-transparent p-0 text-left text-inherit hover:translate-y-0 hover:bg-transparent hover:text-inherit hover:underline focus-visible:outline-accent" data-oid="7b97a31b9e">{"\"Adjustment\" Song Promo"}</button></h4>
          </div>
        </article>

        <article aria-labelledby="reel-05-title" className="min-w-0 shrink-0 basis-[82%] snap-start sm:basis-[44%] lg:basis-[23%]" data-oid="963e6bf50a">
          <div className="overflow-hidden rounded-[calc(var(--radius-xl)*4)] border border-accent/20 bg-accent/5 p-ds-sm shadow-lg shadow-accent/5" data-oid="8fd2d7ceaf">
            <div className="flex items-center justify-between gap-ds-sm px-ds-md pb-ds-sm pt-ds-xs" data-oid="2901a3e5aa">
              <span className="type-caption" data-oid="1d6e66e632" style={{ color: "#ffffff" }}>R / 05</span>
              <span className="type-caption uppercase" data-oid="d049a898cc" style={{ color: "#ffffff" }}>Vertical film · 9:16</span>
            </div>
            <div className="aspect-[9/16] overflow-hidden rounded-[calc(var(--radius-xl)*3)] bg-accent/10" data-oid="c0bd088fcb">
              <iframe
                src="https://drive.google.com/file/d/1kEVwq6RLlNdy3FbV_UQifbBj5NBHsFhH/preview"
                title="Reel 05 — click to play"
                loading="lazy"
                allow="fullscreen; encrypted-media; picture-in-picture"
                allowFullScreen
                className="block h-full w-full border-0" data-oid="509c9cb361" />
            </div>
          </div>
          <div className="px-ds-sm pt-ds-lg" data-oid="ac3c6a29f3">
            <p className="type-caption mb-ds-sm uppercase" data-oid="7e4a75d581" style={{ color: "#ffffff" }}>Vertical edit / 05</p>
            <h4 id="reel-05-title" className="type-heading" data-oid="f6aaa14059" style={{ color: "#ffffff" }}><button type="button" aria-haspopup="dialog" onClick={() => openProject({ title: "Reel 05", discipline: "Video editing / Vertical reels", format: "Vertical reel / 9:16", status: "Selected work", appearance: "video", description: "The fifth film in the vertical reels collection. Watch the complete short-form edit here, presented in its portrait format for small-screen storytelling.", preview: <VideoProjectPreview src="https://drive.google.com/file/d/1kEVwq6RLlNdy3FbV_UQifbBj5NBHsFhH/preview" title="Reel 05" portrait /> })} className="ds-button ds-button-secondary type-heading min-h-0 justify-start whitespace-normal rounded-none border-0 bg-transparent p-0 text-left text-inherit hover:translate-y-0 hover:bg-transparent hover:text-inherit hover:underline focus-visible:outline-accent" data-oid="c604db7439">Reel 05</button></h4>
          </div>
        </article>

        <article aria-labelledby="reel-06-title" className="min-w-0 shrink-0 basis-[82%] snap-start sm:basis-[44%] lg:basis-[23%]" data-oid="7032c86a22">
          <div className="overflow-hidden rounded-[calc(var(--radius-xl)*4)] border border-dashed border-accent/25 bg-accent/5 p-ds-sm" data-oid="c2a5d16911">
            <div className="flex items-center justify-between gap-ds-sm px-ds-md pb-ds-sm pt-ds-xs" data-oid="3010d77ffd">
              <span className="type-caption" data-oid="e13eb05580" style={{ color: "#ffffff" }}>R / 06</span>
              <span className="type-caption uppercase" data-oid="85e4e0289c" style={{ color: "#ffffff" }}>Coming soon · 9:16</span>
            </div>
            <div className="relative flex aspect-[9/16] flex-col items-center justify-center overflow-hidden rounded-[calc(var(--radius-xl)*3)] bg-accent/5 p-ds-lg" data-oid="a4d1a2f74e">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-tl from-accent/10 via-transparent to-accent/5" data-oid="f4f4aa1bda" />
              <Film className="relative size-10 text-accent/40" aria-hidden="true" data-oid="e7bc90c65b" />
              <p className="type-label relative mt-ds-md uppercase" data-oid="3d7b85ea77" style={{ color: "#ffffff" }}>More to the story</p>
              <span className="type-caption absolute bottom-ds-lg uppercase" data-oid="c2d8465e3d" style={{ color: "#ffffff" }}>New work on its way</span>
            </div>
          </div>
          <div className="px-ds-sm pt-ds-lg" data-oid="c688e9a15b">
            <p className="type-caption mb-ds-sm uppercase" data-oid="1deb1f2469" style={{ color: "#ffffff" }}>Vertical edit / 06</p>
            <h4 id="reel-06-title" className="type-heading" data-oid="250c5d0ec1" style={{ color: "#ffffff" }}><button type="button" aria-haspopup="dialog" onClick={() => openProject({ title: "Reel 06", discipline: "Video editing / Vertical reels", format: "Vertical reel / 9:16", status: "Coming soon", appearance: "video", description: "The next addition to the vertical reels collection. This project is coming soon; its video and full project notes will appear here once available." })} className="ds-button ds-button-secondary type-heading min-h-0 justify-start whitespace-normal rounded-none border-0 bg-transparent p-0 text-left text-inherit hover:translate-y-0 hover:bg-transparent hover:text-inherit hover:underline focus-visible:outline-accent" data-oid="1b52d6ceca">Reel 06</button></h4>
            <p className="type-caption mt-ds-md inline-block rounded-full border border-dashed border-accent/20 px-ds-md py-ds-sm" data-oid="5abf8ecc4b" style={{ color: "#ffffff" }}>Coming soon</p>
          </div>
        </article>
      </div>

      


      
    </section>);

}