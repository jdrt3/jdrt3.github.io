import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { prepare1080pVideo, readCached1080pVideo } from "../lib/prepare1080pVideo";
import { getBufferedVideoSource } from "../lib/bufferedVideoSource";
import { observeMediaVisibility } from "../lib/mediaVisibility";
import { setEmbeddedPlayerActive } from "../lib/performanceBudget";
import { useBufferedMotionPlayback } from "./useBufferedMotionPlayback";

type Props = {
  src: string;
  title: string;
  presentation?: "carousel" | "preview";
};

/** Prepare automatically before the section arrives, then loop a complete local
 * file. The carousel and dialog share one cached, lighter 720p copy. */
export function BufferedLoopVideo({ src, title, presentation = "carousel" }: Props) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [requested, setRequested] = useState(presentation === "preview");
  const [localSource, setLocalSource] = useState<string>();
  const [preparing, setPreparing] = useState(presentation === "preview");
  const [phase, setPhase] = useState<"checking" | "encoding" | "buffering">("checking");
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string>();
  const [attempt, setAttempt] = useState(0);
  const [rebuild, setRebuild] = useState(false);
  const player = useBufferedMotionPlayback(localSource || src, Boolean(localSource), attempt);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    if (presentation === "preview" || !("IntersectionObserver" in window)) {
      setRequested(true);
      return;
    }
    // Observe the section, not a horizontally clipped carousel item, so the
    // copy can be ready before the viewer scrolls or swipes to Fizzy.
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      setRequested(true);
      observer.disconnect();
    }, { rootMargin: "100% 0px" });
    observer.observe(frame.closest("section") || frame);
    return () => observer.disconnect();
  }, [presentation]);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || !requested || !preparing) return;
    const stop = observeMediaVisibility(frame, (visible) => {
      setEmbeddedPlayerActive(frame, visible);
    });
    return () => { stop(); setEmbeddedPlayerActive(frame, false); };
  }, [requested, preparing]);

  useEffect(() => {
    if (!requested) return;
    let active = true;
    let job: ReturnType<typeof prepare1080pVideo> | undefined;
    const notify = (value: number) => { if (active) setProgress(value); };
    setPreparing(true);
    setError(undefined);
    setProgress(0);
    setPhase("checking");

    void (async () => {
      const cached = rebuild ? undefined : await readCached1080pVideo(src);
      if (!active) return;
      let url = cached;
      if (!url && typeof Worker !== "undefined" && "VideoEncoder" in globalThis && "VideoDecoder" in globalThis) {
        setPhase("encoding");
        job = prepare1080pVideo(src, rebuild);
        job.listeners.add(notify);
        notify(job.progress);
        try {
          url = await job.ready;
        } catch {
          // Browser codec support differs. A complete original is safer than
          // leaving a failed preparation overlay covering the native player.
        }
      }
      if (!active) return;
      if (!url) {
        setPhase("buffering");
        url = await getBufferedVideoSource(src);
      }
      if (active) { setLocalSource(url); setPreparing(false); }
    })().catch((reason: unknown) => {
      if (active) {
        setPreparing(false);
        setError(reason instanceof Error ? reason.message : "The video couldn’t be prepared. Please retry.");
      }
    });

    return () => {
      active = false;
      job?.listeners.delete(notify);
      if (job && !job.listeners.size) job.cancel();
    };
  }, [src, requested, attempt, rebuild]);

  function start(forceRebuild = false) {
    setRebuild(forceRebuild);
    setRequested(true);
    setPreparing(true);
    setError(undefined);
    setLocalSource(undefined);
    setAttempt((value) => value + 1);
  }

  const problem = error || player.error;
  const loading = preparing || (Boolean(localSource) && player.buffering);

  return (
    <div ref={frameRef} data-presentation={presentation} className="relative aspect-[9/16] w-full overflow-hidden rounded-md bg-muted data-[presentation=preview]:flex data-[presentation=preview]:aspect-auto data-[presentation=preview]:max-h-[70dvh] data-[presentation=preview]:items-center data-[presentation=preview]:justify-center data-[presentation=preview]:bg-background" data-oid="58096aa0b3" data-oid-component-root="true" data-oid-text-editable="false" data-oid-text-source="element:video|expression:afc7be1c226a|expression:9b5e9c565b14|expression:aac49b75b314">
      <video
        ref={player.videoRef}
        aria-label={title}
        aria-busy={loading}
        data-presentation={presentation}
        autoPlay={Boolean(localSource)} muted loop controls={Boolean(localSource)} playsInline preload="none"
        className="block h-auto w-full data-[presentation=preview]:max-h-[70dvh] data-[presentation=preview]:w-auto data-[presentation=preview]:max-w-full" data-oid="6cd432577d"
      />
      {loading && !problem && (
        <div role="status" aria-live="polite" className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-ds-md bg-background/80 p-ds-lg" data-oid="14f8d66856" data-oid-text-editable="false" data-oid-text-source="element:p|expression:e5f67f116a4f">
          <p className="type-caption text-center text-foreground" data-oid="894482b101">{preparing ? phase === "encoding" ? `Preparing lighter 720p video… ${progress}%` : phase === "buffering" ? "Buffering the complete video…" : "Checking the playback copy…" : "Restoring playback…"}</p>
          {preparing && phase === "encoding" && <p className="type-caption text-center text-muted-foreground" data-oid="014d9a7ed3">Starts automatically when ready. The lighter copy is saved on this device.</p>}
        </div>
      )}
      {player.blocked && !loading && !problem && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-ds-lg" data-oid="5c4857fe14">
          <button type="button" onClick={() => { void player.videoRef.current?.play().catch(() => {}); }} className="ds-button ds-button-secondary pointer-events-auto bg-background/90" data-oid="9475ec9b01"><Play aria-hidden="true" className="size-5" data-oid="f0c3c0644d" />Play video</button>
        </div>
      )}
      {problem && (
        <div role="alert" className="absolute inset-0 flex flex-col items-center justify-center gap-ds-md bg-muted p-ds-lg" data-oid="ca430321f3">
          <p className="type-caption text-center text-muted-foreground" data-oid="2fd8fc6f18">{problem}</p>
          <button type="button" onClick={() => start()} className="ds-button ds-button-secondary" data-oid="f60cb14885">Retry playback</button>
          <button type="button" onClick={() => start(true)} className="ds-button ds-button-secondary" data-oid="aa00a78cb2">Rebuild lighter 720p copy</button>
        </div>
      )}
    </div>
  );
}
