import { useEffect, useRef, useState } from "react";
import { observeMediaVisibility } from "../lib/mediaVisibility";
import { setEmbeddedPlayerActive } from "../lib/performanceBudget";

/** One playback owner per motion clip. The effect-pressure signal only reduces
 * decorative work; it never gives one motion project exclusive playback.
 * Only a viewer pause, an obscuring dialog or leaving the viewport pauses it.
 * Sources change once on preparation, not on every carousel/visibility event. */
export function useBufferedMotionPlayback(src: string, playback: boolean, retry: number) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [buffering, setBuffering] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [error, setError] = useState<string>();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let disposed = false;
    let visible = false;
    let attached = false;
    let wanted = playback;
    let systemPause = false;
    let pendingPlay = false;
    let visibilityRevision = 0;
    let recovering = false;
    let recoveries = 0;
    let restoreTime: number | undefined;
    let lastTime = -1;
    let lastFrames = -1;
    let lastMovement = performance.now();
    let lastFrame = performance.now();
    let lastInput = -Infinity;
    let watchdog: ReturnType<typeof setInterval> | undefined;
    setBuffering(playback);
    setBlocked(false);
    setError(undefined);

    function pressure() {
      setEmbeddedPlayerActive(video!, visible && wanted && !video!.paused);
    }
    function stopWatchdog() {
      if (watchdog !== undefined) clearInterval(watchdog);
      watchdog = undefined;
    }
    function pauseForVisibility() {
      if (!video!.paused) {
        systemPause = true;
        video!.pause();
      }
      stopWatchdog();
      setEmbeddedPlayerActive(video!, false);
    }
    function fail(message: string) {
      wanted = false;
      pauseForVisibility();
      setBuffering(false);
      setError(message);
    }
    function play() {
      if (disposed || !visible || !wanted || pendingPlay || video!.seeking || video!.error) return;
      if (!video!.paused) { pressure(); return; }
      pendingPlay = true;
      const revision = visibilityRevision;
      void video!.play().catch((reason: unknown) => {
        if (disposed || !visible) return;
        if (reason instanceof DOMException && reason.name === "NotAllowedError") {
          wanted = false;
          stopWatchdog();
          setBuffering(false);
          setBlocked(true);
        } else if (!(reason instanceof DOMException && reason.name === "AbortError")) {
          fail("Playback couldn’t start. Please retry the player.");
        }
      }).finally(() => {
        pendingPlay = false;
        if (disposed) return;
        if (!visible) pauseForVisibility();
        // A carousel swipe or dialog handoff can pause an in-flight play().
        // Resume after its aborted promise settles, even if canplay won't fire
        // again for an already-buffered file. No recurring play retry loop.
        else if (wanted && video!.paused && revision !== visibilityRevision) play();
      });
    }
    function startWatchdog() {
      if (watchdog !== undefined || !playback) return;
      watchdog = setInterval(() => {
        if (disposed || !visible || !wanted || document.hidden) return;
        const now = performance.now();
        if (video!.seeking) {
          lastMovement = now;
          lastFrame = now;
          return;
        }
        const time = video!.currentTime;
        if (Math.abs(time - lastTime) > 0.02) {
          lastTime = time;
          lastMovement = now;
        }
        // Detect a stuck decoder as well as a network/buffer stall.
        const frames = video!.getVideoPlaybackQuality?.().totalVideoFrames;
        if (frames !== undefined && frames !== lastFrames) {
          lastFrames = frames;
          lastFrame = now;
        }
        const stuckFrames = frames !== undefined && frames > 0 && now - lastFrame >= 5_000;
        if (now - lastMovement < 5_000 && !stuckFrames) return;
        if (recoveries >= 2) {
          fail("The player is still having trouble decoding this video. Retry playback or rebuild the lighter copy.");
          return;
        }
        recoveries += 1;
        recovering = true;
        restoreTime = Number.isFinite(time) ? time : 0;
        lastMovement = now;
        lastFrame = now;
        setBuffering(true);
        // Reload the already buffered blob, never redownload a healthy video
        // or seek on a recurring timer. Restore the position once it is ready.
        video!.load();
      }, 1000);
    }
    function onMetadata() {
      if (restoreTime !== undefined) {
        const position = Math.min(restoreTime, Math.max(0, video!.duration - 0.1));
        restoreTime = undefined;
        if (position > 0 && Number.isFinite(position)) video!.currentTime = position;
      } else if (!playback && video!.duration > 0) {
        video!.currentTime = Math.min(0.1, video!.duration / 2);
      }
    }
    function onReady() {
      if (!playback) return;
      recovering = false;
      setBuffering(false);
      play();
    }
    function onPlay() {
      wanted = true;
      setBlocked(false);
      setError(undefined);
      if (!visible) { pauseForVisibility(); return; }
      lastMovement = performance.now();
      lastFrame = performance.now();
      startWatchdog();
      pressure();
    }
    function onPlaying() {
      recovering = false;
      setBuffering(false);
      pressure();
    }
    function onPause() {
      if (systemPause) {
        systemPause = false;
        if (visible && wanted) play();
        return;
      }
      if (recovering || !visible || video!.ended) return;
      // load(), a decoder reset or a browser lifecycle pause isn't a viewer
      // pause. Those must not silently disable the next automatic play.
      if (performance.now() - lastInput < 1000) {
        wanted = false;
        setBuffering(false);
        stopWatchdog();
        pressure();
      } else if (wanted) play();
    }
    function onInput(event: Event) {
      if (!event.isTrusted) return;
      if (event instanceof KeyboardEvent && ![" ", "k", "K", "Enter", "MediaPlayPause"].includes(event.key)) return;
      lastInput = performance.now();
    }
    function onCancel() { lastInput = -Infinity; }
    function onWaiting() { if (wanted && visible) setBuffering(true); }
    function onSeeking() {
      lastMovement = performance.now();
      lastFrame = performance.now();
    }
    function onError() {
      if (playback) fail("This copy couldn’t be decoded. Retry playback or rebuild the lighter copy.");
    }
    video.addEventListener("loadedmetadata", onMetadata);
    video.addEventListener("canplay", onReady);
    video.addEventListener("seeked", onReady);
    video.addEventListener("play", onPlay);
    video.addEventListener("playing", onPlaying);
    video.addEventListener("pause", onPause);
    video.addEventListener("waiting", onWaiting);
    video.addEventListener("stalled", onWaiting);
    video.addEventListener("seeking", onSeeking);
    video.addEventListener("error", onError);
    video.addEventListener("pointerdown", onInput, true);
    video.addEventListener("pointercancel", onCancel, true);
    video.addEventListener("keydown", onInput, true);

    // Set the actual media properties before attaching the source. Muted JSX
    // alone is not enough in every browser when a source is attached later.
    video.defaultMuted = true;
    video.muted = true;
    video.autoplay = playback;
    video.playsInline = true;

    const stopWatching = observeMediaVisibility(video, (active) => {
      visibilityRevision += 1;
      visible = active;
      if (!active) { pauseForVisibility(); return; }
      lastMovement = performance.now();
      lastFrame = performance.now();
      if (!attached) {
        attached = true;
        video.preload = playback ? "auto" : "metadata";
        // A load-triggered pause is system-owned, never a manual pause.
        recovering = playback;
        video.src = src;
        video.load();
      }
      if (wanted) { startWatchdog(); play(); }
    });

    return () => {
      disposed = true;
      stopWatching();
      stopWatchdog();
      setEmbeddedPlayerActive(video, false);
      video.removeEventListener("loadedmetadata", onMetadata);
      video.removeEventListener("canplay", onReady);
      video.removeEventListener("seeked", onReady);
      video.removeEventListener("play", onPlay);
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("waiting", onWaiting);
      video.removeEventListener("stalled", onWaiting);
      video.removeEventListener("seeking", onSeeking);
      video.removeEventListener("error", onError);
      video.removeEventListener("pointerdown", onInput, true);
      video.removeEventListener("pointercancel", onCancel, true);
      video.removeEventListener("keydown", onInput, true);
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, [src, playback, retry]);

  return { videoRef, buffering, blocked, error };
}
