import { ArrowDown, ArrowDownRight, ArrowUpRight } from "lucide-react"
import { assetPath } from "../lib/assetPath"
import { SunMark } from "./SunMark"

export function Hero() {
  return (
    <section id="top" className="scroll-mt-ds-3xl overflow-hidden bg-foreground text-accent" data-oid="49191c5b28" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto max-w-[1920px] px-ds-lg pb-ds-xl pt-ds-xl md:px-ds-2xl md:pt-ds-2xl" data-oid="1a25e7fd25">
        <div className="flex items-center justify-between gap-ds-md" data-oid="509973b011">
          <p className="type-label flex items-center gap-ds-sm uppercase" data-oid="89d03167dd"><span className="size-2 rounded-full bg-accent" aria-hidden="true" data-oid="7dadbbd4ab" />Alex Rivera / Creative portfolio</p>
          <p className="type-caption hidden uppercase sm:block" data-oid="1eb258582a">A fresh point of view — 2026</p>
        </div>
        <div className="grid grid-cols-1 items-center gap-ds-xl py-ds-xl lg:grid-cols-12 lg:py-ds-2xl" data-oid="b997bfdb18">
          <div className="lg:col-span-8" data-oid="4d4db62260">
            <h1 className="type-heading sm:font-display sm:text-display sm:font-extrabold" data-oid="421449ddad">A little soul.<br data-oid="dc90f6e97a" />A lot of impact.</h1>
            <div className="mt-ds-xl grid gap-ds-lg md:grid-cols-2 md:items-end" data-oid="367ea7b9c6">
              <p className="type-body max-w-md text-accent/80" data-oid="a6b8d042e2">I'm Alex. I turn raw footage, moving shapes and bold ideas into things that make you feel something.</p>
              <a href="#video" className="type-label flex w-fit items-center gap-ds-lg border-b border-accent pb-ds-sm uppercase transition-opacity hover:opacity-60 md:justify-self-center" data-oid="edacfbc6f1">Explore the work <ArrowDownRight className="size-6" data-oid="1f1200ed76" /></a>
            </div>
          </div>
          <div className="relative hidden aspect-square items-center justify-center lg:col-span-4 lg:flex" data-oid="1de44b3b57">
            <div className="pointer-events-none absolute inset-ds-md rounded-full border border-accent/20" data-oid="6d152a432c" />
            <div className="pointer-events-none absolute inset-ds-xl rounded-full border border-accent/10" data-oid="34fef0b6ca" />
            <SunMark className="pointer-events-none w-3/4 -rotate-12 text-accent" />
            <span className="type-caption absolute right-0 top-0 uppercase" data-oid="799bd63ba3">A brighter<br data-oid="43b5f7dc0d" />perspective.</span>
            <ArrowDown className="absolute bottom-0 right-0 size-6" aria-hidden="true" data-oid="418aa2e197" />
          </div>
        </div>
        <div className="relative isolate aspect-[16/9] min-h-72 overflow-hidden bg-accent md:aspect-[24/7]" data-oid="124684c0e1">
          <img src={assetPath("mercury-stock/adobe-stock-279826555-4065eea9bc21.jpg")} alt="Aerial view of ocean waves meeting a rugged coastline" className="absolute inset-0 h-full w-full object-cover grayscale mix-blend-screen" onError={(event) => { event.currentTarget.hidden = true }} data-oid="37f57f3ee7" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-accent/90 via-accent/10 to-transparent" data-oid="8646a13462" />
          <div className="absolute inset-ds-lg flex flex-col justify-between text-foreground md:inset-ds-xl" data-oid="ee02342fe4">
            <div className="flex items-start justify-between gap-ds-md" data-oid="9b0d0e3c71">
              <p className="type-caption uppercase" data-oid="9b3a420355">Ideas without borders.<br data-oid="33bc4171e7" />Stories without limits.</p>
              <ArrowUpRight className="size-8" aria-hidden="true" data-oid="b8f5528df6" />
            </div>
            <div className="flex items-end justify-between gap-ds-lg" data-oid="d14ca3d7a6">
              <h2 className="type-heading max-w-md" data-oid="7ed7cabe5b">New perspectives.<br data-oid="cb31c75c1a" />By nature.</h2>
              <p className="type-caption hidden text-right uppercase md:block" data-oid="0c455bbe4f">Visual study No. 001<br data-oid="5da1752ca9" />The coast, from above</p>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between gap-ds-md pt-ds-md" data-oid="b274a21b55">
          <p className="type-caption uppercase" data-oid="a77d57d85b">Video editing · Motion design · Graphic design</p>
          <p className="type-caption hidden uppercase sm:block" data-oid="4566b1f586">Scroll to discover ↓</p>
        </div>
      </div>
      <div className="border-y border-accent bg-accent text-foreground" data-oid="592c389ace">
        <div className="mx-auto grid max-w-[1920px] gap-ds-lg px-ds-lg py-ds-lg md:grid-cols-2 md:px-ds-2xl" data-oid="7cc64c15e3">
          <p className="type-label uppercase" data-oid="259dd539bb">Three disciplines. One point of view.</p>
          <div className="flex flex-wrap justify-between gap-ds-lg" data-oid="eb33a69666">
            <a href="#video" className="type-caption uppercase hover:underline" data-oid="c954854e78">01 — The cut ↗</a>
            <a href="#motion" className="type-caption uppercase hover:underline" data-oid="412eab708c">02 — The movement ↗</a>
            <a href="#graphic" className="type-caption uppercase hover:underline" data-oid="4d4252b7cc">03 — The identity ↗</a>
          </div>
        </div>
      </div>
    </section>
  )
}
