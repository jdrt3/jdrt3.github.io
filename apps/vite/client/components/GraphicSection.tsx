import { assetPath } from "../lib/assetPath"

export function GraphicSection() {
  return (
    <section id="graphic" className="relative border-t border-border bg-background py-ds-3xl" data-oid="bff61250d7" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto max-w-[1600px] px-ds-xl" data-oid="486f7d9711">
        <div className="grid grid-cols-12 items-end gap-ds-lg" data-oid="936344d480">
          <p className="col-span-12 font-display text-[12rem] font-extrabold leading-none text-accent/20 lg:col-span-3" data-oid="d72c35e3dd">03</p>
          <div className="col-span-12 lg:col-span-6" data-oid="65f54bd6cc">
            <p className="font-label text-label uppercase text-accent" data-oid="05cab4834e">Segment 03 — Graphic Design</p>
            <h2 className="mt-ds-md font-heading text-[4.5rem] font-bold uppercase leading-none tracking-tight text-foreground" data-oid="bb43a19359">Built to be remembered.</h2>
          </div>
          <p className="col-span-12 font-body text-body text-muted-foreground lg:col-span-3" data-oid="638615f566">Identities, posters, packaging and editorial layouts — bold systems that work in print, on screen and in motion.</p>
        </div>

        <div className="mt-ds-2xl grid grid-cols-12 grid-rows-[auto_auto] gap-ds-lg" data-oid="ecaaeee253">
          <div className="relative col-span-12 row-span-2 overflow-hidden rounded-lg border border-border bg-card lg:col-span-5" data-oid="90714a8796">
            <img
              src={assetPath("mercury-stock/adobe-stock-482375066-072d9fc9d23d.jpg")}
              alt="Black poster frame leaning against a dark wall"
              className="h-full min-h-[560px] w-full object-cover"
              onError={(event) => { event.currentTarget.hidden = true }} data-oid="42f0c695a7"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" data-oid="589431be9b" />
            <div className="absolute bottom-ds-xl left-ds-xl" data-oid="e31061f2a8">
              <p className="font-label text-caption uppercase text-accent" data-oid="1261d0de06">G.01 — Poster series</p>
              <h3 className="mt-ds-xs font-heading text-heading font-bold text-foreground" data-oid="50b1da11a0">Nocturne Jazz Club</h3>
            </div>
          </div>

          <div className="col-span-12 flex flex-col justify-between rounded-lg bg-accent p-ds-xl lg:col-span-4" data-oid="fddaaf6200">
            <p className="font-label text-caption uppercase text-accent-foreground" data-oid="0aa20e58d8">G.02 — Brand identity</p>
            <p className="my-ds-xl font-display text-[7rem] font-extrabold uppercase leading-[0.85] tracking-tighter text-accent-foreground" data-oid="24511d7ee4">Kiln<span className="text-primary" data-oid="504b40f6a9">&</span>Co</p>
            <h3 className="font-heading text-xl font-bold text-accent-foreground" data-oid="e34efddca1">Ceramics studio — logo, type, packaging</h3>
          </div>

          <div className="col-span-12 grid grid-rows-2 gap-ds-lg lg:col-span-3" data-oid="36cacaac84">
            <div className="flex flex-col justify-between rounded-lg bg-secondary p-ds-lg" data-oid="4fef7883cb">
              <p className="font-label text-caption uppercase text-secondary-foreground" data-oid="8b0b6e2dac">G.03 — Typeface</p>
              <p className="font-display text-[5rem] font-extrabold leading-none text-secondary-foreground" data-oid="2a6fd0e5b4">Aa</p>
              <h3 className="font-heading text-lg font-bold text-secondary-foreground" data-oid="2614419ddb">Grotta Display</h3>
            </div>
            <div className="flex flex-col justify-between rounded-lg border border-border bg-card p-ds-lg" data-oid="edf2835ce6">
              <p className="font-label text-caption uppercase text-muted-foreground" data-oid="01f85ae381">Palette — G.02</p>
              <div className="flex gap-ds-xs" aria-hidden="true" data-oid="abf9776762">
                <div className="h-12 flex-1 rounded-sm bg-accent" data-oid="0da8245fbb" />
                <div className="h-12 flex-1 rounded-sm bg-primary" data-oid="d520a8ea73" />
                <div className="h-12 flex-1 rounded-sm bg-foreground" data-oid="fc11c8db35" />
                <div className="h-12 flex-1 rounded-sm bg-muted" data-oid="8bf79dda3e" />
              </div>
              <h3 className="font-heading text-lg font-bold text-foreground" data-oid="0bd2f28bae">Color & type systems</h3>
            </div>
          </div>

          <div className="relative col-span-12 overflow-hidden rounded-lg border border-border bg-card lg:col-span-7" data-oid="c9818b7d54">
            <img
              src={assetPath("mercury-stock/adobe-stock-683955201-8b3d8e2ae78f.jpg")}
              alt="Wide format printer printing a color design"
              className="h-full max-h-[320px] min-h-[260px] w-full object-cover"
              onError={(event) => { event.currentTarget.hidden = true }} data-oid="c9878c5637"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent" data-oid="53f4544193" />
            <div className="absolute bottom-ds-xl left-ds-xl max-w-md" data-oid="37282ecc8d">
              <p className="font-label text-caption uppercase text-accent" data-oid="61e972d45a">G.04 — Print & packaging</p>
              <h3 className="mt-ds-xs font-heading text-heading font-bold text-foreground" data-oid="dc17a69f74">Field Notes Annual Report</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
