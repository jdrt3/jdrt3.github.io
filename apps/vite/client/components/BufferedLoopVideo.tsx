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
  describedBy?: string;
  aspectRatio?: number;
  fit?: "contain" | "cover";
};

const posters = new Map<string, string>();

/** Prepare automatically before the section arrives, then loop a complete local
 * file. Every motion project and its dialog share one cached, lighter 720p copy.
 * Playback never competes with another motion clip for an autoplay slot. */
export function BufferedLoopVideo({ src, title, presentation = "carousel", describedBy, aspectRatio = 9 / 16, fit = "contain" }: Props) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [requested, setRequested] = useState(presentation === "preview");
  const [localSource, setLocalSource] = useState<string>();
  const [preparing, setPreparing] = useState(presentation === "preview");
  const [phase, setPhase] = useState<"checking" | "encoding" | "buffering">("checking");
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string>();
  const [attempt, setAttempt] = useState(0);
  const [rebuild, setRebuild] = useState(false);
  const [poster, setPoster] = useState(() => posters.get(src));
  const player = useBufferedMotionPlayback(localSource || src, Boolean(localSource), attempt);

  useEffect(() => {
    setPoster(posters.get(src));
    const video = player.videoRef.current;
    if (!video || localSource || posters.has(src)) return;
    // Retain a real frame during the one-time source handoff. Never cover the
    // thumbnail with a dark full-frame preparation card.
    function capture() {
      if (!video || video.readyState < 2 || video.currentTime < 0.05 || !video.videoWidth || posters.has(src)) return;
      try {
        const canvas = document.createElement("canvas");
        const scale = Math.min(1, 480 / Math.max(video.videoWidth, video.videoHeight));
        canvas.width = Math.max(1, Math.round(video.videoWidth * scale));
        canvas.height = Math.max(1, Math.round(video.videoHeight * scale));
        const context = canvas.getContext("2d");
        if (!context) return;
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const image = canvas.toDataURL("image/jpeg", 0.8);
        posters.set(src, image);
        setPoster(image);
      } catch { /* A restricted canvas must not interrupt playback. */ }
    }
    video.addEventListener("loadeddata", capture);
    video.addEventListener("seeked", capture);
    capture();
    return () => {
      video.removeEventListener("loadeddata", capture);
      video.removeEventListener("seeked", capture);
    };
  }, [src, localSource, player.videoRef]);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    if (presentation === "preview" || !("IntersectionObserver" in window)) {
      setRequested(true);
      return;
    }
    // Warm the current and nearby slides only when their section approaches.
    // Separate roots account for both document and horizontal clipping.
    let nearSection = false;
    let nearSlide = false;
    const request = () => {
      if (!nearSection || !nearSlide) return;
      setRequested(true);
      sectionObserver.disconnect();
      slideObserver.disconnect();
    };
    const sectionObserver = new IntersectionObserver((entries) => {
      nearSection = entries.some((entry) => entry.isIntersecting);
      request();
    }, { rootMargin: "50% 0px" });
    const slideObserver = new IntersectionObserver((entries) => {
      nearSlide = entries.some((entry) => entry.isIntersecting);
      request();
    }, { root: frame.closest(".sol-project-carousel"), rootMargin: "0px 50%" });
    sectionObserver.observe(frame.closest("section") || frame);
    slideObserver.observe(frame);
    return () => { sectionObserver.disconnect(); slideObserver.disconnect(); };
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
      // A shared preparation belongs to the source, not this mounted player.
      // Opening/closing a dialog must not abort the carousel's compression.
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
    <div ref={frameRef} data-preload-motion-src={presentation === "carousel" ? src : undefined} data-presentation={presentation} style={{ aspectRatio: presentation === "carousel" ? aspectRatio : undefined }} className="relative w-full overflow-hidden rounded-md bg-muted data-[presentation=preview]:flex data-[presentation=preview]:max-h-[70dvh] data-[presentation=preview]:items-center data-[presentation=preview]:justify-center data-[presentation=preview]:bg-background" data-oid="58096aa0b3" data-oid-component-root="true" data-oid-text-editable="false" data-oid-text-source="element:video|expression:2ae019272de5|expression:9b5e9c565b14|expression:603630bd09cb" data-oid-style-dynamic="aspectRatio">
      <video
        ref={player.videoRef}
        aria-label={title}
        aria-describedby={describedBy}
        aria-busy={loading}
        data-presentation={presentation}
        data-fit={fit}
        poster={poster}
        autoPlay={Boolean(localSource)} muted loop controls={Boolean(localSource)} playsInline preload="none"
        className="absolute inset-0 block h-full w-full object-contain data-[fit=cover]:object-cover data-[presentation=preview]:static data-[presentation=preview]:h-auto data-[presentation=preview]:max-h-[70dvh] data-[presentation=preview]:w-auto data-[presentation=preview]:max-w-full" data-oid="6cd432577d"
      />
      {loading && !problem && (
        <div role="status" aria-live="polite" className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center justify-center gap-ds-sm bg-background/80 p-ds-md" data-oid="14f8d66856" data-oid-text-editable="false" data-oid-text-source="element:p|expression:e5f67f116a4f">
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
        <div role="alert" className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-ds-md bg-muted p-ds-lg" data-oid="ca430321f3">
          <p className="type-caption text-center text-muted-foreground" data-oid="2fd8fc6f18">{problem}</p>
          <button type="button" onClick={() => start()} className="ds-button ds-button-secondary pointer-events-auto" data-oid="f60cb14885">Retry playback</button>
          <button type="button" onClick={() => start(true)} className="ds-button ds-button-secondary pointer-events-auto" data-oid="aa00a78cb2">Rebuild lighter 720p copy</button>
          <a href={src} target="_blank" rel="noopener noreferrer" className="ds-button ds-button-secondary pointer-events-auto" data-oid="0095790808">Open original video</a>
        </div>
      )}
    </div>
  );
}
