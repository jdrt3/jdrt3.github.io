import { ArrowLeft, ArrowRight, Film } from "lucide-react"
import { useProjectCarousel } from "./useProjectCarousel"

export function VerticalReelsCarousel() {
  const carousel = useProjectCarousel()

  return (
    <section aria-labelledby="vertical-reels-title" className="mt-ds-2xl border-t border-accent/25 pt-ds-xl" data-oid="db2ae0f2dc" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="flex items-end justify-between gap-ds-md" data-oid="3b48449400">
        <div data-oid="82e3398de9">
          <h3 id="vertical-reels-title" className="type-heading text-accent" data-oid="d036581b74">Vertical reels.</h3>
          <p className="type-caption mt-ds-sm uppercase text-accent/75" data-oid="94ffadaa29">06 reels / 9:16 / Scroll to explore</p>
        </div>
        <div className="flex shrink-0 gap-ds-sm" data-oid="211acb65c4">
          <button type="button" aria-label="Previous vertical reels" aria-controls="vertical-reels" disabled={!carousel.canGoBack} onClick={() => carousel.move(-1)} className="ds-button ds-button-secondary size-12 shrink-0 rounded-full border-accent/40 bg-transparent p-ds-sm text-accent hover:border-accent hover:bg-accent hover:text-foreground focus-visible:outline-accent" data-oid="ee54f97b84">
            <ArrowLeft className="size-5" aria-hidden="true" data-oid="746353715f" />
          </button>
          <button type="button" aria-label="Next vertical reels" aria-controls="vertical-reels" disabled={!carousel.canGoForward} onClick={() => carousel.move(1)} className="ds-button ds-button-secondary size-12 shrink-0 rounded-full border-accent/40 bg-transparent p-ds-sm text-accent hover:border-accent hover:bg-accent hover:text-foreground focus-visible:outline-accent" data-oid="115983ff43">
            <ArrowRight className="size-5" aria-hidden="true" data-oid="df75973496" />
          </button>
        </div>
      </div>

      <div id="vertical-reels" ref={carousel.trackRef} onScroll={carousel.onScroll} onKeyDown={carousel.onKeyDown} tabIndex={0} role="region" aria-roledescription="carousel" aria-label="Six vertical reels. Scroll horizontally or use the left and right arrow keys." className="sol-project-carousel mt-ds-lg flex snap-x snap-mandatory items-start gap-ds-lg overflow-x-auto overscroll-x-contain py-ds-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" data-oid="72dde091cf">
        <article className="min-w-0 shrink-0 basis-[72%] snap-start sm:basis-[40%] lg:basis-[23%]" data-oid="b8afe9beba">
          <div className="aspect-[9/16] overflow-hidden rounded-[calc(var(--radius-xl)*4)] border border-accent/30 bg-accent/5" data-oid="ce48dba799">
            <iframe
              src="https://drive.google.com/file/d/1sQ3moJN8J14cz1f8xh9vmCuovrxKLQq9/preview"
              title="Reel 01 — vertical video preview"
              loading="lazy"
              allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
              allowFullScreen
              className="block h-full w-full border-0" data-oid="bf41457bae"
            />
          </div>
          <div className="mt-ds-md flex flex-wrap items-center justify-between gap-ds-sm" data-oid="cf6150bc1f">
            <h4 className="type-label text-accent" data-oid="de525ea377">Reel 01</h4>
            <a href="https://drive.google.com/file/d/1sQ3moJN8J14cz1f8xh9vmCuovrxKLQq9/view?usp=drive_link" target="_blank" rel="noopener noreferrer" aria-label="Open Reel 01 in Google Drive (new tab)" className="type-caption text-accent underline underline-offset-4 hover:text-accent/75" data-oid="a1bff2d65b">Open in Drive</a>
          </div>
        </article>
        <article className="min-w-0 shrink-0 basis-[72%] snap-start sm:basis-[40%] lg:basis-[23%]" data-oid="9ea4a39c7b">
          <div className="aspect-[9/16] overflow-hidden rounded-[calc(var(--radius-xl)*4)] border border-accent/30 bg-accent/5" data-oid="0c65739a08">
            <iframe
              src="https://drive.google.com/file/d/1BMawbAQWUw4RVPun2lDQ8iuHEHbZB_t9/preview"
              title="Reel 02 — vertical video preview"
              loading="lazy"
              allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
              allowFullScreen
              className="block h-full w-full border-0" data-oid="02a1a26047"
            />
          </div>
          <div className="mt-ds-md flex flex-wrap items-center justify-between gap-ds-sm" data-oid="118f03a3fe">
            <h4 className="type-label text-accent" data-oid="6403cf2cbb">Reel 02</h4>
            <a href="https://drive.google.com/file/d/1BMawbAQWUw4RVPun2lDQ8iuHEHbZB_t9/view?usp=drive_link" target="_blank" rel="noopener noreferrer" aria-label="Open Reel 02 in Google Drive (new tab)" className="type-caption text-accent underline underline-offset-4 hover:text-accent/75" data-oid="8148048ded">Open in Drive</a>
          </div>
        </article>
        <article className="min-w-0 shrink-0 basis-[72%] snap-start sm:basis-[40%] lg:basis-[23%]" data-oid="14046331f7">
          <div className="aspect-[9/16] overflow-hidden rounded-[calc(var(--radius-xl)*4)] border border-accent/30 bg-accent/5" data-oid="df6e00c17b">
            <iframe
              src="https://drive.google.com/file/d/1il8THsjP64vAWH03gktLsV0jHKunX9I9/preview"
              title="Reel 03 — vertical video preview"
              loading="lazy"
              allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
              allowFullScreen
              className="block h-full w-full border-0" data-oid="ed206c2dea"
            />
          </div>
          <div className="mt-ds-md flex flex-wrap items-center justify-between gap-ds-sm" data-oid="480eae4788">
            <h4 className="type-label text-accent" data-oid="c2ece635b3">Reel 03</h4>
            <a href="https://drive.google.com/file/d/1il8THsjP64vAWH03gktLsV0jHKunX9I9/view?usp=drive_link" target="_blank" rel="noopener noreferrer" aria-label="Open Reel 03 in Google Drive (new tab)" className="type-caption text-accent underline underline-offset-4 hover:text-accent/75" data-oid="b4711bef45">Open in Drive</a>
          </div>
        </article>
        <article className="min-w-0 shrink-0 basis-[72%] snap-start sm:basis-[40%] lg:basis-[23%]" data-oid="9c7757118e">
          <div className="aspect-[9/16] overflow-hidden rounded-[calc(var(--radius-xl)*4)] border border-accent/30 bg-accent/5" data-oid="79092420fd">
            <iframe
              src="https://drive.google.com/file/d/1eDAWGDgFBvgJJlwKuKZJznpvdnWWRhSM/preview"
              title="Reel 04 — vertical video preview"
              loading="lazy"
              allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
              allowFullScreen
              className="block h-full w-full border-0" data-oid="700b254ba3"
            />
          </div>
          <div className="mt-ds-md flex flex-wrap items-center justify-between gap-ds-sm" data-oid="2af9ad53e7">
            <h4 className="type-label text-accent" data-oid="ef5d790740">Reel 04</h4>
            <a href="https://drive.google.com/file/d/1eDAWGDgFBvgJJlwKuKZJznpvdnWWRhSM/view?usp=drive_link" target="_blank" rel="noopener noreferrer" aria-label="Open Reel 04 in Google Drive (new tab)" className="type-caption text-accent underline underline-offset-4 hover:text-accent/75" data-oid="dc1a3a30f5">Open in Drive</a>
          </div>
        </article>
        <article className="relative flex aspect-[9/16] min-w-0 shrink-0 basis-[72%] snap-start flex-col items-center justify-center overflow-hidden rounded-[calc(var(--radius-xl)*4)] border border-accent/30 bg-accent/5 p-ds-lg sm:basis-[40%] lg:basis-[23%]" data-oid="4faf6ba11a">
          <span className="type-caption absolute left-ds-lg top-ds-lg uppercase text-accent/65" data-oid="5a31b5cd64">9:16</span>
          <Film className="size-8 text-accent/40" aria-hidden="true" data-oid="eaa58c4944" />
          <h4 className="type-heading mt-ds-md text-accent" data-oid="a5b69d7283">Reel 05</h4>
          <p className="type-caption absolute bottom-ds-xl uppercase text-accent/65" data-oid="1a13d1e63b">Video placeholder</p>
        </article>
        <article className="relative flex aspect-[9/16] min-w-0 shrink-0 basis-[72%] snap-start flex-col items-center justify-center overflow-hidden rounded-[calc(var(--radius-xl)*4)] border border-accent/30 bg-accent/5 p-ds-lg sm:basis-[40%] lg:basis-[23%]" data-oid="230f018f4b">
          <span className="type-caption absolute left-ds-lg top-ds-lg uppercase text-accent/65" data-oid="fe32b41057">9:16</span>
          <Film className="size-8 text-accent/40" aria-hidden="true" data-oid="08e6a4d0fe" />
          <h4 className="type-heading mt-ds-md text-accent" data-oid="6bc29703ad">Reel 06</h4>
          <p className="type-caption absolute bottom-ds-xl uppercase text-accent/65" data-oid="06f8c27042">Video placeholder</p>
        </article>
      </div>
    </section>
  )
}
