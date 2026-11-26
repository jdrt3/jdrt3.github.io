import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { prepare1080pVideo, readCached1080pVideo } from "../lib/prepare1080pVideo";
import { observeMediaVisibility } from "../lib/mediaVisibility";
import { setEmbeddedPlayerActive } from "../lib/performanceBudget";
import { useLoopingMotionVideo } from "./useLoopingMotionVideo";

type Props = {
  src: string;
  title: string;
  presentation?: "carousel" | "preview";
};

/** Reuse an already optimized copy, but never force visitors to download and
 * encode a large source just by scrolling past a project. */
export function BufferedLoopVideo({ src, title, presentation = "carousel" }: Props) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [requested, setRequested] = useState(presentation === "preview");
  const [localSource, setLocalSource] = useState<string>();
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string>();
  const [attempt, setAttempt] = useState(0);
  const [optimize, setOptimize] = useState(false);
  const [userStarted, setUserStarted] = useState(presentation === "preview");
  const videoRef = useLoopingMotionVideo(localSource || "", userStarted);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || requested) return;
    let active = true;
    let checked = false;
    const stop = observeMediaVisibility(frame, (visible) => {
      if (!visible || checked) return;
      checked = true;
      void readCached1080pVideo(src).then((url) => {
        if (active && url) setRequested(true);
      });
    });
    return () => { active = false; stop(); };
  }, [src, requested]);

  useEffect(() => {
    if (!requested) return;
    let active = true;
    setLoading(true);
    setError(undefined);
    setProgress(0);
    setLocalSource(undefined);
    if (!optimize) {
      void readCached1080pVideo(src).then((url) => {
        if (active) setLocalSource(url || src);
      });
      return () => { active = false; };
    }
    // This expensive operation is now an explicit user choice, not a hidden
    // page-load task. It can also be cancelled and is shared across previews.
    const frame = frameRef.current;
    if (frame) setEmbeddedPlayerActive(frame, true);
    const job = prepare1080pVideo(src);
    const notify = (value: number) => { if (active) setProgress(value); };
    notify(job.progress);
    job.listeners.add(notify);
    void job.ready.then((url) => {
      if (active) setLocalSource(url);
    }).catch((reason: unknown) => {
      if (active) {
        setLoading(false);
        setError(reason instanceof Error ? reason.message : "The lighter copy couldn’t be prepared.");
      }
    }).finally(() => { if (frame) setEmbeddedPlayerActive(frame, false); });
    return () => {
      active = false;
      job.listeners.delete(notify);
      if (!job.listeners.size) job.cancel();
      if (frame) setEmbeddedPlayerActive(frame, false);
    };
  }, [src, requested, attempt, optimize]);

  function start() { setUserStarted(true); setRequested(true); setOptimize(false); setAttempt((value) => value + 1); }

  return (
    <div
      ref={frameRef}
      data-presentation={presentation}
      className="relative aspect-[9/16] w-full overflow-hidden rounded-md bg-muted data-[presentation=preview]:flex data-[presentation=preview]:max-h-[60dvh] data-[presentation=preview]:items-center data-[presentation=preview]:justify-center data-[presentation=preview]:bg-background" data-oid="0c2c965278" data-oid-component-root="true" data-oid-text-editable="false" data-oid-text-source="element:video|expression:0294ea61e21c|expression:c648e76a66eb|expression:6f15079f71e4"
    >
      <video
        ref={videoRef}
        aria-label={title}
        aria-busy={loading}
        data-presentation={presentation}
        muted loop controls playsInline preload="none"
        onLoadedMetadata={() => setLoading(false)}
        onLoadedData={() => setLoading(false)}
        onCanPlay={() => setLoading(false)}
        onError={() => { setLoading(false); setError("Playback couldn’t start. Retry or prepare a lighter copy."); }}
        className="block h-auto w-full data-[presentation=preview]:max-h-[60dvh] data-[presentation=preview]:w-auto data-[presentation=preview]:max-w-full" data-oid="b69f4b6474"
      />
      {!requested && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-ds-md bg-muted p-ds-lg" data-oid="9311f6d41a">
          <button type="button" onClick={start} className="ds-button ds-button-secondary gap-ds-sm" aria-label={`Play ${title}`} data-oid="c40ff02c50"><Play aria-hidden="true" className="size-5" data-oid="b77a6ac18f" />Play video</button>
          <p className="type-caption text-center text-muted-foreground" data-oid="8dbe6f38a9">Loads when you’re ready.</p>
          <button type="button" onClick={() => { setUserStarted(true); setRequested(true); setOptimize(true); }} className="ds-button ds-button-secondary" data-oid="5c6aa10bd6">Prepare lighter 1080p copy</button>
        </div>
      )}
      {loading && !error && (
        <div role="status" className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-ds-md bg-muted p-ds-lg" data-oid="d6844bcd75" data-oid-text-editable="false" data-oid-text-source="element:p|expression:881a6014fc58">
          <p className="type-caption text-center text-muted-foreground" data-oid="c7f9aee060">{optimize ? `Preparing 1080p copy… ${progress}%` : "Loading video…"}</p>
          {optimize && <><p className="type-caption text-center text-muted-foreground" data-oid="cdc5131751">One-time conversion on this device. This may take a while.</p><button type="button" onClick={() => { setOptimize(false); setRequested(false); setLoading(false); }} className="ds-button ds-button-secondary pointer-events-auto" data-oid="7fe767bfe3">Cancel preparation</button></>}
        </div>
      )}
      {error && (
        <div role="alert" className="absolute inset-0 flex flex-col items-center justify-center gap-ds-md bg-muted p-ds-lg" data-oid="c12ed555c6">
          <p className="type-caption text-center text-muted-foreground" data-oid="b6776cd5c5">{error}</p>
          <button type="button" onClick={start} className="ds-button ds-button-secondary" data-oid="30947094ee">Retry playback</button>
          <button type="button" onClick={() => { setOptimize(true); setAttempt((value) => value + 1); }} className="ds-button ds-button-secondary" data-oid="19246a345c">Prepare lighter 1080p copy</button>
        </div>
      )}
    </div>
  );
}
