import { ArrowUpRight, Asterisk } from "lucide-react";
import { assetPath } from "../lib/assetPath";

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-ds-3xl border-t border-border bg-card py-ds-2xl text-foreground lg:py-ds-3xl" data-oid="eeb96df81e" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto grid max-w-[2400px] gap-ds-xl px-ds-lg sm:px-ds-xl lg:grid-cols-12 lg:gap-ds-2xl lg:px-ds-2xl 2xl:px-ds-3xl" data-oid="65949c09a9">
        <div className="lg:col-span-3" data-oid="696aa88a66">
          <p className="type-label flex items-center gap-ds-sm uppercase text-primary" data-oid="ff2cd7ec92"><Asterisk className="size-5" data-oid="7b3d25b0a2" />The person behind the pixels</p>
          <p className="type-caption mt-ds-lg uppercase text-muted-foreground" data-oid="0d7bc43226">John The Artisan / SOL</p>
        </div>
        <div className="lg:col-span-9" data-oid="cf5ec5a1b8">
          <h2 className="type-heading max-w-3xl" data-oid="b87ad741c9">Pretty is a start.<br data-oid="52bd92c19a" />Making it <span className="text-primary" data-oid="7723893dac">mean something</span><br data-oid="ede28ed7fc" />is the whole point.</h2>
          <div className="mt-ds-xl grid gap-ds-lg md:grid-cols-2 md:gap-ds-xl" data-oid="b1ad728761">
            <p className="type-body text-muted-foreground" data-oid="4b543fbd4b">I’m John, the creative behind SOL. I work at the intersection of video, motion, and design, bringing a storyteller’s eye and an editor’s instinct to everything I make.</p>
            <p className="type-body text-muted-foreground" data-oid="566eb45cb4">A thoughtful cut. A surprising movement. An identity that feels just right. I believe the best creative work doesn’t just ask for attention—it leaves something behind.</p>
          </div>
          <div className="mt-ds-xl grid grid-cols-2 items-start gap-ds-lg" data-oid="734215ffd1">
            <figure className="overflow-hidden rounded-md bg-muted" data-oid="f4024605d2">
              <img src={assetPath("mercury-stock/adobe-stock-410686542-4ed098c6da49.jpg")} alt="A red sports car emerging from the darkness, a study in energy and light" loading="lazy" className="aspect-[16/10] w-full object-cover" onError={(event) => { event.currentTarget.hidden = true; }} data-oid="daaef892ff" />
              <figcaption className="type-caption border-t border-border p-ds-md uppercase text-muted-foreground" data-oid="ddc7f2c085">A feel for energy.</figcaption>
            </figure>
            <figure className="mt-ds-xl overflow-hidden rounded-md bg-muted" data-oid="ee488c8f37">
              <img src={assetPath("mercury-stock/adobe-stock-250002888-1d66c34904f9.jpg")} alt="Expressive studio portrait captured with stroboscopic movement" loading="lazy" className="aspect-[16/10] w-full object-cover grayscale" onError={(event) => { event.currentTarget.hidden = true; }} data-oid="707e5ccf5d" />
              <figcaption className="type-caption border-t border-border p-ds-md uppercase text-muted-foreground" data-oid="68100c9ed0">An eye for emotion.</figcaption>
            </figure>
          </div>
          <a href="#contact" className="type-label mt-ds-xl inline-flex items-center gap-ds-lg border-b border-primary pb-ds-sm uppercase hover:text-primary" data-oid="ad6d5a5e5e">Sound like your kind of creative? <ArrowUpRight className="size-5 shrink-0" data-oid="cf84c42e60" /></a>
        </div>
      </div>
    </section>
  );
}
