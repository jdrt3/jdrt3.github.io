import { ArrowDown, ArrowDownRight, ArrowUpRight, Play } from "lucide-react";
import { assetPath } from "../lib/assetPath";
import { useProject } from "./ProjectContext";
import { VideoProjectPreview } from "./VideoProjectPreview";
import { EyesOpenNotes } from "./VideoProjectNotes";

export function Hero() {
  const openProject = useProject();
  return (
    <section id="top" className="relative scroll-mt-ds-3xl overflow-hidden bg-transparent text-foreground" data-oid="1a757ff370" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto max-w-[2400px] px-ds-lg pt-ds-xl sm:px-ds-xl lg:px-ds-2xl lg:pt-ds-2xl 2xl:px-ds-3xl" data-oid="a6a2c76b97">
        <div className="flex flex-wrap items-center justify-between gap-ds-md" data-oid="d65040baf1">
          <p className="type-caption flex items-center gap-ds-sm uppercase text-muted-foreground" data-oid="ddb776c692"><span aria-hidden="true" className="size-2 rounded-full bg-primary" data-oid="949557a32f" style={{ backgroundColor: "#5e00ff" }} />Independent creative / John The Artisan</p>
          <p className="type-caption hidden uppercase text-muted-foreground sm:block" data-oid="4d4db62260">A little intention. A lot of soul.</p>
        </div>
        <div className="grid items-end gap-ds-xl pb-ds-xl pt-ds-xl lg:grid-cols-12 lg:pb-ds-2xl" data-oid="caaa798bbe">
          <h1 className="type-heading md:font-display md:text-display md:font-extrabold md:tracking-[var(--text-display--letter-spacing)] lg:col-span-9" data-oid="d70014f1ab">{"\"AND HE SAW THAT"}<br data-oid="ec819b8bc1" />{"IT WAS "}<span className="text-primary" data-oid="a9e32e6843" style={{ color: "#5e00ff" }}>{"GOOD.\""}</span></h1>
          <div className="flex flex-col items-start gap-ds-lg lg:col-span-3 lg:pb-ds-sm" data-oid="4ee0ebdac0">
            <p className="type-body max-w-xs text-muted-foreground" data-oid="a8623911da">Video editor. Motion designer.<br data-oid="41963cdbd0" />Visual storyteller. Turning good ideas into things you can’t ignore.</p>
            <a href="#video" className="type-label inline-flex items-center gap-ds-lg uppercase text-foreground hover:text-primary" data-oid="a89cd0018d">Explore the work <ArrowDownRight className="size-5" data-oid="32096a8834" /></a>
          </div>
        </div>
        <button type="button" aria-haspopup="dialog" aria-label="Watch the Eyes Open music video" onClick={() => openProject({ title: '“Eyes Open” Music Video', notes: <EyesOpenNotes />, appearance: "video", preview: <VideoProjectPreview src="https://drive.google.com/file/d/1e4wBIolycVUZiJWxzBwB796-RpQBVDSK/preview" title="Eyes Open" /> })} className="hero-film group relative flex aspect-[4/3] w-full cursor-pointer items-center justify-center overflow-hidden rounded-md border border-border bg-muted text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:aspect-[16/7]" data-oid="f70dae628e">
          <img src={assetPath("mercury-stock/adobe-stock-230537992-37e175b65613.jpg")} alt="Sculptural desert dunes catching the last light of the sun" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" onError={(event) => {event.currentTarget.hidden = true;}} data-oid="0e67d6e40f" />
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-background/20" data-oid="e3c51a9a15" />
          <span className="relative flex size-14 items-center justify-center rounded-full border border-foreground/60 bg-background/10 backdrop-blur-sm transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground sm:size-20" data-oid="ec0b20ee83"><Play className="size-7 fill-current" data-oid="2b3b30213e" /></span>
          <span className="type-caption absolute left-ds-lg top-ds-lg flex items-center gap-ds-sm uppercase" data-oid="b25b7681e1"><span aria-hidden="true" className="size-2 rounded-full bg-primary" data-oid="f2dc9187b9" />SOL / In every frame</span>
          <span className="absolute bottom-ds-lg left-ds-lg text-left" data-oid="f4926f9ca1"><span className="type-caption block uppercase text-foreground/70" data-oid="5676e3b65d">A feeling, not just a frame.</span><span className="type-body mt-ds-sm block font-bold sm:font-heading sm:text-heading sm:tracking-[var(--text-heading--letter-spacing)]" data-oid="01f5447903">Press play. Feel something.</span></span>
          <span className="type-caption absolute bottom-ds-lg right-ds-lg hidden items-center gap-ds-md uppercase sm:flex" data-oid="ca7658011c">Watch a film <ArrowUpRight className="size-5" data-oid="20f2a282f1" /></span>
        </button>
        <div className="grid grid-cols-1 border-b border-border py-ds-lg sm:grid-cols-3" data-oid="311193d55e">
          <a href="#video" className="type-label flex items-center justify-between gap-ds-xl py-ds-md uppercase hover:text-primary sm:pr-ds-xl" data-oid="ee02342fe4"><span className="flex items-center gap-ds-md" data-oid="3a09828fa9"><span className="text-primary" data-oid="450b6dd121">01</span>Video editing</span><ArrowDown className="size-4" data-oid="1457b42f72" /></a>
          <a href="#motion" className="type-label flex items-center justify-between gap-ds-xl border-y border-border py-ds-md uppercase hover:text-secondary sm:border-x sm:border-y-0 sm:px-ds-xl" data-oid="d881d8f0b2"><span className="flex items-center gap-ds-md" data-oid="9c0ea087fb"><span className="text-secondary" data-oid="1cf616ac2f">02</span>Motion design</span><ArrowDown className="size-4" data-oid="ceb149715d" /></a>
          <a href="#graphic" className="type-label flex items-center justify-between gap-ds-xl py-ds-md uppercase hover:text-accent sm:pl-ds-xl" data-oid="11aed7ab68"><span className="flex items-center gap-ds-md" data-oid="f8359de839"><span className="text-accent" data-oid="58245b6608">03</span>Graphic design</span><ArrowDown className="size-4" data-oid="30639d4a58" /></a>
        </div>
      </div>
    </section>);

}