import { useEffect, useRef } from "react";
import { observeMediaVisibility } from "../lib/mediaVisibility";
import { externalMediaBusy, readMediaPolicy, subscribeExternalMedia } from "../lib/performanceBudget";

type Loop = {
  video: HTMLVideoElement;
  visible: boolean;
  pausedByUser: boolean;
  manual: boolean;
  previewOnly: boolean;
  allow: (value: boolean) => void;
};
const loops = new Set<Loop>();
let releasePressure: (() => void) | undefined;

function scheduleLoops() {
  const visible = [...loops].filter((item) => item.visible && !item.pausedByUser && !item.previewOnly);
  // An intentional player interaction gets the entire decoder budget.
  const manual = visible.find((item) => item.manual);
  const selected = new Set(externalMediaBusy() ? [] : manual ? [manual] : visible.slice(0, readMediaPolicy().autoplayLimit));
  loops.forEach((item) => item.allow(selected.has(item)));
}

/** Sources are attached only inside the viewport (including carousel clipping).
 * Native looping owns playback; there are no polling timers or recovery seeks. */
export function useLoopingMotionVideo(src: string, requestedPlayback = false, previewOnly = false) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !src) return;
    let disposed = false;
    let attached = false;
    let allowed = false;
    let pending = false;
    let lastInput = -Infinity;
    let pauseTimer: ReturnType<typeof setTimeout> | undefined;

    function resume() {
      if (disposed || !allowed || item.pausedByUser || pending ||
        !video!.paused || video!.seeking || video!.error) return;
      pending = true;
      void video!.play().catch(() => {
        // Autoplay denial leaves native controls usable. Never retry in a loop.
      }).finally(() => {
        pending = false;
        if (!disposed && !allowed) video!.pause();
      });
    }

    const item: Loop = {
      video, visible: false, pausedByUser: false, manual: requestedPlayback, previewOnly,
      allow(value) {
        allowed = value;
        if (value) {
          video.preload = "auto";
          resume();
        } else video.pause();
      },
    };
    if (requestedPlayback) loops.forEach((loop) => { loop.manual = false; });
    loops.add(item);
    if (!releasePressure) releasePressure = subscribeExternalMedia(scheduleLoops);

    const stopWatching = observeMediaVisibility(video, (visible) => {
      item.visible = visible;
      if (visible && !attached) {
        attached = true;
        video.preload = "metadata";
        video.src = src;
        video.load();
      }
      scheduleLoops();
    });

    function onInput(event: Event) {
      if (!event.isTrusted) return;
      if (event instanceof KeyboardEvent && ![" ", "k", "K", "Enter", "MediaPlayPause"].includes(event.key)) return;
      lastInput = performance.now();
    }
    function onCancel() { lastInput = -Infinity; }
    function onPlay() {
      if (performance.now() - lastInput < 1000) {
        loops.forEach((loop) => { loop.manual = loop === item; });
        item.pausedByUser = false;
        item.previewOnly = false;
        scheduleLoops();
      }
      if (!allowed) video!.pause();
    }
    function onPause() {
      if (pauseTimer !== undefined) clearTimeout(pauseTimer);
      if (!allowed || !item.visible || video!.ended || video!.seeking) return;
      // A pause from native controls stays paused, including after scrolling
      // away and back. A carousel swipe isn't treated as a pause command.
      if (performance.now() - lastInput < 1000) {
        pauseTimer = setTimeout(() => {
          if (allowed && video!.paused && !video!.seeking) {
            item.pausedByUser = true;
            item.manual = false;
            scheduleLoops();
          }
        }, 200);
      }
    }
    function onReady() { resume(); }
    function onSeeking() {
      if (pauseTimer !== undefined) clearTimeout(pauseTimer);
      pauseTimer = undefined;
    }
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = matchMedia("(pointer: coarse)");
    video.addEventListener("pointerdown", onInput, true);
    video.addEventListener("pointercancel", onCancel, true);
    video.addEventListener("keydown", onInput, true);
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    video.addEventListener("seeking", onSeeking);
    video.addEventListener("seeked", onReady);
    video.addEventListener("canplay", onReady);
    motion.addEventListener("change", scheduleLoops);
    pointer.addEventListener("change", scheduleLoops);

    return () => {
      disposed = true;
      if (pauseTimer !== undefined) clearTimeout(pauseTimer);
      stopWatching();
      loops.delete(item);
      if (!loops.size) { releasePressure?.(); releasePressure = undefined; }
      video.removeEventListener("pointerdown", onInput, true);
      video.removeEventListener("pointercancel", onCancel, true);
      video.removeEventListener("keydown", onInput, true);
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("seeking", onSeeking);
      video.removeEventListener("seeked", onReady);
      video.removeEventListener("canplay", onReady);
      motion.removeEventListener("change", scheduleLoops);
      pointer.removeEventListener("change", scheduleLoops);
      video.pause();
      video.removeAttribute("src");
      video.load();
      scheduleLoops();
    };
  }, [src, requestedPlayback, previewOnly]);

  return videoRef;
}
