import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Menu, X } from "lucide-react";
import { SunMark } from "./SunMark";

export function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menuOpen && !document.querySelector("dialog[open]")) {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [menuOpen]);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 text-foreground backdrop-blur-md" data-oid="f845286a03" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-text-editable="false" data-oid-text-source="element:div|expression:6c27c377ad14">
      <div className="mx-auto flex max-w-[2400px] items-center justify-between gap-ds-lg px-ds-lg py-ds-lg sm:px-ds-xl lg:px-ds-2xl 2xl:px-ds-3xl" data-oid="6a4fcaa057">
        <a href="#top" onClick={() => setMenuOpen(false)} className="flex items-center gap-ds-sm" aria-label="SOL — back to top" data-oid="fdc7452852"><SunMark className="size-9 text-primary" /><span className="type-heading" data-oid="ed7f4d4258" style={{ fontFamily: "Montserrat" }}>{"JOHN D. ARTISAN"}</span></a>
        <p className="type-caption hidden uppercase text-muted-foreground xl:block" data-oid="0625d07191" style={{ fontFamily: "Montserrat", fontWeight: "800" }}>{"MVIXIXXXI"}</p>
        <nav aria-label="Main navigation" className="hidden items-center gap-ds-xl md:flex" data-oid="aff713bf48">
          <a href="#video" className="type-label flex items-center gap-ds-sm uppercase hover:text-primary" data-oid="e5477852cc" style={{ fontFamily: "Montserrat" }}>Work <ArrowDownRight className="size-4 text-primary" data-oid="262e475639" /></a>
          <a href="#contact" className="ds-button ds-button-primary gap-ds-lg px-ds-lg py-ds-md" data-oid="6c93067f37" style={{ backgroundColor: "#5e00ff", color: "#fcfcfc" }}>Let’s talk <ArrowUpRight className="size-4" data-oid="1dfc52a53d" /></a>
        </nav>
        <button ref={menuButton} type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? "Close navigation" : "Open navigation"} className="ds-button ds-button-secondary min-h-12 min-w-12 border-border bg-transparent text-foreground hover:bg-muted hover:text-foreground md:hidden" data-oid="82823d8099">{menuOpen ? <X className="size-5" data-oid="68fa76ba8e" /> : <Menu className="size-5" data-oid="14eabd21f5" />}</button>
      </div>
      {menuOpen && <nav id="mobile-navigation" aria-label="Mobile navigation" className="flex flex-col border-t border-border px-ds-lg pb-ds-lg md:hidden" data-oid="fe7ceb7727">
        <a href="#video" onClick={() => setMenuOpen(false)} className="type-label py-ds-md uppercase" data-oid="2a80460e91">01 / Video editing</a>
        <a href="#motion" onClick={() => setMenuOpen(false)} className="type-label py-ds-md uppercase" data-oid="860e39e2ad">02 / Motion design</a>
        <a href="#graphic" onClick={() => setMenuOpen(false)} className="type-label py-ds-md uppercase" data-oid="6d334f0d00">03 / Graphic design</a>
        <a href="#contact" onClick={() => setMenuOpen(false)} className="type-label flex items-center gap-ds-sm py-ds-md uppercase text-primary" data-oid="27c0de4a26">Let’s talk <ArrowUpRight className="size-4" data-oid="83ef534525" /></a>
      </nav>}
    </header>);

}