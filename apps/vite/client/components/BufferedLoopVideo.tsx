import { useEffect, useRef, useState } from "react";

// This short project is downloaded once, ahead of viewing. Both its carousel
// and dialog player reuse the same local Blob, including on subsequent loops.
// Keep the URL for this page's lifetime; revoking it when one player unmounts
// would interrupt the other player.
const bufferedFiles = new Map<string, Promise<string>>();

function bufferFile(src: string) {
  const cached = bufferedFiles.get(src);
  if (cached) return cached;

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 60000);
  const pending = fetch(src, { signal: controller.signal, cache: "force-cache" })
    .then(async (response) => {
      if (!response.ok) throw new Error("Video download failed");
      const file = await response.blob();
      if (!file.size) throw new Error("Empty video file");
      return URL.createObjectURL(file);
    })
    .catch((error: unknown) => {
      bufferedFiles.delete(src);
      throw error;
    })
    .finally(() => window.clearTimeout(timeout));
  bufferedFiles.set(src, pending);
  return pending;
}

type Props = {
  src: string;
  title: string;
  presentation?: "carousel" | "preview";
};

/** Fully buffered playback, with recovery for a frozen (not just paused)
 * decoder. Only used by Make it Fizzy; other projects retain their players. */
export function BufferedLoopVideo({ src, title, presentation = "carousel" }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [localSource, setLocalSource] = useState<string>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>();
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(undefined);
    setLocalSource(undefined);
    void bufferFile(src).then((url) => {
      if (active) setLocalSource(url);
    }).catch(() => {
      if (active) {
        setLoading(false);
        setError("The video couldn’t finish loading. Please retry.");
      }
    });
    return () => { active = false; };
  }, [src, attempt]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !localSource) return;

    let disposed = false;
    let inView = false;
    let allowed = false;
    let userPaused = false;
    let playPending = false;
    let lastInput = -Infinity;
    let lastSeek = -Infinity;
    let lastTime = 0;
    let lastAdvance = performance.now();
    let recoveryStep = 0;
    let reloads = 0;
    let restoreTime: number | undefined;
    let pauseTimer: number | undefined;
    let failed = false;

    function resetClock() {
      lastTime = video!.currentTime;
      lastAdvance = performance.now();
    }

    function play() {
      if (disposed || failed || !allowed || userPaused || playPending ||
        pauseTimer !== undefined || video!.seeking) return;
      if (!video!.paused && !video!.ended) return;
      playPending = true;
      void video!.play().catch(() => {
        // Autoplay restrictions are retried on a real gesture, not a tight loop.
      }).finally(() => { playPending = false; });
    }

    function updateVisibility() {
      const modal = document.querySelector("dialog[open]");
      allowed = inView && !document.hidden && (!modal || modal.contains(video!));
      resetClock();
      if (allowed) play();
      else if (!video!.paused) video!.pause();
    }

    function onInput(event: Event) {
      if (!event.isTrusted) return;
      if (event instanceof KeyboardEvent &&
        ![" ", "k", "K", "Enter", "MediaPlayPause", "MediaPause", "MediaPlay"].includes(event.key)) return;
      lastInput = performance.now();
    }

    function onPointerCancel() { lastInput = -Infinity; }

    function onPause() {
      window.clearTimeout(pauseTimer);
      pauseTimer = window.setTimeout(() => {
        pauseTimer = undefined;
        if (disposed || !allowed || !video!.paused || video!.ended || video!.seeking) return;
        const now = performance.now();
        // Preserve deliberate pauses; do not mistake scrubbing or our own
        // visibility/reload pauses for a viewer's stop command.
        if (now - lastInput < 1000 && now - lastSeek > 1000 && restoreTime === undefined) {
          userPaused = true;
        } else play();
      }, 250);
    }

    function onPlay() {
      window.clearTimeout(pauseTimer);
      pauseTimer = undefined;
      userPaused = false;
      resetClock();
      if (!allowed) video!.pause();
    }

    function onSeeking() { lastSeek = performance.now(); resetClock(); }
    function onSeeked() { lastSeek = performance.now(); resetClock(); play(); }
    function onReady() { setLoading(false); play(); }
    function onMetadata() {
      if (restoreTime !== undefined) {
        const end = Number.isFinite(video!.duration) ? Math.max(0, video!.duration - 0.05) : restoreTime;
        video!.currentTime = Math.min(restoreTime, end);
        restoreTime = undefined;
      }
      resetClock();
      play();
    }
    function onEnded() {
      if (!allowed || userPaused) return;
      video!.currentTime = 0;
      play();
    }

    function reloadDecoder() {
      if (failed || disposed) return;
      if (reloads >= 2 || video!.error?.code === MediaError.MEDIA_ERR_SRC_NOT_SUPPORTED) {
        failed = true;
        setLoading(false);
        setError("Playback was interrupted. Retry the video.");
        return;
      }
      reloads += 1;
      restoreTime = video!.currentTime;
      lastInput = -Infinity;
      resetClock();
      // This reload reads the already-downloaded Blob, not the network.
      video!.load();
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updateVisibility();
    });
    observer.observe(video);
    // Don't decode a second copy behind the enlarged project preview.
    const dialogs = new MutationObserver(updateVisibility);
    dialogs.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });

    video.addEventListener("pointerdown", onInput, true);
    video.addEventListener("keydown", onInput, true);
    video.addEventListener("pointercancel", onPointerCancel);
    video.addEventListener("pause", onPause);
    video.addEventListener("play", onPlay);
    video.addEventListener("seeking", onSeeking);
    video.addEventListener("seeked", onSeeked);
    video.addEventListener("loadedmetadata", onMetadata);
    video.addEventListener("loadeddata", onReady);
    video.addEventListener("canplay", onReady);
    video.addEventListener("ended", onEnded);
    video.addEventListener("error", reloadDecoder);
    document.addEventListener("visibilitychange", updateVisibility);
    document.addEventListener("pointerup", play);
    document.addEventListener("keyup", play);
    window.addEventListener("pageshow", updateVisibility);

    const watchdog = window.setInterval(() => {
      if (!allowed || failed || userPaused || video.seeking || video.playbackRate === 0 ||
        performance.now() - Math.max(lastInput, lastSeek) < 1500) {
        resetClock();
        return;
      }
      const time = video.currentTime;
      if (Math.abs(time - lastTime) > 0.04) {
        resetClock();
        recoveryStep = 0;
        return;
      }
      play();
      if (performance.now() - lastAdvance < 4000) return;
      if (recoveryStep === 0 && video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA &&
        Number.isFinite(video.duration) && video.duration > 0) {
        recoveryStep = 1;
        // A one-millisecond seek unsticks a decoder without a visible skip.
        video.currentTime = time + 0.001 < video.duration ? time + 0.001 : 0;
        resetClock();
      } else {
        recoveryStep = 0;
        reloadDecoder();
      }
    }, 1000);

    // Listeners are attached before assigning the Blob so cache hits cannot
    // race loadedmetadata/canplay. React never swaps a playing video's source.
    video.src = localSource;
    video.load();

    return () => {
      disposed = true;
      window.clearTimeout(pauseTimer);
      window.clearInterval(watchdog);
      observer.disconnect();
      dialogs.disconnect();
      video.removeEventListener("pointerdown", onInput, true);
      video.removeEventListener("keydown", onInput, true);
      video.removeEventListener("pointercancel", onPointerCancel);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("play", onPlay);
      video.removeEventListener("seeking", onSeeking);
      video.removeEventListener("seeked", onSeeked);
      video.removeEventListener("loadedmetadata", onMetadata);
      video.removeEventListener("loadeddata", onReady);
      video.removeEventListener("canplay", onReady);
      video.removeEventListener("ended", onEnded);
      video.removeEventListener("error", reloadDecoder);
      document.removeEventListener("visibilitychange", updateVisibility);
      document.removeEventListener("pointerup", play);
      document.removeEventListener("keyup", play);
      window.removeEventListener("pageshow", updateVisibility);
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, [localSource, attempt]);

  return (
    <div
      data-presentation={presentation}
      data-loading={loading || Boolean(error)}
      className="relative w-full overflow-hidden rounded-md bg-muted data-[loading=true]:aspect-[9/16] data-[presentation=preview]:flex data-[presentation=preview]:max-h-[60dvh] data-[presentation=preview]:items-center data-[presentation=preview]:justify-center data-[presentation=preview]:bg-background" data-oid="6a123a2470" data-oid-component-root="true" data-oid-text-editable="false" data-oid-text-source="element:video|expression:89468752517c|expression:90ddcc6254d8"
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
        <div role="status" className="pointer-events-none absolute inset-0 flex items-center justify-center bg-muted p-ds-lg" data-oid="b2e6fda0e1">
          <p className="type-caption text-center text-muted-foreground" data-oid="4960b6e6b5">Preparing smooth playback…</p>
        </div>
      )}
      {error && (
        <div role="alert" className="absolute inset-0 flex flex-col items-center justify-center gap-ds-md bg-muted p-ds-lg" data-oid="8b2d259e2b">
          <p className="type-caption text-center text-muted-foreground" data-oid="35ef0248b0">{error}</p>
          <button type="button" onClick={() => setAttempt((value) => value + 1)} className="ds-button ds-button-secondary" data-oid="ec7e859a6d">Retry video</button>
        </div>
      )}
    </div>
  );
}
