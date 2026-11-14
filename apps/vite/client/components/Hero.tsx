import { UserRound } from "lucide-react"

export function Hero() {
  return (
    <section id="top" className="scroll-mt-ds-3xl bg-foreground text-accent" data-oid="49191c5b28" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto grid min-h-[680px] max-w-7xl grid-cols-1 items-center gap-ds-2xl px-ds-lg py-ds-2xl md:grid-cols-2 md:px-ds-2xl lg:gap-ds-3xl lg:py-32" data-oid="1a25e7fd25">
        <div className="mx-auto flex max-w-xl flex-col gap-ds-xl" data-oid="47e6fd9e75">
          <h1 className="type-heading text-accent lg:type-display" data-oid="f0b74a3978">A little about me.</h1>
          <p className="mx-auto max-w-xl font-body text-2xl font-normal leading-relaxed md:text-3xl" data-oid="a6b8d042e2">
            I'm Alex. I turn raw footage, moving shapes and bold ideas into things that make you feel something. Through video editing, motion design and graphic design, I bring stories to life with a fresh perspective and a little soul.
          </p>
        </div>
        <figure className="flex aspect-[4/5] w-full max-w-sm flex-col items-center justify-center gap-ds-lg justify-self-center overflow-hidden rounded-[calc(var(--radius-xl)*4)] border border-dashed border-accent/40 bg-accent/5 lg:max-w-md" aria-label="Profile image placeholder" data-oid="ea8171e8c7">
          <UserRound className="size-20 text-accent/40" strokeWidth={1} aria-hidden="true" data-oid="1eb258582a" />
          <figcaption className="type-caption text-center uppercase text-accent/60" data-oid="eedab05a6d">Your profile photo</figcaption>
        </figure>
      </div>
    </section>
  )
}
