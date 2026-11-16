import { ArrowUp, ArrowUpRight } from "lucide-react";
import { SunMark } from "./SunMark";

export function ContactFooter() {
  return (
    <footer id="contact" className="relative scroll-mt-ds-3xl overflow-hidden bg-accent text-foreground lg:scroll-mt-ds-2xl" data-oid="f8b11e3630" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" style={{ backgroundColor: "#0030f7" }}>
      <div className="pointer-events-none absolute -bottom-1/2 -left-1/4 aspect-square w-3/4 rounded-full border border-foreground/10" data-oid="a045cc8223" />
      <div className="relative mx-auto max-w-[1920px] px-ds-md pb-ds-lg pt-ds-2xl sm:px-ds-lg md:px-ds-2xl lg:pt-ds-3xl" data-oid="e6875370c1">
        <div className="flex flex-wrap items-center justify-between gap-ds-lg border-t border-foreground/40 pt-ds-md" data-oid="cd504cfb1c">
          <p className="type-label uppercase" data-oid="c3275291e8">The next good thing starts here.</p>
          <p className="type-caption flex items-center gap-ds-sm uppercase" data-oid="02b099c69b"><span className="size-2 rounded-full bg-foreground" aria-hidden="true" data-oid="58e9ddd3cc" />Open to new conversations</p>
        </div>
        <div className="grid items-center gap-ds-xl py-ds-2xl lg:grid-cols-12 lg:py-ds-3xl" data-oid="f32e73acce">
          <SunMark className="pointer-events-none hidden w-3/4 -rotate-12 lg:col-span-3 lg:block" />
          <div className="lg:col-span-9" data-oid="d309053356">
            <h2 className="type-heading lg:font-display lg:text-display lg:font-extrabold" data-oid="20c0033f8d">Have a bright idea?<br data-oid="bd51df5876" />Let's give it life.</h2>
            <p className="type-body mt-ds-xl max-w-xl text-foreground/80" data-oid="f490b9025b">A film, a moving identity, or something we haven't put a name to yet. I'd love to hear what you have in mind.</p>
            <a href="mailto:hello@alexrivera.studio" className="type-body mt-ds-xl inline-flex max-w-full items-center gap-ds-lg border-b border-foreground/60 pb-ds-md hover:border-foreground sm:font-heading sm:text-heading sm:font-bold" data-oid="3ed1df8a39"><span className="break-all" data-oid="e9e16e2177">hello@alexrivera.studio</span><ArrowUpRight className="size-8 shrink-0" data-oid="d3ea576bdf" /></a>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-ds-lg border-t border-foreground/30 py-ds-lg" data-oid="6f69ccf5bd">
          <a href="#top" className="flex items-center gap-ds-sm" aria-label="Sol — back to top" data-oid="8a9a116586"><SunMark className="size-7" /><span className="type-heading" data-oid="4fa0f6a70e">sol.</span></a>
          <p className="type-caption uppercase text-foreground/75" data-oid="cc9b93e93c">© 2026 Sol / Alex Rivera</p>
          <p className="type-caption hidden uppercase text-foreground/75 xl:block" data-oid="d95a1baa69">Made with intent. And a little soul.</p>
          <a href="#top" className="type-label flex items-center gap-ds-md uppercase hover:underline" data-oid="524ec1da8e">Back to top <ArrowUp className="size-4" data-oid="7f9c6ae218" /></a>
        </div>
      </div>
    </footer>);

}