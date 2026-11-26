import { ArrowUpRight } from "lucide-react"
import { SunMark } from "./SunMark"

export function GraphicProjectPreview({ design }: { design: "poster" | "identity" | "type" | "editorial" | "packaging" | "festival" }) {
  if (design === "editorial") {
    return (
      <div className="flex min-h-full flex-col justify-between gap-ds-xl bg-foreground p-ds-md text-accent sm:p-ds-xl md:p-ds-2xl" data-oid="1c68c419db" data-oid-component-root="true">
        <p className="type-caption uppercase" data-oid="41b559ef2a">Open Pages / Independent arts journal</p>
        <div className="grid -rotate-3 grid-cols-1 border border-accent/30 shadow-xl sm:grid-cols-2" data-oid="2e51846dec">
          <div className="flex flex-col justify-between gap-ds-2xl border-r border-accent/25 p-ds-lg" data-oid="77e60562bd">
            <p className="type-heading uppercase" data-oid="ade5fda515">Open<br data-oid="d012c10321" />Pages.</p>
            <p className="type-display" data-oid="024bd1e505">04</p>
            <p className="type-caption uppercase" data-oid="2c23a948f6">Space for a different perspective.</p>
          </div>
          <div className="flex flex-col justify-between gap-ds-2xl bg-accent p-ds-lg text-foreground" data-oid="c15c25091e">
            <p className="type-caption uppercase" data-oid="15af369721">Art / Design / Culture</p>
            <SunMark className="w-full" />
            <p className="type-label uppercase" data-oid="abd480213a">A journal for curious minds.</p>
          </div>
        </div>
        <p className="type-caption border-t border-accent/25 pt-ds-lg uppercase" data-oid="d9408ec76a">Issue 04 / The art of looking closer</p>
      </div>
    )
  }

  if (design === "packaging") {
    return (
      <div className="flex min-h-full flex-col justify-between gap-ds-xl bg-accent/10 p-ds-md text-accent sm:p-ds-xl md:p-ds-2xl" data-oid="4c50900d23" data-oid-component-root="true">
        <p className="type-caption uppercase" data-oid="42cae3ccd9">Daybreak / Coffee packaging</p>
        <div className="mx-auto flex w-full max-w-sm rotate-3 flex-col items-start gap-ds-lg border border-accent/25 bg-foreground p-ds-md shadow-xl sm:w-4/5 sm:p-ds-xl" data-oid="8386bb1b8d">
          <div className="w-full border-t-4 border-double border-accent/40" data-oid="67770df6b5" />
          <SunMark className="size-20" />
          <p className="type-heading uppercase" data-oid="d15170c168">Day<br data-oid="528cb9b07d" />break.</p>
          <p className="type-label uppercase" data-oid="386f530289">Fresh perspective.<br data-oid="aa0520a26e" />Every morning.</p>
          <div className="w-full border-t border-accent/25 pt-ds-lg" data-oid="2eb0fb594a">
            <p className="type-caption uppercase" data-oid="70dcca56d5">Whole bean coffee / 250g</p>
            <p className="type-caption mt-ds-sm uppercase" data-oid="a359be68a9">Bright & balanced / Medium roast</p>
          </div>
        </div>
        <p className="type-caption border-t border-accent/25 pt-ds-lg uppercase" data-oid="a623c9bc2b">A brighter everyday ritual.</p>
      </div>
    )
  }

  if (design === "festival") {
    return (
      <div className="flex min-h-full flex-col justify-between gap-ds-xl bg-accent p-ds-md text-foreground sm:p-ds-xl md:p-ds-2xl" data-oid="905005c254" data-oid-component-root="true">
        <p className="type-caption uppercase" data-oid="c52651a5b1">In the Loop / Independent culture festival</p>
        <div className="flex items-center justify-center py-ds-xl" aria-hidden="true" data-oid="6ddee3fdc7">
          <div className="aspect-square w-1/2 rounded-full border-8 border-foreground" data-oid="161a2a8b04" />
          <div className="-ml-ds-2xl aspect-square w-1/2 rounded-full border-8 border-foreground" data-oid="19ae6feca9" />
        </div>
        <p className="type-heading uppercase" data-oid="3a7c16ca5d">Art. Sound.<br data-oid="0ce5283937" />Connection.</p>
        <p className="type-heading border-t border-foreground/30 pt-ds-lg" data-oid="d62ceb27fb">In the Loop</p>
        <p className="type-caption uppercase" data-oid="491578b8f9">One gathering. Endless connections.</p>
      </div>
    )
  }

  if (design === "poster") {
    return (
      <div className="flex min-h-full items-center justify-center bg-accent p-ds-md text-foreground sm:p-ds-xl md:p-ds-2xl" data-oid="d4b7b81a37" data-oid-component-root="true">
        <div className="flex aspect-[3/4] w-full max-w-2xl flex-col justify-between border border-accent/20 bg-foreground p-ds-lg text-accent shadow-xl md:p-ds-xl" data-oid="f748415b72">
          <p className="type-caption flex items-center justify-between uppercase" data-oid="6b2e4ec1ee">An independent poster study <ArrowUpRight className="size-5" aria-hidden="true" data-oid="887168e4b4" /></p>
          <p className="type-heading uppercase" data-oid="cfcffa0dc3">Less,<br data-oid="b8342f9bed" />but<br data-oid="19eb5dc189" />louder.</p>
          <div className="flex flex-wrap items-end justify-between gap-ds-md border-t border-accent/25 pt-ds-lg sm:flex-nowrap" data-oid="1ac7fc9ef5">
            <SunMark className="size-16 shrink-0" />
            <p className="type-caption text-right uppercase" data-oid="58e4da87dd">A little less noise.<br data-oid="f7e4dc0705" />A lot more meaning.</p>
          </div>
        </div>
      </div>
    )
  }

  if (design === "identity") {
    return (
      <div className="flex min-h-full flex-col justify-between gap-ds-xl bg-accent/10 p-ds-md text-accent sm:p-ds-xl md:p-ds-2xl" data-oid="7cfa96c3a2" data-oid-component-root="true">
        <p className="type-caption uppercase" data-oid="faa5a6780e">Sol Studio / Visual identity</p>
        <div className="relative flex flex-col items-center py-ds-xl" data-oid="fd7e8eb9fc">
          <div className="flex aspect-[5/3] w-4/5 -rotate-6 items-center justify-center border border-accent/20 bg-foreground p-ds-lg shadow-lg" data-oid="b17fd8fe27">
            <SunMark className="size-24" />
          </div>
          <div className="relative -mt-ds-xl flex aspect-[5/3] w-full rotate-6 flex-col justify-between bg-accent p-ds-lg text-foreground shadow-xl md:p-ds-xl" data-oid="5c5fe1e87e">
            <div className="flex items-center justify-between" data-oid="87f5930465"><p className="type-heading sm:font-display sm:text-display sm:font-extrabold" data-oid="200aabb1e9">sol.</p><SunMark className="size-12" /></div>
            <p className="type-label uppercase" data-oid="bf221324c8">Independent mind.<br data-oid="16a00cb162" />Bright ideas.</p>
          </div>
        </div>
        <p className="type-caption border-t border-accent/25 pt-ds-lg uppercase" data-oid="e6d4c410e4">One color. Endless possibilities.</p>
      </div>
    )
  }

  return (
    <div className="flex min-h-full flex-col justify-between gap-ds-xl border border-accent/20 bg-foreground p-ds-md text-accent sm:p-ds-xl md:p-ds-2xl" data-oid="f811648fab" data-oid-component-root="true">
      <div className="flex justify-between gap-ds-lg" data-oid="56db6684a6"><p className="type-caption uppercase" data-oid="25c438afa9">Good Form</p><p className="type-caption uppercase" data-oid="f5387b7ea5">Type study / 03</p></div>
      <div className="relative flex flex-1 items-center justify-center border-y border-accent/25 py-ds-2xl" data-oid="5526b3e842">
        <span className="pointer-events-none absolute inset-y-0 left-1/4 border-l border-dashed border-accent/25" data-oid="e9058b1701" />
        <span className="pointer-events-none absolute inset-y-0 right-1/4 border-l border-dashed border-accent/25" data-oid="ef896c8d5c" />
        <p className="type-display" data-oid="0022456e63">Aa</p>
      </div>
      <div data-oid="b15c1f8db9">
        <p className="type-heading border-b border-accent/25 pb-ds-lg" data-oid="648ef13324">Bb Cc Dd Ee</p>
        <p className="type-caption py-ds-lg uppercase" data-oid="17bb259b33">A—Z / 0—9 / !?&@</p>
        <p className="type-label border-t border-accent/25 pt-ds-lg uppercase" data-oid="4b2c7ea75a">Character, by design.</p>
      </div>
    </div>
  )
}
