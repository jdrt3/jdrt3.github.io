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

      <div id="vertical-reels" ref={carousel.trackRef} onScroll={carousel.onScroll} onKeyDown={carousel.onKeyDown} tabIndex={0} role="region" aria-roledescription="carousel" aria-label="Six vertical reel placeholders. Scroll horizontally or use the left and right arrow keys." className="sol-project-carousel mt-ds-lg flex snap-x snap-mandatory items-start gap-ds-lg overflow-x-auto overscroll-x-contain py-ds-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" data-oid="72dde091cf">
        <article className="relative flex aspect-[9/16] min-w-0 shrink-0 basis-[72%] snap-start flex-col items-center justify-center overflow-hidden rounded-[calc(var(--radius-xl)*4)] border border-accent/30 bg-accent/5 p-ds-lg sm:basis-[40%] lg:basis-[23%]" data-oid="b8afe9beba">
          <span className="type-caption absolute left-ds-lg top-ds-lg uppercase text-accent/65" data-oid="ce48dba799">9:16</span>
          <Film className="size-8 text-accent/40" aria-hidden="true" data-oid="d7b079322f" />
          <h4 className="type-heading mt-ds-md text-accent" data-oid="de525ea377">Reel 01</h4>
          <p className="type-caption absolute bottom-ds-xl uppercase text-accent/65" data-oid="a893fcf503">Video placeholder</p>
        </article>
        <article className="relative flex aspect-[9/16] min-w-0 shrink-0 basis-[72%] snap-start flex-col items-center justify-center overflow-hidden rounded-[calc(var(--radius-xl)*4)] border border-accent/30 bg-accent/5 p-ds-lg sm:basis-[40%] lg:basis-[23%]" data-oid="9ea4a39c7b">
          <span className="type-caption absolute left-ds-lg top-ds-lg uppercase text-accent/65" data-oid="037ec8f119">9:16</span>
          <Film className="size-8 text-accent/40" aria-hidden="true" data-oid="b131182425" />
          <h4 className="type-heading mt-ds-md text-accent" data-oid="6403cf2cbb">Reel 02</h4>
          <p className="type-caption absolute bottom-ds-xl uppercase text-accent/65" data-oid="f101e2b304">Video placeholder</p>
        </article>
        <article className="relative flex aspect-[9/16] min-w-0 shrink-0 basis-[72%] snap-start flex-col items-center justify-center overflow-hidden rounded-[calc(var(--radius-xl)*4)] border border-accent/30 bg-accent/5 p-ds-lg sm:basis-[40%] lg:basis-[23%]" data-oid="14046331f7">
          <span className="type-caption absolute left-ds-lg top-ds-lg uppercase text-accent/65" data-oid="e0ff3e5a14">9:16</span>
          <Film className="size-8 text-accent/40" aria-hidden="true" data-oid="91ca180b81" />
          <h4 className="type-heading mt-ds-md text-accent" data-oid="c2ece635b3">Reel 03</h4>
          <p className="type-caption absolute bottom-ds-xl uppercase text-accent/65" data-oid="e2ee65091d">Video placeholder</p>
        </article>
        <article className="relative flex aspect-[9/16] min-w-0 shrink-0 basis-[72%] snap-start flex-col items-center justify-center overflow-hidden rounded-[calc(var(--radius-xl)*4)] border border-accent/30 bg-accent/5 p-ds-lg sm:basis-[40%] lg:basis-[23%]" data-oid="9c7757118e">
          <span className="type-caption absolute left-ds-lg top-ds-lg uppercase text-accent/65" data-oid="87369d6810">9:16</span>
          <Film className="size-8 text-accent/40" aria-hidden="true" data-oid="ea4c04f3e7" />
          <h4 className="type-heading mt-ds-md text-accent" data-oid="ef5d790740">Reel 04</h4>
          <p className="type-caption absolute bottom-ds-xl uppercase text-accent/65" data-oid="787b08c2a1">Video placeholder</p>
        </article>
        <article className="relative flex aspect-[9/16] min-w-0 shrink-0 basis-[72%] snap-start flex-col items-center justify-center overflow-hidden rounded-[calc(var(--radius-xl)*4)] border border-accent/30 bg-accent/5 p-ds-lg sm:basis-[40%] lg:basis-[23%]" data-oid="4faf6ba11a">
          <span className="type-caption absolute left-ds-lg top-ds-lg uppercase text-accent/65" data-oid="5a31b5cd64">9:16</span>
          <Film className="size-8 text-accent/40" aria-hidden="true" data-oid="eaa58c4944" />
          <h4 className="type-heading mt-ds-md text-accent" data-oid="118f03a3fe">Reel 05</h4>
          <p className="type-caption absolute bottom-ds-xl uppercase text-accent/65" data-oid="1a13d1e63b">Video placeholder</p>
        </article>
        <article className="relative flex aspect-[9/16] min-w-0 shrink-0 basis-[72%] snap-start flex-col items-center justify-center overflow-hidden rounded-[calc(var(--radius-xl)*4)] border border-accent/30 bg-accent/5 p-ds-lg sm:basis-[40%] lg:basis-[23%]" data-oid="230f018f4b">
          <span className="type-caption absolute left-ds-lg top-ds-lg uppercase text-accent/65" data-oid="fe32b41057">9:16</span>
          <Film className="size-8 text-accent/40" aria-hidden="true" data-oid="08e6a4d0fe" />
          <h4 className="type-heading mt-ds-md text-accent" data-oid="df6e00c17b">Reel 06</h4>
          <p className="type-caption absolute bottom-ds-xl uppercase text-accent/65" data-oid="06f8c27042">Video placeholder</p>
        </article>
      </div>
    </section>
  )
}
