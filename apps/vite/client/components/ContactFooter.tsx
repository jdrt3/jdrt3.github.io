import { ArrowUpRight } from "lucide-react"

export function ContactFooter() {
  return (
    <footer id="contact" className="relative overflow-hidden bg-accent text-accent-foreground" data-oid="0c5f8b5963" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="pointer-events-none absolute -bottom-40 left-1/3 h-[500px] w-[700px] rounded-full bg-accent-foreground/10 blur-[160px]" data-oid="330c22b598" />
      <div className="relative mx-auto max-w-[1600px] px-ds-xl py-ds-3xl" data-oid="a045cc8223">
        <p className="font-label text-label uppercase text-accent-foreground/80" data-oid="76ea57f393">■ End of reel — Fade to contact</p>
        <h2 className="mt-ds-lg max-w-6xl font-display text-display font-extrabold uppercase text-accent-foreground lg:text-[8rem]" data-oid="cd504cfb1c">Got a project? <span className="text-accent-foreground/60" data-oid="93c9b66c3e">Let's roll.</span></h2>
        <div className="mt-ds-2xl flex flex-wrap items-center gap-ds-lg" data-oid="6da4bf2ece">
          <a href="mailto:hello@alexrivera.studio" className="ds-button ds-button-primary inline-flex items-center gap-ds-sm bg-foreground text-accent hover:bg-foreground/90" data-oid="02b099c69b">hello@alexrivera.studio <ArrowUpRight className="h-4 w-4" data-oid="5e098e9926" /></a>
          <a href="#top" className="ds-button ds-button-secondary border-accent-foreground/50 bg-transparent text-accent-foreground hover:bg-accent-foreground/10 hover:text-accent-foreground" data-oid="8764cf298d">Back to top</a>
        </div>

        <div className="mt-ds-3xl flex items-center justify-between border-t border-accent-foreground/30 pt-ds-lg" data-oid="ca5c7562d5">
          <p className="font-label text-caption text-accent-foreground/70" data-oid="72468a905a">© 2026 Alex Rivera — Video · Motion · Graphic</p>
          <ul className="flex gap-ds-lg" data-oid="03dd1d41ed">
            <li data-oid="3ed1df8a39"><a href="https://vimeo.com" className="font-label text-caption uppercase text-accent-foreground/70 hover:text-accent-foreground" data-oid="377ea4f447">Vimeo</a></li>
            <li data-oid="26444ec079"><a href="https://instagram.com" className="font-label text-caption uppercase text-accent-foreground/70 hover:text-accent-foreground" data-oid="daa30629b3">Instagram</a></li>
            <li data-oid="8ff7ef122d"><a href="https://behance.net" className="font-label text-caption uppercase text-accent-foreground/70 hover:text-accent-foreground" data-oid="8db759d349">Behance</a></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
