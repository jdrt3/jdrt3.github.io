import { useCallback, useEffect, useRef, useState } from "react";
import { Image as ImageIcon } from "lucide-react";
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
  const progress = exiting ? 100 : Math.round((settled / 3) * 100);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="portfolio-loader-title"
      aria-describedby="portfolio-loader-description"
      data-exiting={exiting}
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-y-auto bg-background px-ds-lg py-ds-xl text-foreground opacity-100 transition-opacity duration-300 data-[exiting=true]:opacity-0 motion-reduce:transition-none"
      onKeyDown={(event) => {
        if (event.key === "Escape") finish();
        if (event.key === "Tab") { event.preventDefault(); enter.current?.focus(); }
      }} data-oid="84ec9a9fe6" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-radial from-muted/30 via-background to-background" data-oid="f570d32f18" />
      <h1 ref={heading} id="portfolio-loader-title" tabIndex={-1} className="sr-only" data-oid="c08c055cda">Loading portfolio</h1>
      <p id="portfolio-loader-description" className="sr-only" data-oid="f69d6bf740">Preparing the opening visuals and first motion clip. The portfolio will open automatically. Press Escape to enter now.</p>

      <div className="relative flex w-full max-w-lg flex-col gap-ds-lg" data-oid="f82b183491">
        <div className="flex aspect-video w-full flex-col items-center justify-center gap-ds-md rounded-sm border border-dashed border-border bg-card/60" data-oid="fb94081fb8">
          <ImageIcon aria-hidden="true" strokeWidth={1} className="size-8 text-muted-foreground" data-oid="f805a1d639" />
          <p className="type-caption uppercase text-muted-foreground" data-oid="53576c42f7">Image placeholder</p>
        </div>

        <div className="flex flex-col gap-ds-sm" data-oid="71294be421">
          <div
            role="progressbar"
            aria-label="Portfolio preparation"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            aria-valuetext={`${settled} of 3 preparation checks complete`}
            className="h-ds-sm w-full overflow-hidden rounded-sm bg-muted" data-oid="60ed3b18ae"
          >
            <div
              className="h-full w-full origin-left bg-[#5e00ff] transition-transform duration-300 motion-reduce:transition-none"
              style={{ transform: `scaleX(${progress / 100})` }} data-oid="b54c330f5b" data-oid-style-dynamic="transform"
            />
          </div>
          <div className="flex items-center justify-between gap-ds-md" data-oid="f80b8b7804">
            <p className="type-caption uppercase text-muted-foreground" data-oid="d35b96fdad">Loading</p>
            <output aria-label="Preparation progress" className="type-caption tabular-nums text-muted-foreground" data-oid="e0c2d4c750" data-oid-text-editable="false" data-oid-text-source="expression:5aaf8905f32a|text">{progress}%</output>
          </div>
        </div>

        <button ref={enter} type="button" onClick={finish} className="ds-button ds-button-primary sr-only focus:not-sr-only" data-oid="d66c3bedf6">Enter portfolio now</button>
      </div>
    </div>
  );
}
