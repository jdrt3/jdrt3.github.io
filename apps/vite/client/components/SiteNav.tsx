import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SunMark } from "./SunMark";

export function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const desktopNavigation = window.matchMedia("(min-width: 768px)");
    const closeOnResize = () => { if (desktopNavigation.matches) setMenuOpen(false); };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    desktopNavigation.addEventListener("change", closeOnResize);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      desktopNavigation.removeEventListener("change", closeOnResize);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-foreground/20 bg-accent/95 text-foreground backdrop-blur-md" data-oid="d6f9943682" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-text-editable="false" data-oid-text-source="element:div|expression:7414180cf442" style={{ backgroundColor: "#0032ff" }}>
      <div className="mx-auto flex max-w-[1920px] items-center justify-between gap-ds-lg px-ds-md py-ds-md sm:px-ds-lg sm:py-ds-lg md:px-ds-2xl" data-oid="aefdae2eb7">
        <a href="#top" onClick={() => setMenuOpen(false)} className="flex items-center gap-ds-sm" aria-label="Sol — back to top" data-oid="7c7d151341">
          <SunMark className="size-9" />
          <span className="type-heading" data-oid="631dbe3207">sol.</span>
        </a>
        <p className="type-caption hidden uppercase lg:block" data-oid="e268c73232" style={{ fontStyle: "italic" }}>{"\"And he saw that it was good\""}</p>
        <nav aria-label="Main navigation" className="hidden items-center gap-ds-xl md:flex" data-oid="5b72d8982f">
          <a href="#video" className="type-label uppercase underline-offset-4 hover:underline" data-oid="672b6b72f0">Video</a>
          <a href="#motion" className="type-label uppercase underline-offset-4 hover:underline" data-oid="4d938bd143">Motion</a>
          <a href="#graphic" className="type-label uppercase underline-offset-4 hover:underline" data-oid="a59a693e85">Design</a>
          <a href="#contact" className="ds-button ds-button-primary rounded-full border-foreground bg-foreground px-ds-lg py-ds-sm text-accent hover:bg-foreground/90" data-oid="8e72965236">Let's talk <ArrowUpRight className="size-4" data-oid="d8c87fd888" /></a>
        </nav>
        <button ref={menuButton} type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? "Close navigation" : "Open navigation"} className="ds-button ds-button-secondary min-h-12 min-w-12 border-foreground/30 bg-transparent text-foreground hover:border-foreground hover:bg-foreground hover:text-accent md:hidden" data-oid="bc67fbaa2c">
          {menuOpen ? <X className="size-5" data-oid="36057bb307" /> : <Menu className="size-5" data-oid="fa1a21294e" />}
        </button>
      </div>
      {menuOpen &&
      <nav id="mobile-navigation" aria-label="Mobile navigation" className="flex max-h-[70dvh] flex-col overflow-y-auto overscroll-contain border-t border-foreground/20 px-ds-md py-ds-sm sm:px-ds-lg md:hidden" data-oid="8921a09d9c">
          <a onClick={() => setMenuOpen(false)} href="#video" className="type-label flex min-h-12 items-center py-ds-md uppercase" data-oid="82b0e6a26d">01 / Video editing</a>
          <a onClick={() => setMenuOpen(false)} href="#motion" className="type-label flex min-h-12 items-center py-ds-md uppercase" data-oid="27b516154e">02 / Motion design</a>
          <a onClick={() => setMenuOpen(false)} href="#graphic" className="type-label flex min-h-12 items-center py-ds-md uppercase" data-oid="c3be4399ba">03 / Graphic design</a>
          <a onClick={() => setMenuOpen(false)} href="#contact" className="type-label flex min-h-12 items-center py-ds-md uppercase" data-oid="6212dae118">Let's talk ↗</a>
        </nav>
      }
    </header>);

}