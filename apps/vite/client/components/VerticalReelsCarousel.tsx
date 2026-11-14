import { ArrowLeft, ArrowRight, ArrowUpRight, Film, MousePointer2 } from "lucide-react"
import { useProjectCarousel } from "./useProjectCarousel"

export function VerticalReelsCarousel() {
  const carousel = useProjectCarousel()

  return (
    <section aria-labelledby="vertical-reels-title" className="mt-ds-2xl border-t border-accent/25 pt-ds-xl" data-oid="db2ae0f2dc" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="flex flex-wrap items-end justify-between gap-ds-lg" data-oid="3b48449400">
        <div data-oid="82e3398de9">
          <p className="type-caption mb-ds-sm uppercase text-accent/65" data-oid="d036581b74">The short-form collection</p>
          <h3 id="vertical-reels-title" className="type-heading text-accent" data-oid="94ffadaa29">Vertical reels.</h3>
          <p className="type-body mt-ds-sm max-w-xl text-accent/75" data-oid="d104c253c6">Small screen. Full story. A collection of vertical edits, ready when you are.</p>
        </div>
        <div className="flex items-center gap-ds-lg" data-oid="babf4976de">
          <p className="type-caption hidden text-right uppercase text-accent/65 sm:block" data-oid="447944ad27">04 ready to watch<br data-oid="e5f4306330" />02 coming soon</p>
          <div className="flex shrink-0 gap-ds-sm" data-oid="1e6b4535c3">
            <button type="button" aria-label="Previous vertical reels" aria-controls="vertical-reels" disabled={!carousel.canGoBack} onClick={() => carousel.move(-1)} className="ds-button ds-button-secondary size-12 shrink-0 rounded-full border-accent/40 bg-transparent p-ds-sm text-accent hover:border-accent hover:bg-accent hover:text-foreground focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-30" data-oid="bd8562fbb3">
              <ArrowLeft className="size-5" aria-hidden="true" data-oid="3ddda9a55d" />
            </button>
            <button type="button" aria-label="Next vertical reels" aria-controls="vertical-reels" disabled={!carousel.canGoForward} onClick={() => carousel.move(1)} className="ds-button ds-button-secondary size-12 shrink-0 rounded-full border-accent/40 bg-transparent p-ds-sm text-accent hover:border-accent hover:bg-accent hover:text-foreground focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-30" data-oid="a406f7fe02">
              <ArrowRight className="size-5" aria-hidden="true" data-oid="d29911fdf1" />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-ds-lg flex flex-wrap items-center justify-between gap-ds-sm border-b border-accent/20 pb-ds-md" data-oid="8a56549e16">
        <p className="type-caption flex items-center gap-ds-sm text-accent/75" data-oid="f96dfc8c28"><MousePointer2 className="size-4 shrink-0" aria-hidden="true" data-oid="f3401d3b29" />Click a video preview to play</p>
        <p className="type-caption uppercase text-accent/65" data-oid="44f90b87ef">9:16 / Scroll to explore</p>
      </div>

      <div id="vertical-reels" ref={carousel.trackRef} onScroll={carousel.onScroll} onKeyDown={carousel.onKeyDown} tabIndex={0} role="region" aria-roledescription="carousel" aria-label="Six vertical reels: four videos and two upcoming projects. Scroll horizontally or use the left and right arrow keys." aria-describedby="reels-playback-note" className="sol-project-carousel mt-ds-lg flex snap-x snap-mandatory items-start gap-ds-lg overflow-x-auto overscroll-x-contain pb-ds-lg pt-ds-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" data-oid="8583abbd12">
        <article aria-labelledby="reel-01-title" className="min-w-0 shrink-0 basis-[82%] snap-start sm:basis-[44%] lg:basis-[23%]" data-oid="a901d61438">
          <div className="overflow-hidden rounded-[calc(var(--radius-xl)*4)] border border-accent/20 bg-accent/5 p-ds-sm shadow-lg shadow-accent/5" data-oid="f101e2b304">
            <div className="flex items-center justify-between gap-ds-sm px-ds-md pb-ds-sm pt-ds-xs" data-oid="235c5974f8">
              <span className="type-caption text-accent" data-oid="3aba75abc7">R / 01</span>
              <span className="type-caption uppercase text-accent/65" data-oid="a951452758">Google Drive · 9:16</span>
            </div>
            <div className="aspect-[9/16] overflow-hidden rounded-[calc(var(--radius-xl)*3)] bg-accent/10" data-oid="df23c6e494">
              <iframe
                src="https://drive.google.com/file/d/1sQ3moJN8J14cz1f8xh9vmCuovrxKLQq9/preview"
                title="Reel 01 — click-to-play Google Drive video preview"
                aria-describedby="reel-01-fallback"
                loading="lazy"
                allow="fullscreen; encrypted-media; picture-in-picture"
                allowFullScreen
                className="block h-full w-full border-0" data-oid="f5f8653514"
              />
            </div>
          </div>
          <div className="px-ds-sm pt-ds-lg" data-oid="118f03a3fe">
            <p className="type-caption mb-ds-sm uppercase text-accent/60" data-oid="7c6e3524e8">Vertical edit / 01</p>
            <h4 id="reel-01-title" className="type-heading text-accent" data-oid="8148048ded">Reel 01</h4>
            <a id="reel-01-fallback" href="https://drive.google.com/file/d/1sQ3moJN8J14cz1f8xh9vmCuovrxKLQq9/view?usp=drive_link" target="_blank" rel="noopener noreferrer" aria-label="Open Reel 01 in Google Drive (new tab)" className="type-caption mt-ds-md inline-flex items-center gap-ds-sm rounded-full border border-accent/25 px-ds-md py-ds-sm text-accent transition-colors hover:border-accent hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" data-oid="2efcafe8ff">Open in Drive<ArrowUpRight className="size-4" aria-hidden="true" data-oid="8d737b5b06" /></a>
          </div>
        </article>

        <article aria-labelledby="reel-02-title" className="min-w-0 shrink-0 basis-[82%] snap-start sm:basis-[44%] lg:basis-[23%]" data-oid="5f0c9d8159">
          <div className="overflow-hidden rounded-[calc(var(--radius-xl)*4)] border border-accent/20 bg-accent/5 p-ds-sm shadow-lg shadow-accent/5" data-oid="098ef019c8">
            <div className="flex items-center justify-between gap-ds-sm px-ds-md pb-ds-sm pt-ds-xs" data-oid="809e265a40">
              <span className="type-caption text-accent" data-oid="35430f49aa">R / 02</span>
              <span className="type-caption uppercase text-accent/65" data-oid="ddab22e4bf">Google Drive · 9:16</span>
            </div>
            <div className="aspect-[9/16] overflow-hidden rounded-[calc(var(--radius-xl)*3)] bg-accent/10" data-oid="670d562981">
              <iframe
                src="https://drive.google.com/file/d/1BMawbAQWUw4RVPun2lDQ8iuHEHbZB_t9/preview"
                title="Reel 02 — click-to-play Google Drive video preview"
                aria-describedby="reel-02-fallback"
                loading="lazy"
                allow="fullscreen; encrypted-media; picture-in-picture"
                allowFullScreen
                className="block h-full w-full border-0" data-oid="7867f2dab5"
              />
            </div>
          </div>
          <div className="px-ds-sm pt-ds-lg" data-oid="68a72bf713">
            <p className="type-caption mb-ds-sm uppercase text-accent/60" data-oid="ad7b78e3bc">Vertical edit / 02</p>
            <h4 id="reel-02-title" className="type-heading text-accent" data-oid="c37f2d1028">Reel 02</h4>
            <a id="reel-02-fallback" href="https://drive.google.com/file/d/1BMawbAQWUw4RVPun2lDQ8iuHEHbZB_t9/view?usp=drive_link" target="_blank" rel="noopener noreferrer" aria-label="Open Reel 02 in Google Drive (new tab)" className="type-caption mt-ds-md inline-flex items-center gap-ds-sm rounded-full border border-accent/25 px-ds-md py-ds-sm text-accent transition-colors hover:border-accent hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" data-oid="0298b916df">Open in Drive<ArrowUpRight className="size-4" aria-hidden="true" data-oid="4574e0b89a" /></a>
          </div>
        </article>

        <article aria-labelledby="reel-03-title" className="min-w-0 shrink-0 basis-[82%] snap-start sm:basis-[44%] lg:basis-[23%]" data-oid="0b4f483fb4">
          <div className="overflow-hidden rounded-[calc(var(--radius-xl)*4)] border border-accent/20 bg-accent/5 p-ds-sm shadow-lg shadow-accent/5" data-oid="921cf351a2">
            <div className="flex items-center justify-between gap-ds-sm px-ds-md pb-ds-sm pt-ds-xs" data-oid="dc1a3a30f5">
              <span className="type-caption text-accent" data-oid="2428be3be5">R / 03</span>
              <span className="type-caption uppercase text-accent/65" data-oid="6c72b0b85d">Google Drive · 9:16</span>
            </div>
            <div className="aspect-[9/16] overflow-hidden rounded-[calc(var(--radius-xl)*3)] bg-accent/10" data-oid="2f9333e040">
              <iframe
                src="https://drive.google.com/file/d/1il8THsjP64vAWH03gktLsV0jHKunX9I9/preview"
                title="Reel 03 — click-to-play Google Drive video preview"
                aria-describedby="reel-03-fallback"
                loading="lazy"
                allow="fullscreen; encrypted-media; picture-in-picture"
                allowFullScreen
                className="block h-full w-full border-0" data-oid="a9f198132f"
              />
            </div>
          </div>
          <div className="px-ds-sm pt-ds-lg" data-oid="1b75be76ce">
            <p className="type-caption mb-ds-sm uppercase text-accent/60" data-oid="c9e17a15cd">Vertical edit / 03</p>
            <h4 id="reel-03-title" className="type-heading text-accent" data-oid="22a498428c">Reel 03</h4>
            <a id="reel-03-fallback" href="https://drive.google.com/file/d/1il8THsjP64vAWH03gktLsV0jHKunX9I9/view?usp=drive_link" target="_blank" rel="noopener noreferrer" aria-label="Open Reel 03 in Google Drive (new tab)" className="type-caption mt-ds-md inline-flex items-center gap-ds-sm rounded-full border border-accent/25 px-ds-md py-ds-sm text-accent transition-colors hover:border-accent hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" data-oid="bec7c0c793">Open in Drive<ArrowUpRight className="size-4" aria-hidden="true" data-oid="8882cc088a" /></a>
          </div>
        </article>

        <article aria-labelledby="reel-04-title" className="min-w-0 shrink-0 basis-[82%] snap-start sm:basis-[44%] lg:basis-[23%]" data-oid="0bce585f7e">
          <div className="overflow-hidden rounded-[calc(var(--radius-xl)*4)] border border-accent/20 bg-accent/5 p-ds-sm shadow-lg shadow-accent/5" data-oid="6d2bba3c9c">
            <div className="flex items-center justify-between gap-ds-sm px-ds-md pb-ds-sm pt-ds-xs" data-oid="6bcde5a4c7">
              <span className="type-caption text-accent" data-oid="407ffdd36e">R / 04</span>
              <span className="type-caption uppercase text-accent/65" data-oid="f6cef23ed4">Google Drive · 9:16</span>
            </div>
            <div className="aspect-[9/16] overflow-hidden rounded-[calc(var(--radius-xl)*3)] bg-accent/10" data-oid="d42a8ba2a8">
              <iframe
                src="https://drive.google.com/file/d/1eDAWGDgFBvgJJlwKuKZJznpvdnWWRhSM/preview"
                title="Reel 04 — click-to-play Google Drive video preview"
                aria-describedby="reel-04-fallback"
                loading="lazy"
                allow="fullscreen; encrypted-media; picture-in-picture"
                allowFullScreen
                className="block h-full w-full border-0" data-oid="069c561132"
              />
            </div>
          </div>
          <div className="px-ds-sm pt-ds-lg" data-oid="b6c5d6feaf">
            <p className="type-caption mb-ds-sm uppercase text-accent/60" data-oid="0c0f884420">Vertical edit / 04</p>
            <h4 id="reel-04-title" className="type-heading text-accent" data-oid="a537582e71">Reel 04</h4>
            <a id="reel-04-fallback" href="https://drive.google.com/file/d/1eDAWGDgFBvgJJlwKuKZJznpvdnWWRhSM/view?usp=drive_link" target="_blank" rel="noopener noreferrer" aria-label="Open Reel 04 in Google Drive (new tab)" className="type-caption mt-ds-md inline-flex items-center gap-ds-sm rounded-full border border-accent/25 px-ds-md py-ds-sm text-accent transition-colors hover:border-accent hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" data-oid="111c5ffd03">Open in Drive<ArrowUpRight className="size-4" aria-hidden="true" data-oid="ab2e10bd4b" /></a>
          </div>
        </article>

        <article aria-labelledby="reel-05-title" className="min-w-0 shrink-0 basis-[82%] snap-start sm:basis-[44%] lg:basis-[23%]" data-oid="963e6bf50a">
          <div className="overflow-hidden rounded-[calc(var(--radius-xl)*4)] border border-dashed border-accent/25 bg-accent/5 p-ds-sm" data-oid="8fd2d7ceaf">
            <div className="flex items-center justify-between gap-ds-sm px-ds-md pb-ds-sm pt-ds-xs" data-oid="2901a3e5aa">
              <span className="type-caption text-accent/60" data-oid="1d6e66e632">R / 05</span>
              <span className="type-caption uppercase text-accent/60" data-oid="d049a898cc">Coming soon · 9:16</span>
            </div>
            <div className="relative flex aspect-[9/16] flex-col items-center justify-center overflow-hidden rounded-[calc(var(--radius-xl)*3)] bg-accent/5 p-ds-lg" data-oid="c0bd088fcb">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-accent/5" data-oid="e671bfdab7" />
              <Film className="relative size-10 text-accent/40" aria-hidden="true" data-oid="30492bee73" />
              <p className="type-label relative mt-ds-md uppercase text-accent/60" data-oid="0c0dfb16f1">Next in the cut</p>
              <span className="type-caption absolute bottom-ds-lg uppercase text-accent/50" data-oid="20aa34121e">New work on its way</span>
            </div>
          </div>
          <div className="px-ds-sm pt-ds-lg" data-oid="ac3c6a29f3">
            <p className="type-caption mb-ds-sm uppercase text-accent/60" data-oid="7e4a75d581">Vertical edit / 05</p>
            <h4 id="reel-05-title" className="type-heading text-accent/60" data-oid="f6aaa14059">Reel 05</h4>
            <p className="type-caption mt-ds-md inline-block rounded-full border border-dashed border-accent/20 px-ds-md py-ds-sm text-accent/60" data-oid="841a156f80">Coming soon</p>
          </div>
        </article>

        <article aria-labelledby="reel-06-title" className="min-w-0 shrink-0 basis-[82%] snap-start sm:basis-[44%] lg:basis-[23%]" data-oid="7032c86a22">
          <div className="overflow-hidden rounded-[calc(var(--radius-xl)*4)] border border-dashed border-accent/25 bg-accent/5 p-ds-sm" data-oid="c2a5d16911">
            <div className="flex items-center justify-between gap-ds-sm px-ds-md pb-ds-sm pt-ds-xs" data-oid="3010d77ffd">
              <span className="type-caption text-accent/60" data-oid="e13eb05580">R / 06</span>
              <span className="type-caption uppercase text-accent/60" data-oid="85e4e0289c">Coming soon · 9:16</span>
            </div>
            <div className="relative flex aspect-[9/16] flex-col items-center justify-center overflow-hidden rounded-[calc(var(--radius-xl)*3)] bg-accent/5 p-ds-lg" data-oid="a4d1a2f74e">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-tl from-accent/10 via-transparent to-accent/5" data-oid="f4f4aa1bda" />
              <Film className="relative size-10 text-accent/40" aria-hidden="true" data-oid="e7bc90c65b" />
              <p className="type-label relative mt-ds-md uppercase text-accent/60" data-oid="3d7b85ea77">More to the story</p>
              <span className="type-caption absolute bottom-ds-lg uppercase text-accent/50" data-oid="c2d8465e3d">New work on its way</span>
            </div>
          </div>
          <div className="px-ds-sm pt-ds-lg" data-oid="c688e9a15b">
            <p className="type-caption mb-ds-sm uppercase text-accent/60" data-oid="1deb1f2469">Vertical edit / 06</p>
            <h4 id="reel-06-title" className="type-heading text-accent/60" data-oid="250c5d0ec1">Reel 06</h4>
            <p className="type-caption mt-ds-md inline-block rounded-full border border-dashed border-accent/20 px-ds-md py-ds-sm text-accent/60" data-oid="5abf8ecc4b">Coming soon</p>
          </div>
        </article>
      </div>

      <div className="mt-ds-md flex flex-wrap items-start justify-between gap-ds-sm border-t border-accent/20 pt-ds-md" data-oid="206d147130">
        <p id="reels-playback-note" className="type-caption max-w-xl text-accent/65" data-oid="eedcb4f71c">Videos play on click with Google Drive’s own preview and playback controls. If a preview doesn’t load, use its Open in Drive link.</p>
        <p className="type-caption uppercase text-accent/60" data-oid="5ea4ab156d">Swipe, scroll, or use the arrows</p>
      </div>
    </section>
  )
}
