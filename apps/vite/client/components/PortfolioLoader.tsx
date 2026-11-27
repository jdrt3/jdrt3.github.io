import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Film } from "lucide-react";
import { getBufferedVideoSource } from "../lib/bufferedVideoSource";
import { prepare1080pVideo, readCached1080pVideo } from "../lib/prepare1080pVideo";

type CheckState = "waiting" | "ready" | "deferred";
type Checks = { type: CheckState; artwork: CheckState; motion: CheckState };

function imageReady(image: HTMLImageElement) {
  return new Promise<void>((resolve, reject) => {
    const done = () => {
      image.removeEventListener("load", loaded);
      image.removeEventListener("error", failed);
    };
    const loaded = () => { done(); resolve(); };
    const failed = () => { done(); reject(new Error("Artwork deferred")); };
    if (image.complete) {
      if (image.naturalWidth) resolve();
      else reject(new Error("Artwork deferred"));
      return;
    }
    image.addEventListener("load", loaded, { once: true });
    image.addEventListener("error", failed, { once: true });
  }).then(() => image.decode?.().catch(() => {}));
}

/** Wait for actual opening resources, not a simulated countdown. Preparation
 * joins the player's existing job/cache, so entry never restarts a download.
 * Do not eagerly fetch every film, iframe or graphic in the portfolio. */
