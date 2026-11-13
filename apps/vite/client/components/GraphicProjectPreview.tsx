import { ArrowUpRight } from "lucide-react"
import { SunMark } from "./SunMark"

export function GraphicProjectPreview({ design }: { design: "poster" | "identity" | "type" }) {
  if (design === "poster") {
    return (
      <div className="flex min-h-full items-center justify-center bg-accent p-ds-xl text-foreground md:p-ds-2xl" data-oid="1c68c419db" data-oid-component-root="true">
        <div className="flex aspect-[3/4] w-full max-w-md flex-col justify-between border border-accent/20 bg-foreground p-ds-lg text-accent shadow-xl md:p-ds-xl" data-oid="41b559ef2a">
          <p className="type-caption flex items-center justify-between uppercase" data-oid="6b2e4ec1ee">An independent poster study <ArrowUpRight className="size-5" aria-hidden="true" data-oid="887168e4b4" /></p>
          <p className="type-heading uppercase" data-oid="77e60562bd">Less,<br data-oid="b8342f9bed" />but<br data-oid="19eb5dc189" />louder.</p>
          <div className="flex items-end justify-between gap-ds-md border-t border-accent/25 pt-ds-lg" data-oid="1ac7fc9ef5">
            <SunMark className="size-16 shrink-0" />
            <p className="type-caption text-right uppercase" data-oid="2c23a948f6">A little less noise.<br data-oid="f7e4dc0705" />A lot more meaning.</p>
          </div>
        </div>
      </div>
    )
  }

  if (design === "identity") {
    return (
      <div className="flex min-h-full flex-col justify-between gap-ds-xl bg-accent/10 p-ds-xl text-accent md:p-ds-2xl" data-oid="7cfa96c3a2" data-oid-component-root="true">
        <p className="type-caption uppercase" data-oid="faa5a6780e">Sol Studio / Visual identity</p>
        <div className="relative flex flex-col items-center py-ds-xl" data-oid="fd7e8eb9fc">
          <div className="flex aspect-[5/3] w-4/5 -rotate-6 items-center justify-center border border-accent/20 bg-foreground p-ds-lg shadow-lg" data-oid="b17fd8fe27">
            <SunMark className="size-24" />
          </div>
          <div className="relative -mt-ds-xl flex aspect-[5/3] w-full rotate-6 flex-col justify-between bg-accent p-ds-lg text-foreground shadow-xl md:p-ds-xl" data-oid="5c5fe1e87e">
            <div className="flex items-center justify-between" data-oid="87f5930465"><p className="type-display" data-oid="200aabb1e9">sol.</p><SunMark className="size-12" /></div>
            <p className="type-label uppercase" data-oid="bf221324c8">Independent mind.<br data-oid="16a00cb162" />Bright ideas.</p>
          </div>
        </div>
        <p className="type-caption border-t border-accent/25 pt-ds-lg uppercase" data-oid="e6d4c410e4">One color. Endless possibilities.</p>
      </div>
    )
  }

  return (
    <div className="flex min-h-full flex-col justify-between gap-ds-xl border border-accent/20 bg-foreground p-ds-xl text-accent md:p-ds-2xl" data-oid="f811648fab" data-oid-component-root="true">
      <div className="flex justify-between gap-ds-lg" data-oid="56db6684a6"><p className="type-caption uppercase" data-oid="25c438afa9">Good Form</p><p className="type-caption uppercase" data-oid="f5387b7ea5">Type study / 03</p></div>
      <div className="relative flex flex-1 items-center justify-center border-y border-accent/25 py-ds-2xl" data-oid="5526b3e842">
        <span className="pointer-events-none absolute inset-y-0 left-1/4 border-l border-dashed border-accent/25" data-oid="e9058b1701" />
        <span className="pointer-events-none absolute inset-y-0 right-1/4 border-l border-dashed border-accent/25" data-oid="ef896c8d5c" />
        <p className="type-display" data-oid="0022456e63">Aa</p>
      </div>
      <div data-oid="b15c1f8db9">
        <p className="type-heading border-b border-accent/25 pb-ds-lg" data-oid="648ef13324">Bb Cc Dd Ee</p>
        <p className="type-caption py-ds-lg uppercase" data-oid="c52651a5b1">A—Z / 0—9 / !?&@</p>
        <p className="type-label border-t border-accent/25 pt-ds-lg uppercase" data-oid="6ddee3fdc7">Character, by design.</p>
      </div>
    </div>
  )
}
