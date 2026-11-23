import { useEffect, useRef } from "react";

/** Decode only visible motion loops, leaving resources for the active player. */
export function useLoopingMotionVideo(src: string) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let disposed = false;
    let inView = false;
    let userPaused = false;
    let playPending = false;
    let pauseCheck: number | undefined;
    let lastControlInput = -Infinity;
    let lastSeek = -Infinity;
    let pausedBeforeInput = false;

    function canPlayHere() {
      const modal = document.querySelector("dialog[open]");
      return inView && !document.hidden && (!modal || modal.contains(video!));
    }

    function resume() {
      // Never fight the native controls, scrubbing, or a deliberate pause.
      if (disposed || !canPlayHere() || userPaused || playPending ||
        pauseCheck !== undefined || performance.now() - lastControlInput < 800 ||
        video!.seeking || video!.error || !video!.paused) return;

      playPending = true;
      // Autoplay policy / temporary buffering failures are retried on a later
      // readiness, visibility, or user-gesture event, not in a promise loop.
      void video!.play().catch(() => {}).finally(() => { playPending = false; });
    }

    function clearPauseCheck() {
      if (pauseCheck !== undefined) window.clearTimeout(pauseCheck);
      pauseCheck = undefined;
    }

    function updateVisibility() {
      if (disposed) return;
      if (canPlayHere()) resume();
      else {
        clearPauseCheck();
        video!.pause();
      }
    }

    function onControlInput(event: Event) {
      if (!event.isTrusted) return;
      if (event instanceof KeyboardEvent &&
        ![" ", "k", "K", "Enter", "MediaPlayPause", "MediaPause", "MediaPlay"].includes(event.key)) return;
      pausedBeforeInput = userPaused;
      lastControlInput = performance.now();
    }

    function onPointerCancel() {
      // A touch that becomes a carousel swipe is not a play/pause command.
      lastControlInput = -Infinity;
      userPaused = pausedBeforeInput;
    }

    function onPause() {
      clearPauseCheck();
      // Our own offscreen/dialog pauses aren't native-control pause commands.
      if (!canPlayHere()) return;
      // Native controls can pause briefly while seeking. Wait for their action
      // to settle before distinguishing it from an involuntary browser pause.
      pauseCheck = window.setTimeout(() => {
        pauseCheck = undefined;
        if (!canPlayHere() || !video!.paused || video!.ended || video!.seeking) return;
        const now = performance.now();
        if (!document.hidden && now - lastControlInput < 800 && now - lastSeek > 800) {
          userPaused = true;
        } else {
          resume();
        }
      }, 250);
    }

    function onPlay() {
      clearPauseCheck();
      if (!canPlayHere()) video!.pause();
      else userPaused = false;
    }

    function onSeeking() {
      clearPauseCheck();
      lastSeek = performance.now();
      if (lastSeek - lastControlInput < 800) userPaused = pausedBeforeInput;
    }

    function onSeeked() {
      lastSeek = performance.now();
      clearPauseCheck();
      resume();
    }

    function onEnded() {
      clearPauseCheck();
      if (userPaused || video!.seeking) return;
      // Normally the native loop handles this without an ended event. Only
      // rewind as a fallback at the actual end, never during ordinary playback.
      video!.currentTime = 0;
      resume();
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updateVisibility();
    }, { threshold: 0 });
    observer.observe(video);
    const dialogs = new MutationObserver(updateVisibility);
    dialogs.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });

    video.addEventListener("pointerdown", onControlInput, true);
    video.addEventListener("pointercancel", onPointerCancel, true);
    video.addEventListener("click", onControlInput, true);
    video.addEventListener("keydown", onControlInput, true);
    video.addEventListener("pause", onPause);
    video.addEventListener("play", onPlay);
    video.addEventListener("seeking", onSeeking);
    video.addEventListener("seeked", onSeeked);
    video.addEventListener("ended", onEnded);
    video.addEventListener("loadeddata", resume);
    video.addEventListener("canplay", resume);
    document.addEventListener("visibilitychange", updateVisibility);
    document.addEventListener("pointerup", resume);
    document.addEventListener("keyup", resume);
    window.addEventListener("pageshow", updateVisibility);
    window.addEventListener("online", resume);

    // Some engines suspend a video without another canplay event. This light
    // watchdog only resumes a paused, visible player; it never resets its time,
    // source, mute/volume settings, or a currently playing decoder.
    const recovery = window.setInterval(resume, 2000);

    return () => {
      disposed = true;
      clearPauseCheck();
      window.clearInterval(recovery);
      observer.disconnect();
      dialogs.disconnect();
      video.removeEventListener("pointerdown", onControlInput, true);
      video.removeEventListener("pointercancel", onPointerCancel, true);
      video.removeEventListener("click", onControlInput, true);
      video.removeEventListener("keydown", onControlInput, true);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("play", onPlay);
      video.removeEventListener("seeking", onSeeking);
      video.removeEventListener("seeked", onSeeked);
      video.removeEventListener("ended", onEnded);
      video.removeEventListener("loadeddata", resume);
      video.removeEventListener("canplay", resume);
      document.removeEventListener("visibilitychange", updateVisibility);
      document.removeEventListener("pointerup", resume);
      document.removeEventListener("keyup", resume);
      window.removeEventListener("pageshow", updateVisibility);
      window.removeEventListener("online", resume);
    };
  }, [src]);

  return videoRef;
}