export function PortfolioLoader({ onReady }: { onReady: () => void }) {
  const [checks, setChecks] = useState<Checks>({ type: "waiting", artwork: "waiting", motion: "waiting" });
  const [exiting, setExiting] = useState(false);
  const leaving = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const enter = useRef<HTMLButtonElement>(null);
  const finish = useCallback(() => {
    if (leaving.current) return;
    leaving.current = true;
    setExiting(true);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    heading.current?.focus({ preventScroll: true });
    return () => { root.style.overflow = overflow; };
  }, []);

  useEffect(() => {
    if (!exiting) return;
    const timer = window.setTimeout(onReady, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 300);
    return () => window.clearTimeout(timer);
  }, [exiting, onReady]);

  useEffect(() => {
    let active = true;
    const update = (key: keyof Checks, value: CheckState) => {
      if (active && !leaving.current) setChecks((previous) => ({ ...previous, [key]: value }));
    };
    async function track(key: keyof Checks, task: Promise<unknown>) {
      try { await task; update(key, "ready"); }
      catch { update(key, "deferred"); }
    }

    // Never strand visitors behind a large file, blocked player or slow font.
    const deadline = window.setTimeout(finish, 10_000);
    const type = track("type", document.fonts?.ready || Promise.resolve());
    const artwork = track("artwork", Promise.all(
      Array.from(document.querySelectorAll<HTMLImageElement>(".sol-portfolio #top img")).map(imageReady),
    ));

    async function warmOpeningMotion() {
      // Prioritize the hero's download before warming the first motion clip.
      await artwork;
      if (!active || leaving.current) return;
      const src = document.querySelector<HTMLElement>(".sol-portfolio [data-preload-motion-src]")?.dataset.preloadMotionSrc;
      const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
      if (!src || connection?.saveData || /^(slow-)?2g$/.test(connection?.effectiveType || "")) {
        update("motion", "deferred");
        return;
      }
      await track("motion", (async () => {
        const cached = await readCached1080pVideo(src);
        if (cached) return cached;
        if (typeof Worker !== "undefined" && "VideoEncoder" in globalThis && "VideoDecoder" in globalThis) {
          try { return await prepare1080pVideo(src).ready; }
          catch { /* Use the same complete-file fallback as the player. */ }
        }
        return getBufferedVideoSource(src);
      })());
    }

    void Promise.all([type, artwork, warmOpeningMotion()]).then(() => {
      if (active) finish();
    });
    return () => {
      active = false;
      window.clearTimeout(deadline);
      // An in-flight motion job deliberately continues: the carousel will
      // reuse it, including after a visitor chooses to enter immediately.
    };
  }, [finish]);

  const settled = Object.values(checks).filter((state) => state !== "waiting").length;
  const label = (state: CheckState) => state === "ready" ? "Ready" : state === "deferred" ? "On demand" : "Preparing";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="portfolio-loader-title"
      aria-describedby="portfolio-loader-description"
      data-exiting={exiting}
      className="fixed inset-0 z-[200] flex flex-col overflow-y-auto bg-background px-ds-lg py-ds-lg text-foreground opacity-100 transition-opacity duration-300 data-[exiting=true]:opacity-0 motion-reduce:transition-none sm:p-ds-xl lg:p-ds-2xl"
      onKeyDown={(event) => {
        if (event.key === "Escape") finish();
        if (event.key === "Tab") { event.preventDefault(); enter.current?.focus(); }
      }} data-oid="84ec9a9fe6" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-radial from-muted/60 via-background to-background" data-oid="f570d32f18" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-ds-lg top-ds-lg h-ds-sm border-x border-t border-border sm:inset-x-ds-xl sm:top-ds-xl lg:inset-x-ds-2xl lg:top-ds-2xl" data-oid="c08c055cda" />

      <header className="relative flex flex-wrap items-center justify-between gap-ds-md border-b border-border pb-ds-lg pt-ds-md" data-oid="74dc0a4f11">
        <p className="type-label uppercase" data-oid="c85e4d460e">John D. Artisan</p>
        <p className="type-caption flex items-center gap-ds-sm uppercase text-muted-foreground" data-oid="fb94081fb8"><span aria-hidden="true" className="size-2 rounded-full bg-primary" data-oid="cb25db8db4" />Portfolio / Initializing</p>
      </header>

      <div className="relative mx-auto grid w-full max-w-6xl flex-1 content-center gap-ds-xl py-ds-xl lg:grid-cols-12 lg:items-center lg:gap-ds-2xl lg:py-ds-3xl" data-oid="0d0d91b660">
        <div className="lg:col-span-7" data-oid="a2021d0e74">
          <p className="type-label mb-ds-lg flex items-center gap-ds-sm uppercase text-primary" data-oid="4b64ac0d4b"><Film className="size-4" aria-hidden="true" data-oid="37f6d8bd57" />Before the first frame</p>
          <h1 ref={heading} id="portfolio-loader-title" tabIndex={-1} className="type-heading outline-none md:font-display md:text-display md:font-extrabold md:tracking-[var(--text-display--letter-spacing)]" data-oid="60ed3b18ae">Setting<br data-oid="635b87b152" />the scene<span className="text-primary" data-oid="d14331fe92">.</span></h1>
          <p id="portfolio-loader-description" className="type-body mt-ds-lg max-w-md text-muted-foreground" data-oid="479a3e5fd7">A little preparation for a better first impression. Getting the opening visuals and first motion clip ready.</p>
        </div>

        <div className="border-t border-border pt-ds-lg lg:col-span-5" data-oid="1c680c8777">
          <div className="mb-ds-lg flex items-center justify-between gap-ds-lg" data-oid="61eecb2bd5">
            <p className="type-label uppercase" data-oid="4171cead6c">Pre-flight checks</p>
            <output aria-label="Preparation checks completed" className="type-caption text-muted-foreground" data-oid="dc0d08a662" data-oid-text-editable="false" data-oid-text-source="expression:45807bf2eca8|text">{settled} / 3</output>
          </div>
          <div role="progressbar" aria-label="Opening resources checked" aria-valuemin={0} aria-valuemax={3} aria-valuenow={settled} aria-valuetext={`${settled} of 3 preparation checks complete`} className="h-ds-xs overflow-hidden bg-muted" data-oid="24fc87e47e">
            <div className="h-full w-full origin-left bg-primary transition-transform duration-300 motion-reduce:transition-none" style={{ transform: `scaleX(${settled / 3})` }} data-oid="3568d6bda4" data-oid-style-dynamic="transform" />
          </div>
          <ul className="my-ds-lg" data-oid="0bf92afc1f">
            <li className="flex items-center justify-between gap-ds-md border-b border-border py-ds-md" data-oid="4062eed616">
              <span className="type-caption text-muted-foreground" data-oid="bedb5dcdce">01 / Typography</span>
              <span data-ready={checks.type === "ready"} className="type-caption flex items-center gap-ds-sm uppercase text-muted-foreground data-[ready=true]:text-secondary" data-oid="fd7b3a097e" data-oid-text-editable="false" data-oid-text-source="expression:585d034df44f|expression:bb108cc5f21b">{checks.type === "ready" && <Check aria-hidden="true" className="size-3" data-oid="a2f98d1b4b" />}{label(checks.type)}</span>
            </li>
            <li className="flex items-center justify-between gap-ds-md border-b border-border py-ds-md" data-oid="363632cb78">
              <span className="type-caption text-muted-foreground" data-oid="51066404da">02 / Opening artwork</span>
              <span data-ready={checks.artwork === "ready"} className="type-caption flex items-center gap-ds-sm uppercase text-muted-foreground data-[ready=true]:text-secondary" data-oid="2e2ed50acd" data-oid-text-editable="false" data-oid-text-source="expression:b9e82c4aab32|expression:7f851b6eb7ba">{checks.artwork === "ready" && <Check aria-hidden="true" className="size-3" data-oid="49974a6600" />}{label(checks.artwork)}</span>
            </li>
            <li className="flex items-center justify-between gap-ds-md border-b border-border py-ds-md" data-oid="46944d0ee1">
              <span className="type-caption text-muted-foreground" data-oid="8bb3926310">03 / First motion clip</span>
              <span data-ready={checks.motion === "ready"} className="type-caption flex items-center gap-ds-sm uppercase text-muted-foreground data-[ready=true]:text-secondary" data-oid="950c0076fa" data-oid-text-editable="false" data-oid-text-source="expression:cabe0f3d51e3|expression:4e9811d66424">{checks.motion === "ready" && <Check aria-hidden="true" className="size-3" data-oid="dc05ae91fb" />}{label(checks.motion)}</span>
            </li>
          </ul>
          <p role="status" className="type-caption text-muted-foreground" data-oid="7235a28be6">Other projects load as you explore. We’ll let you in automatically, even on a slow connection.</p>
          <button ref={enter} type="button" onClick={finish} className="ds-button ds-button-primary mt-ds-lg w-full justify-between gap-ds-lg px-ds-lg py-ds-md" data-oid="dd44241a80">Enter portfolio now<ArrowUpRight aria-hidden="true" className="size-4" data-oid="a55108921f" /></button>
        </div>
      </div>

      <footer className="relative flex flex-wrap items-center justify-between gap-ds-md border-t border-border pt-ds-lg" data-oid="6a2d9a730e">
        <p className="type-caption uppercase text-muted-foreground" data-oid="4e00caa8c9">A little intention. A lot of soul.</p>
        <p className="type-caption uppercase text-muted-foreground" data-oid="e50b0994cc"><span className="text-primary" data-oid="f9d03e8487">Video</span> / <span className="text-secondary" data-oid="4e289dcfb2">Motion</span> / <span className="text-accent" data-oid="2f91b01556">Graphic</span></p>
      </footer>
    </div>
  );
}
