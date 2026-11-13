import { Play } from "lucide-react"
import { assetPath } from "../lib/assetPath"

export function VideoSection() {
  return (
    <section id="video" className="relative bg-foreground py-ds-3xl text-accent" data-oid="141008f93f" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto max-w-[1600px] px-ds-xl" data-oid="a1ea9226eb">
        <div className="grid grid-cols-12 items-end gap-ds-lg" data-oid="728ac9ccfb">
          <p className="col-span-12 font-display text-[12rem] font-extrabold leading-none text-accent/15 lg:col-span-3" data-oid="6127e06449">01</p>
          <div className="col-span-12 lg:col-span-6" data-oid="10d651351c">
            <p className="font-label text-label uppercase text-accent" data-oid="6624fdb94e">Segment 01 — Video Editing</p>
            <h2 className="mt-ds-md font-heading text-[4.5rem] font-bold uppercase leading-none tracking-tight text-accent" data-oid="1ed6b48ae4">Story lives in the cut.</h2>
          </div>
          <p className="col-span-12 font-body text-body text-accent/70 lg:col-span-3" data-oid="28196f9a5e">Commercials, documentaries and music videos — edited for pace, emotion and the exact moment the audience leans in.</p>
        </div>

        <div className="mt-ds-2xl grid grid-cols-12 gap-ds-lg" data-oid="dcdf4a2e91">
          <div className="group relative col-span-12 aspect-video overflow-hidden rounded-lg bg-accent lg:col-span-8" data-oid="5b07be2637">
            <img
              src={assetPath("mercury-stock/adobe-stock-400702890-5b8d21f8da5d.jpg")}
              alt="Film set behind the scenes with camera and lights"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              onError={(event) => { event.currentTarget.hidden = true }} data-oid="119ec97be7"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-accent via-accent/20 to-transparent" data-oid="418435c4f3" />
            <button type="button" className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-foreground text-accent transition-transform hover:scale-110" aria-label="Play showreel" data-oid="b27aeef253">
              <Play className="h-8 w-8 fill-current" data-oid="845b99da98" />
            </button>
            <div className="absolute inset-x-ds-xl bottom-ds-xl flex items-end justify-between" data-oid="5796ad9628">
              <div data-oid="27ddb46f4a">
                <p className="font-label text-caption uppercase text-accent-foreground/80" data-oid="bd07d4dee2">Showreel 2026</p>
                <h3 className="mt-ds-xs font-heading text-heading font-bold text-accent-foreground" data-oid="a813897a7f">Editing Reel — 2:14</h3>
              </div>
              <p className="font-label text-caption text-accent-foreground/80" data-oid="8369dc21a6">00:00:00:00 / 00:02:14:00</p>
            </div>
          </div>

          <div className="col-span-12 flex flex-col gap-ds-lg lg:col-span-4" data-oid="3df91a7768">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-accent" data-oid="eced94e694">
              <img
                src={assetPath("mercury-stock/adobe-stock-317746485-99514b359c2d.jpg")}
                alt="Color grading control surface"
                className="h-full w-full object-cover"
                onError={(event) => { event.currentTarget.hidden = true }} data-oid="059753f89f"
              />
              <p className="absolute left-ds-md top-ds-md rounded-sm bg-foreground px-ds-sm py-ds-xs font-label text-caption uppercase text-accent" data-oid="6c615bfd58">Color grading</p>
            </div>
            <div className="flex-1 rounded-lg border-2 border-accent bg-foreground p-ds-lg" data-oid="42ec57cf54">
              <p className="font-label text-caption uppercase text-accent/70" data-oid="a4d5eae063">Toolkit</p>
              <ul className="mt-ds-md flex flex-wrap gap-ds-sm" data-oid="070a4b55fc">
                <li className="rounded-full border border-accent px-ds-md py-ds-xs font-label text-caption text-accent" data-oid="90f1407517">Premiere Pro</li>
                <li className="rounded-full border border-accent px-ds-md py-ds-xs font-label text-caption text-accent" data-oid="7177a97d8c">DaVinci Resolve</li>
                <li className="rounded-full border border-accent px-ds-md py-ds-xs font-label text-caption text-accent" data-oid="4eb3ef66e9">Avid</li>
                <li className="rounded-full border border-accent px-ds-md py-ds-xs font-label text-caption text-accent" data-oid="99f1a02b9a">Sound design</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-ds-xl rounded-lg border-2 border-accent bg-foreground p-ds-md" aria-hidden="true" data-oid="fcc0ffe468">
          <div className="flex justify-between font-label text-caption text-accent/70" data-oid="cd45cbcdc6">
            <span data-oid="09db262cdc">00:00</span><span data-oid="8310e7174b">00:30</span><span data-oid="375fc9a77c">01:00</span><span data-oid="ebb238fa02">01:30</span><span data-oid="5496ecb3b3">02:00</span>
          </div>
          <div className="mt-ds-sm flex h-6 gap-[3px]" data-oid="854945c923">
            <div className="w-[14%] rounded-sm bg-accent/80" data-oid="44cbefc602" /><div className="w-[8%] rounded-sm bg-accent/50" data-oid="137417f6e0" /><div className="w-[22%] rounded-sm bg-accent" data-oid="4787caacad" /><div className="w-[6%] rounded-sm bg-accent/40" data-oid="8c0cb69013" /><div className="w-[18%] rounded-sm bg-accent/70" data-oid="78c1b493fd" /><div className="w-[11%] rounded-sm bg-accent/50" data-oid="b593624aa1" /><div className="flex-1 rounded-sm bg-accent/90" data-oid="3cc441c12f" />
          </div>
          <div className="mt-[3px] flex h-4 gap-[3px]" data-oid="74d28243d9">
            <div className="w-[30%] rounded-sm bg-accent/30" data-oid="f9a9837665" /><div className="w-[25%] rounded-sm bg-accent/20" data-oid="cf095acbae" /><div className="flex-1 rounded-sm bg-accent/30" data-oid="dc9f940272" />
          </div>
        </div>

        <ul className="mt-ds-2xl border-t-2 border-accent" data-oid="5452a85dbf">
          <li className="group grid grid-cols-12 items-center gap-ds-lg border-b border-accent/30 py-ds-lg transition-colors hover:bg-accent/5" data-oid="db99e9e566">
            <span className="col-span-1 font-label text-caption text-accent" data-oid="751ce8430a">V.01</span>
            <h3 className="col-span-5 font-heading text-heading font-bold text-accent" data-oid="c6c5c67476">Northbound — Documentary</h3>
            <span className="col-span-3 font-body text-body text-accent/70" data-oid="177cd635da">Feature edit, 52 min</span>
            <span className="col-span-2 font-label text-caption text-accent/70" data-oid="bc6055c5d3">Arte / 2026</span>
            <span className="col-span-1 text-right font-label text-caption text-accent" data-oid="b1e1e3f4d5">52:10</span>
          </li>
          <li className="group grid grid-cols-12 items-center gap-ds-lg border-b border-accent/30 py-ds-lg transition-colors hover:bg-accent/5" data-oid="344f76e837">
            <span className="col-span-1 font-label text-caption text-accent" data-oid="3bc6036b87">V.02</span>
            <h3 className="col-span-5 font-heading text-heading font-bold text-accent" data-oid="ccc94207db">Velvet Static — Music Video</h3>
            <span className="col-span-3 font-body text-body text-accent/70" data-oid="44673f3680">Edit + color</span>
            <span className="col-span-2 font-label text-caption text-accent/70" data-oid="d49abfd17c">Indie label / 2025</span>
            <span className="col-span-1 text-right font-label text-caption text-accent" data-oid="5ed342c5be">03:48</span>
          </li>
          <li className="group grid grid-cols-12 items-center gap-ds-lg border-b border-accent/30 py-ds-lg transition-colors hover:bg-accent/5" data-oid="a40a456d99">
            <span className="col-span-1 font-label text-caption text-accent" data-oid="63a12829ce">V.03</span>
            <h3 className="col-span-5 font-heading text-heading font-bold text-accent" data-oid="76b78d3f29">Run The City — Commercial</h3>
            <span className="col-span-3 font-body text-body text-accent/70" data-oid="7fa4fd0e84">Brand spot, 3 cutdowns</span>
            <span className="col-span-2 font-label text-caption text-accent/70" data-oid="291902959f">Sportswear / 2025</span>
            <span className="col-span-1 text-right font-label text-caption text-accent" data-oid="965f0d2153">00:45</span>
          </li>
        </ul>

        <div className="mt-ds-2xl" id="video-projects" data-oid="082219e91c">
          <div className="flex items-end justify-between border-b-2 border-accent pb-ds-md" data-oid="28bba426a1">
            <h3 className="font-heading text-heading font-bold uppercase text-accent" data-oid="15bd20860a">More cuts</h3>
            <p className="font-label text-caption uppercase text-accent/70" data-oid="d3cb80ff0a">3 projects — placeholders</p>
          </div>
          <div className="mt-ds-xl grid grid-cols-1 gap-ds-lg md:grid-cols-3" data-oid="4eb4eabed1">
            <article className="group flex flex-col rounded-lg border-2 border-accent bg-foreground p-ds-md transition-colors hover:bg-accent/5" data-oid="6ad367c521">
              <div className="flex aspect-video items-center justify-center rounded-md border-2 border-dashed border-accent/40 bg-accent/10" data-oid="49147575db">
                <p className="font-label text-caption uppercase text-accent/70" data-oid="558aba0202">Project still — 16:9</p>
              </div>
              <p className="mt-ds-md font-label text-caption uppercase text-accent/70" data-oid="7cd2f676e1">V.04 — Short film</p>
              <h4 className="mt-ds-xs font-heading text-2xl font-bold text-accent" data-oid="a746e184d2">Project title</h4>
              <p className="mt-ds-sm font-body text-body text-accent/70" data-oid="6a5f10158b">One-line description of the edit, client and runtime.</p>
            </article>
            <article className="group flex flex-col rounded-lg border-2 border-accent bg-foreground p-ds-md transition-colors hover:bg-accent/5" data-oid="7543e1bba2">
              <div className="flex aspect-video items-center justify-center rounded-md border-2 border-dashed border-accent/40 bg-accent/10" data-oid="9dd9f47ad7">
                <p className="font-label text-caption uppercase text-accent/70" data-oid="be9a5d1bbf">Project still — 16:9</p>
              </div>
              <p className="mt-ds-md font-label text-caption uppercase text-accent/70" data-oid="43e98fbc14">V.05 — Branded content</p>
              <h4 className="mt-ds-xs font-heading text-2xl font-bold text-accent" data-oid="0907667d64">Project title</h4>
              <p className="mt-ds-sm font-body text-body text-accent/70" data-oid="4e43ac24d8">One-line description of the edit, client and runtime.</p>
            </article>
            <article className="group flex flex-col rounded-lg border-2 border-accent bg-foreground p-ds-md transition-colors hover:bg-accent/5" data-oid="e1d6843081">
              <div className="flex aspect-video items-center justify-center rounded-md border-2 border-dashed border-accent/40 bg-accent/10" data-oid="786940c340">
                <p className="font-label text-caption uppercase text-accent/70" data-oid="6ec277dbb0">Project still — 16:9</p>
              </div>
              <p className="mt-ds-md font-label text-caption uppercase text-accent/70" data-oid="ec77db76af">V.06 — Trailer</p>
              <h4 className="mt-ds-xs font-heading text-2xl font-bold text-accent" data-oid="79394cf38c">Project title</h4>
              <p className="mt-ds-sm font-body text-body text-accent/70" data-oid="6ec1520824">One-line description of the edit, client and runtime.</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
