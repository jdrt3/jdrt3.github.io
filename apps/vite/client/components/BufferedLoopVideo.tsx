import { useEffect, useRef, useState } from "react";
import { prepare1080pVideo } from "../lib/prepare1080pVideo";

type Props = {
  src: string;
  title: string;
  presentation?: "carousel" | "preview";
};

/** Make it Fizzy uses a genuinely re-encoded Full HD MP4, not a CSS resize.
 * Native playback owns looping and scrubbing; no timers seek or reload it. */
export function BufferedLoopVideo({ src, title, presentation = "carousel" }: Props) {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [requested, setRequested] = useState(presentation === "preview");
  const [localSource, setLocalSource] = useState<string>();
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string>();
  const [attempt, setAttempt] = useState(0);
  const [useOriginal, setUseOriginal] = useState(false);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || requested) return;
    // Prepare shortly before this section comes into view, not alongside every
    // other media file on the initial page load.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setRequested(true);
        observer.disconnect();
      }
    }, { rootMargin: "800px" });
    observer.observe(frame);
    return () => observer.disconnect();
  }, [requested]);

  useEffect(() => {
    if (!requested) return;
    let active = true;
    setLoading(true);
    setError(undefined);
    setLocalSource(undefined);
    setProgress(0);
    if (useOriginal) {
      // Explicit compatibility escape hatch; never silently call the original
      // file “1080p” if encoding isn't supported by the visitor's browser.
      setLocalSource(src);
      return;
    }
    const job = prepare1080pVideo(src);
    const notify = (value: number) => { if (active) setProgress(value); };
    notify(job.progress);
    job.listeners.add(notify);
    void job.ready.then((url) => {
      if (active) setLocalSource(url);
    }).catch((reason: unknown) => {
      if (active) {
        setLoading(false);
        setError(reason instanceof Error ? reason.message : "The lighter video couldn’t be prepared. Please retry.");
      }
    });
    return () => {
      active = false;
      job.listeners.delete(notify);
    };
  }, [src, requested, attempt, useOriginal]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !localSource) return;
    let disposed = false;
    let inView = false;
    let allowed = false;
    let userPaused = false;
    let playPending = false;
    let lastControlInput = -Infinity;

    function play() {
      if (disposed || !allowed || userPaused || playPending || !video!.paused || video!.seeking || video!.error) return;
      playPending = true;
      void video!.play().catch(() => {
        // Native controls remain available if autoplay is denied.
      }).finally(() => { playPending = false; });
    }
    function updateVisibility() {
      const modal = document.querySelector("dialog[open]");
      allowed = inView && !document.hidden && (!modal || modal.contains(video!));
      if (allowed) play();
      else video!.pause();
    }
    function onInput(event: Event) {
      if (!event.isTrusted) return;
      if (event instanceof KeyboardEvent && ![" ", "k", "K", "Enter", "MediaPlayPause"].includes(event.key)) return;
      lastControlInput = performance.now();
    }
    function onPause() {
      // Only a recent native-control gesture marks a deliberate pause. Pausing
      // the hidden carousel behind its preview must not pause the preview too.
      if (allowed && !document.hidden && !video!.seeking && !video!.ended && performance.now() - lastControlInput < 800) {
        userPaused = true;
      }
    }
    function onPlay() {
      userPaused = false;
      if (!allowed) video!.pause();
    }
    function onReady() {
      if (disposed) return;
      setLoading(false);
      play();
    }
    function onError() {
      if (disposed) return;
      setLoading(false);
      setError("Playback couldn’t start. Retry the video or try the original file.");
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updateVisibility();
    });
    observer.observe(video);
    const dialogs = new MutationObserver(updateVisibility);
    dialogs.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });
    video.addEventListener("pointerdown", onInput, true);
    video.addEventListener("keydown", onInput, true);
    video.addEventListener("pause", onPause);
    video.addEventListener("play", onPlay);
    video.addEventListener("loadeddata", onReady);
    video.addEventListener("canplay", onReady);
    video.addEventListener("error", onError);
    document.addEventListener("visibilitychange", updateVisibility);
    window.addEventListener("pageshow", updateVisibility);

    // Assign exactly once per prepared source. No stall watchdog, periodic
    // one-millisecond seeks, decoder resets, or source swapping during playback.
    video.src = localSource;
    video.load();
    return () => {
      disposed = true;
      observer.disconnect();
      dialogs.disconnect();
      video.removeEventListener("pointerdown", onInput, true);
      video.removeEventListener("keydown", onInput, true);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("play", onPlay);
      video.removeEventListener("loadeddata", onReady);
      video.removeEventListener("canplay", onReady);
      video.removeEventListener("error", onError);
      document.removeEventListener("visibilitychange", updateVisibility);
      window.removeEventListener("pageshow", updateVisibility);
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, [localSource, attempt]);

  return (
    <div
      ref={frameRef}
      data-presentation={presentation}
      data-loading={loading || Boolean(error)}
      className="relative w-full overflow-hidden rounded-md bg-muted data-[loading=true]:aspect-[9/16] data-[presentation=preview]:flex data-[presentation=preview]:max-h-[60dvh] data-[presentation=preview]:items-center data-[presentation=preview]:justify-center data-[presentation=preview]:bg-background" data-oid="6a123a2470" data-oid-component-root="true" data-oid-text-editable="false" data-oid-text-source="element:video|expression:61f1565e39c5|expression:2123bc37c62a"
    >
      <video
        ref={videoRef}
        aria-label={title}
        aria-busy={loading}
        data-presentation={presentation}
        muted
        loop
        controls
        playsInline
        preload="auto"
        className="block h-auto w-full data-[presentation=preview]:max-h-[60dvh] data-[presentation=preview]:w-auto data-[presentation=preview]:max-w-full" data-oid="09971aef81"
      />
      {loading && !error && (
        <div role="status" className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-ds-sm bg-muted p-ds-lg" data-oid="b2e6fda0e1" data-oid-text-editable="false" data-oid-text-source="element:p|expression:0f176d509cce">
          <p className="type-caption text-center text-muted-foreground" data-oid="4960b6e6b5">{useOriginal ? "Loading original video…" : localSource ? "Starting 1080p playback…" : `Preparing 1080p playback… ${progress}%`}</p>
          {!localSource && !useOriginal && <p className="type-caption text-center text-muted-foreground" data-oid="f23f004a66">First-time preparation. The lighter video is saved on this device when storage is available.</p>}
        </div>
      )}
      {error && (
        <div role="alert" className="absolute inset-0 flex flex-col items-center justify-center gap-ds-md bg-muted p-ds-lg" data-oid="8b2d259e2b" data-oid-text-editable="false" data-oid-text-source="element:p|element:button|expression:c8fa846cb3fe">
          <p className="type-caption text-center text-muted-foreground" data-oid="35ef0248b0">{error}</p>
          <button type="button" onClick={() => { setUseOriginal(false); setAttempt((value) => value + 1); }} className="ds-button ds-button-secondary" data-oid="ec7e859a6d">Retry video</button>
          {!useOriginal && <button type="button" onClick={() => setUseOriginal(true)} className="ds-button ds-button-secondary" data-oid="a57102441e">Play original instead</button>}
        </div>
      )}
    </div>
  );
}
