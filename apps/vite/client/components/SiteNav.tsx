export function SiteNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-accent/20 bg-foreground/95 backdrop-blur-md" data-oid="77dddddef0" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-ds-xl py-ds-md" data-oid="36b8b02730">
        <a href="#top" className="font-display text-xl font-extrabold tracking-tight text-accent" data-oid="2e916f5e11">
          ALEX RIVERA<span className="text-accent" data-oid="8c2d77157b">.</span>
        </a>
        <nav className="flex items-center gap-ds-xl" data-oid="1d0818d483">
          <a href="#video" className="font-label text-label uppercase text-accent/70 transition-colors hover:text-accent" data-oid="663e542cdd">01 Video</a>
          <a href="#motion" className="font-label text-label uppercase text-accent/70 transition-colors hover:text-accent" data-oid="f6ef15daf6">02 Motion</a>
          <a href="#graphic" className="font-label text-label uppercase text-accent/70 transition-colors hover:text-accent" data-oid="d8daaa269a">03 Graphic</a>
          <a href="#contact" className="ds-button ds-button-primary bg-accent text-accent-foreground hover:bg-accent/90" data-oid="8e32cd1093">Let's talk</a>
        </nav>
      </div>
    </header>
  )
}
