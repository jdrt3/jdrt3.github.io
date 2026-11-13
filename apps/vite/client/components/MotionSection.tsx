import { assetPath } from "../lib/assetPath"

export function MotionSection() {
  return (
    <section id="motion" className="relative overflow-hidden bg-accent py-ds-3xl text-accent-foreground" data-oid="17aeac8324" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="pointer-events-none absolute -right-40 top-1/3 h-[560px] w-[560px] rounded-full bg-accent-foreground/10 blur-[140px]" data-oid="e1920d0a2b" />
      <div className="relative mx-auto max-w-[1600px] px-ds-xl" data-oid="18dac47a99">
        <div className="grid grid-cols-12 items-end gap-ds-lg" data-oid="f28e8b53cc">
          <p className="order-3 col-span-12 font-body text-body text-accent-foreground/80 lg:order-1 lg:col-span-3" data-oid="822bcb6330">Logo reveals, explainer animations, UI motion and title sequences — timing and easing tuned until every frame earns its place.</p>
          <div className="order-2 col-span-12 lg:col-span-6 lg:text-right" data-oid="02dc9368be">
            <p className="font-label text-label uppercase text-accent-foreground/80" data-oid="2aedd86063">Segment 02 — Motion Design</p>
            <h2 className="mt-ds-md font-heading text-[4.5rem] font-bold uppercase leading-none tracking-tight text-accent-foreground" data-oid="2cf857bd88">Everything eases in.</h2>
          </div>
          <p className="order-1 col-span-12 font-display text-[12rem] font-extrabold leading-none text-accent-foreground/20 lg:order-3 lg:col-span-3 lg:text-right" data-oid="282343f9f3">02</p>
        </div>

        <div className="relative mt-ds-2xl grid grid-cols-12 gap-ds-lg" data-oid="a9d6c4f244">
          <div className="relative col-span-12 aspect-[16/10] overflow-hidden rounded-lg border-4 border-foreground bg-foreground lg:col-span-7" data-oid="9e63f39c6b">
            <img
              src={assetPath("mercury-stock/adobe-stock-334457515-bbb371b39674.jpg")}
              alt="Swirling light streaks in long exposure"
              className="h-full w-full object-cover"
              onError={(event) => { event.currentTarget.hidden = true }} data-oid="a4c6b7a131"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-accent/80 to-transparent" data-oid="e62ed7dfa1" />
            <div className="absolute bottom-ds-xl left-ds-xl" data-oid="b02f6241ad">
              <p className="font-label text-caption uppercase text-accent-foreground/80" data-oid="aa8b73d9bc">M.01 — Title sequence</p>
              <h3 className="mt-ds-xs font-heading text-heading font-bold text-accent-foreground" data-oid="1c0223b103">Signal / Noise Festival</h3>
            </div>
          </div>

          <div className="col-span-12 flex flex-col justify-between gap-ds-lg lg:col-span-5 lg:pt-ds-2xl" data-oid="1fa895805f">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border-4 border-foreground bg-foreground lg:-ml-ds-3xl lg:-rotate-2" data-oid="39222bea4d">
              <img
                src={assetPath("mercury-stock/adobe-stock-537709762-42d0c6cc98f1.jpg")}
                alt="Colorful neon light stripes"
                className="h-full w-full object-cover"
                onError={(event) => { event.currentTarget.hidden = true }} data-oid="8965fee8b5"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-accent/80 to-transparent" data-oid="527a0ccc4a" />
              <div className="absolute bottom-ds-lg left-ds-lg" data-oid="3726bd9b78">
                <p className="font-label text-caption uppercase text-accent-foreground/80" data-oid="cdb9a64a3e">M.02 — Brand loop</p>
                <h3 className="mt-ds-xs font-heading text-2xl font-bold text-accent-foreground" data-oid="23c66c5787">Prism Bank Identity in Motion</h3>
              </div>
            </div>

            <div className="rounded-lg bg-foreground p-ds-lg" data-oid="6dbe858bd6">
              <div className="flex items-center justify-between" data-oid="e5d9b15790">
                <p className="font-label text-caption uppercase text-accent/70" data-oid="baad3ed21f">Graph editor — ease out</p>
                <p className="font-label text-caption text-accent" data-oid="410b1061ec">cubic-bezier(.16,1,.3,1)</p>
              </div>
              <svg viewBox="0 0 400 120" className="mt-ds-md h-28 w-full" aria-hidden="true" data-oid="f9a5b8b911">
                <path d="M0 115 C 64 115, 120 5, 400 5" fill="none" stroke="var(--accent)" strokeWidth="3" />
                <line x1="0" y1="115" x2="64" y2="115" stroke="var(--accent)" strokeOpacity="0.4" strokeDasharray="4 4" />
                <line x1="400" y1="5" x2="120" y2="5" stroke="var(--accent)" strokeOpacity="0.4" strokeDasharray="4 4" />
                <circle cx="0" cy="115" r="6" fill="var(--accent)" />
                <circle cx="400" cy="5" r="6" fill="var(--accent)" />
              </svg>
            </div>
          </div>
        </div>

        <div className="mt-ds-2xl grid grid-cols-4 border-t border-accent-foreground/30" data-oid="96538cb613">
          <div className="border-r border-accent-foreground/30 pr-ds-lg pt-ds-lg" data-oid="fca3835933">
            <p className="font-display text-[3.5rem] font-extrabold leading-none text-accent-foreground" data-oid="e3fa92f53f">120+</p>
            <p className="mt-ds-sm font-label text-caption uppercase text-accent-foreground/70" data-oid="491398394d">Animated pieces</p>
          </div>
          <div className="border-r border-accent-foreground/30 px-ds-lg pt-ds-lg" data-oid="54a6bc22f2">
            <p className="font-display text-[3.5rem] font-extrabold leading-none text-accent-foreground" data-oid="706c9d3b7e">2D/3D</p>
            <p className="mt-ds-sm font-label text-caption uppercase text-accent-foreground/70" data-oid="7dc34f9c98">After Effects · Cinema 4D</p>
          </div>
          <div className="border-r border-accent-foreground/30 px-ds-lg pt-ds-lg" data-oid="c2c9e7dc49">
            <p className="font-display text-[3.5rem] font-extrabold leading-none text-accent-foreground" data-oid="3aa4e1da4a">Lottie</p>
            <p className="mt-ds-sm font-label text-caption uppercase text-accent-foreground/70" data-oid="9a70c9ed2f">UI & product motion</p>
          </div>
          <div className="pl-ds-lg pt-ds-lg" data-oid="4ecc677930">
            <p className="font-display text-[3.5rem] font-extrabold leading-none text-accent-foreground" data-oid="84db186156">60fps</p>
            <p className="mt-ds-sm font-label text-caption uppercase text-accent-foreground/70" data-oid="08c47935d7">Social-first delivery</p>
          </div>
        </div>

        <div className="mt-ds-2xl" data-oid="938f9ad4f4">
          <div className="flex items-end justify-between border-b border-accent-foreground/30 pb-ds-md" data-oid="6867495e94">
            <h3 className="font-heading text-heading font-bold uppercase text-accent-foreground" data-oid="ac69c6208c">More motion</h3>
            <p className="font-label text-caption uppercase text-accent-foreground/70" data-oid="ebcdf01e52">3 projects — placeholders</p>
          </div>
          <div className="mt-ds-xl grid grid-cols-1 gap-ds-lg md:grid-cols-3" data-oid="9e9fe594d2">
            <article className="flex flex-col rounded-lg bg-foreground p-ds-md transition-transform hover:-translate-y-1" data-oid="2f90f47d35">
              <div className="flex aspect-video items-center justify-center rounded-md border-2 border-dashed border-accent/40 bg-accent/10" data-oid="8b14924b8e">
                <p className="font-label text-caption uppercase text-accent/70" data-oid="2a94f4c59c">Animation frame — 16:9</p>
              </div>
              <p className="mt-ds-md font-label text-caption uppercase text-accent/70" data-oid="f2ef77d43d">M.03 — Explainer</p>
              <h4 className="mt-ds-xs font-heading text-2xl font-bold text-accent" data-oid="b629c10263">Project title</h4>
              <p className="mt-ds-sm font-body text-body text-accent/70" data-oid="76858f1ac3">One-line description of the animation, tools and format.</p>
            </article>
            <article className="flex flex-col rounded-lg bg-foreground p-ds-md transition-transform hover:-translate-y-1" data-oid="6307d8eb10">
              <div className="flex aspect-video items-center justify-center rounded-md border-2 border-dashed border-accent/40 bg-accent/10" data-oid="e4f83cf06a">
                <p className="font-label text-caption uppercase text-accent/70" data-oid="7b7ce34b86">Animation frame — 16:9</p>
              </div>
              <p className="mt-ds-md font-label text-caption uppercase text-accent/70" data-oid="80e27ed66f">M.04 — UI motion</p>
              <h4 className="mt-ds-xs font-heading text-2xl font-bold text-accent" data-oid="0cb94e46f8">Project title</h4>
              <p className="mt-ds-sm font-body text-body text-accent/70" data-oid="f7ec337bff">One-line description of the animation, tools and format.</p>
            </article>
            <article className="flex flex-col rounded-lg bg-foreground p-ds-md transition-transform hover:-translate-y-1" data-oid="0224038643">
              <div className="flex aspect-video items-center justify-center rounded-md border-2 border-dashed border-accent/40 bg-accent/10" data-oid="67d404ce58">
                <p className="font-label text-caption uppercase text-accent/70" data-oid="81fe470933">Animation frame — 16:9</p>
              </div>
              <p className="mt-ds-md font-label text-caption uppercase text-accent/70" data-oid="5c6739ae09">M.05 — Logo reveal</p>
              <h4 className="mt-ds-xs font-heading text-2xl font-bold text-accent" data-oid="4c1d03d090">Project title</h4>
              <p className="mt-ds-sm font-body text-body text-accent/70" data-oid="48e4e68a97">One-line description of the animation, tools and format.</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
