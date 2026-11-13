import { ArrowDownRight } from "lucide-react";
import { assetPath } from "../lib/assetPath";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-accent pt-[120px] text-accent-foreground" data-oid="12a31d000d" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="pointer-events-none absolute -left-40 top-20 h-[600px] w-[600px] rounded-full bg-accent-foreground/10 blur-[140px]" data-oid="d96427c664" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_srgb,var(--accent-foreground)_8%,transparent)_1px,transparent_1px)] bg-[size:120px_100%]" data-oid="1a25e7fd25" />

      <div className="relative mx-auto grid max-w-[1600px] grid-cols-12 gap-ds-lg px-ds-xl pb-ds-3xl pt-ds-2xl" data-oid="86044e35b8">
        <div className="col-span-12 lg:col-span-7 lg:pt-ds-xl" data-oid="d05e36eaeb">
          <p className="font-label text-label uppercase text-accent-foreground/80" data-oid="eedab05a6d">● REC — 00:00:00:01 / Portfolio 2026</p>
          <h1 className="mt-ds-lg font-display text-display font-extrabold uppercase text-accent-foreground lg:text-[9rem]" data-oid="ddb776c692" style={{ fontFamily: "Righteous", fontWeight: "400" }}>
            Cut.<br data-oid="0e19323c7a" />Move.<br data-oid="9467ef247f" /><span className="text-accent-foreground/60" data-oid="62876c86bb">Shape.</span>
          </h1>
          <p className="mt-ds-xl max-w-xl font-body text-body text-accent-foreground/80" data-oid="b7810fd8e4">
            I'm Alex — a video editor, motion designer and graphic designer. I build stories frame by frame, give them rhythm in motion, and finish them with a visual identity that sticks.
          </p>

          <ul className="mt-ds-2xl grid max-w-2xl grid-cols-3 border-t border-accent-foreground/30" data-oid="26147b30ed">
            <li className="border-r border-accent-foreground/30 pr-ds-md pt-ds-md" data-oid="3f8151133a">
              <a href="#video" className="group block" data-oid="edb81e8539">
                <span className="block font-label text-caption text-accent-foreground/70" data-oid="8d58bd03c6">01</span>
                <span className="mt-ds-xs flex items-center gap-ds-xs font-heading text-xl font-bold text-accent-foreground group-hover:underline" data-oid="cb7dd84683">Video Editing <ArrowDownRight className="h-4 w-4" data-oid="c93b334b39" /></span>
              </a>
            </li>
            <li className="border-r border-accent-foreground/30 px-ds-md pt-ds-md" data-oid="f5e245fc57">
              <a href="#motion" className="group block" data-oid="23fda8a6fb">
                <span className="block font-label text-caption text-accent-foreground/70" data-oid="ddb6f35d16">02</span>
                <span className="mt-ds-xs flex items-center gap-ds-xs font-heading text-xl font-bold text-accent-foreground group-hover:underline" data-oid="02f5e9b5bb">Motion Design <ArrowDownRight className="h-4 w-4" data-oid="a988e7ab1b" /></span>
              </a>
            </li>
            <li className="pl-ds-md pt-ds-md" data-oid="9b0d0e3c71">
              <a href="#graphic" className="group block" data-oid="9b3a420355">
                <span className="block font-label text-caption text-accent-foreground/70" data-oid="ebf82d2240">03</span>
                <span className="mt-ds-xs flex items-center gap-ds-xs font-heading text-xl font-bold text-accent-foreground group-hover:underline" data-oid="8f20e9adf8">Graphic Design <ArrowDownRight className="h-4 w-4" data-oid="a9a55a4c17" /></span>
              </a>
            </li>
          </ul>
        </div>

        <div className="relative col-span-12 lg:col-span-5" data-oid="3b7d476f5d">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg border-4 border-foreground bg-foreground lg:rotate-2" data-oid="205328cf95">
            <img
              src={assetPath("mercury-stock/adobe-stock-1231718486-14ad1186ac32.jpg")}
              alt="Editor working on a video timeline at night"
              className="h-full w-full object-cover"
              onError={(event) => {event.currentTarget.hidden = true;}} data-oid="b2bfd9cb68" />
            
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-accent/80 via-transparent to-transparent" data-oid="234ee4f2b1" />
            <div className="pointer-events-none absolute inset-ds-md border border-accent-foreground/30" data-oid="c14a60a2f3" />
            <p className="absolute left-ds-lg top-ds-lg font-label text-caption text-accent-foreground" data-oid="c954854e78">CAM A — 4K / 24FPS</p>
            <p className="absolute bottom-ds-lg right-ds-lg font-label text-caption text-accent-foreground" data-oid="412eab708c">TC 01:12:44:08</p>
          </div>
          <div className="absolute -bottom-ds-lg -left-ds-xl rounded-md bg-foreground px-ds-lg py-ds-md lg:-rotate-3" data-oid="1dab61a4d5">
            <p className="font-label text-label uppercase text-accent" data-oid="5795c40e95">Available — Q1 2027</p>
          </div>
        </div>
      </div>
    </section>);

}