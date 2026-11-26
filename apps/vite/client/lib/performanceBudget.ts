import { useSyncExternalStore } from "react";

type Connection = EventTarget & { saveData?: boolean; effectiveType?: string };
type DeviceNavigator = Navigator & { deviceMemory?: number; connection?: Connection };

export function readMediaPolicy() {
  const device = navigator as DeviceNavigator;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const touch = matchMedia("(pointer: coarse)").matches;
  const saveData = Boolean(device.connection?.saveData) || /^(slow-)?2g$/.test(device.connection?.effectiveType || "");
  const limited = (device.deviceMemory !== undefined && device.deviceMemory <= 4) ||
    (device.hardwareConcurrency > 0 && device.hardwareConcurrency <= 4);
  return {
    lightEffects: reduced || touch || saveData || limited,
    autoplayLimit: reduced || saveData ? 0 : limited || touch ? 1 : 2,
  };
}

const listeners = new Set<() => void>();
const playing = new Set<HTMLMediaElement>();
const embeds = new Set<Element>();
const pressureListeners = new Set<() => void>();
let snapshot = 0;
let stop: (() => void) | undefined;

function update() {
  const next = (readMediaPolicy().lightEffects ? 1 : 0) |
    (playing.size || embeds.size ? 2 : 0) | (document.hidden ? 4 : 0);
  if (snapshot === next) return;
  snapshot = next;
  listeners.forEach((notify) => notify());
}

export function setEmbeddedPlayerActive(element: Element, active: boolean) {
  const previous = embeds.has(element);
  if (active) embeds.add(element);
  else embeds.delete(element);
  update();
  if (previous !== active) pressureListeners.forEach((notify) => notify());
}

export function externalMediaBusy() { return embeds.size > 0; }
export function subscribeExternalMedia(notify: () => void) {
  pressureListeners.add(notify);
  return () => { pressureListeners.delete(notify); };
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  if (!stop) {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = matchMedia("(pointer: coarse)");
    const connection = (navigator as DeviceNavigator).connection;
    const onMedia = (event: Event) => {
      if (!(event.target instanceof HTMLMediaElement)) return;
      if (event.type === "play") playing.add(event.target);
      else playing.delete(event.target);
      update();
    };
    document.querySelectorAll<HTMLMediaElement>("video, audio").forEach((media) => {
      if (!media.paused && !media.ended) playing.add(media);
    });
    document.addEventListener("play", onMedia, true);
    document.addEventListener("pause", onMedia, true);
    document.addEventListener("ended", onMedia, true);
    document.addEventListener("emptied", onMedia, true);
    document.addEventListener("visibilitychange", update);
    motion.addEventListener("change", update);
    pointer.addEventListener("change", update);
    connection?.addEventListener("change", update);
    stop = () => {
      document.removeEventListener("play", onMedia, true);
      document.removeEventListener("pause", onMedia, true);
      document.removeEventListener("ended", onMedia, true);
      document.removeEventListener("emptied", onMedia, true);
      document.removeEventListener("visibilitychange", update);
      motion.removeEventListener("change", update);
      pointer.removeEventListener("change", update);
      connection?.removeEventListener("change", update);
      playing.clear();
      embeds.clear();
    };
    update();
  }
  return () => {
    listeners.delete(notify);
    if (!listeners.size) { stop?.(); stop = undefined; }
  };
}

/** Decorative motion yields to playback, data-saving and lower-power devices.
 * No continuous FPS sampling or React updates on pointer/scroll events. */
export function usePerformanceBudget() {
  const value = useSyncExternalStore(subscribe, () => snapshot, () => 0);
  return { light: Boolean(value & 1), busy: Boolean(value & 2), hidden: Boolean(value & 4) };
}
