export type OptimizationMessage =
  | { type: "progress"; progress: number }
  | { type: "complete"; buffer: ArrayBuffer }
  | { type: "error"; message: string };

type Job = {
  ready: Promise<string>;
  progress: number;
  listeners: Set<(progress: number) => void>;
  cancel: () => void;
};

const jobs = new Map<string, Job>();
// Retain the existing cache name so Fizzy's already-prepared copy stays valid.
// Keys are source URLs: the same settings now apply to every motion project.
const CACHE = "fizzy-h264-720p30-1500kbps-v3";
const cachedSources = new Map<string, Promise<string | undefined>>();
// A single codec worker for the entire site, not one competing encoder per card.
let encodeQueue: Promise<void> = Promise.resolve();

/** Cache lookup only: never downloads or transcodes the original source. */
export function readCached1080pVideo(src: string) {
  const key = new URL(src, document.baseURI).href;
  const existing = cachedSources.get(key);
  if (existing) return existing;
  const result = (async () => {
    try {
      const cache = await caches.open(CACHE);
      const hit = await cache.match(key);
      if (hit) {
        const blob = await hit.blob();
        if (blob.size) return URL.createObjectURL(blob);
      }
    } catch { /* Storage restrictions must not block native playback. */ }
    return undefined;
  })();
  cachedSources.set(key, result);
  return result;
}

/** Legacy export name: actually produces H.264, 720p maximum, 30fps, 1.5Mbps.
 * Cards and dialogs join the same source job and reuse its finished blob.
 * Compression is serialized and kept off the UI thread; it never restarts just
 * because a card scrolls away or a project dialog closes. */
export function prepare1080pVideo(src: string, rebuild = false) {
  const absoluteSource = new URL(src, document.baseURI).href;
  if (rebuild) {
    jobs.get(absoluteSource)?.cancel();
    cachedSources.delete(absoluteSource);
  }
  const existing = jobs.get(absoluteSource);
  if (existing) return existing;

  let cancelled = false;
  let finished = false;
  let stopWorker: (() => void) | undefined;
  const listeners = new Set<(progress: number) => void>();
  const job: Job = {
    ready: Promise.resolve(""),
    progress: 0,
    listeners,
    cancel() {
      if (finished) {
        if (jobs.get(absoluteSource) === job) jobs.delete(absoluteSource);
        return;
      }
      cancelled = true;
      stopWorker?.();
      if (jobs.get(absoluteSource) === job) jobs.delete(absoluteSource);
    },
  };

  job.ready = (async () => {
    const cached = rebuild ? undefined : await readCached1080pVideo(src);
    if (cancelled) throw new Error("Video preparation cancelled.");
    if (cached) return cached;

    const previous = encodeQueue;
    let release!: () => void;
    encodeQueue = new Promise<void>((resolve) => { release = resolve; });
    await previous;
    try {
      if (cancelled) throw new Error("Video preparation cancelled.");
      const blob = await new Promise<Blob>((resolve, reject) => {
        const worker = new Worker(new URL("./makeItFizzy.worker.ts", import.meta.url), { type: "module" });
        let timeout: ReturnType<typeof setTimeout> | undefined;
        let deadline: ReturnType<typeof setTimeout> | undefined;
        let settled = false;
        const finish = (error?: Error, buffer?: ArrayBuffer) => {
          if (settled) return;
          settled = true;
          clearTimeout(timeout);
          clearTimeout(deadline);
          worker.terminate();
          stopWorker = undefined;
          if (error) reject(error);
          else if (buffer?.byteLength) resolve(new Blob([buffer], { type: "video/mp4" }));
          else reject(new Error("The optimized video is empty."));
        };
        stopWorker = () => finish(new Error("Video preparation cancelled."));
        const resetTimeout = () => {
          clearTimeout(timeout);
          timeout = setTimeout(() => finish(new Error("Video preparation timed out. Please retry.")), 120_000);
        };
        worker.onmessage = (event: MessageEvent<OptimizationMessage>) => {
          const message = event.data;
          if (message.type === "progress") {
            if (message.progress > job.progress) resetTimeout();
            job.progress = message.progress;
            listeners.forEach((notify) => notify(message.progress));
          } else if (message.type === "complete") finish(undefined, message.buffer);
          else finish(new Error(message.message));
        };
        worker.onerror = () => finish(new Error("This browser couldn’t prepare the lighter video."));
        worker.onmessageerror = () => finish(new Error("Video preparation was interrupted."));
        resetTimeout();
        // Progress messages cannot keep a broken encode (and all clips queued
        // behind it) alive indefinitely. Fall back to the original on failure.
        deadline = setTimeout(() => finish(new Error("Video preparation exceeded its time budget.")), 120_000);
        worker.postMessage({ src: absoluteSource });
      });
      if (cancelled) throw new Error("Video preparation cancelled.");

      const url = URL.createObjectURL(blob);
      cachedSources.set(absoluteSource, Promise.resolve(url));
      // Storage is optional: a quota/private-browsing failure must not discard
      // a successful encode or force a second download for the project dialog.
      void (async () => {
        try {
          const cache = await caches.open(CACHE);
          await cache.put(absoluteSource, new Response(blob, {
            headers: { "Content-Type": "video/mp4" },
          }));
        } catch { /* Continue using the complete in-memory playback copy. */ }
      })();
      return url;
    } finally {
      release();
    }
  })().catch((error: unknown) => {
    if (jobs.get(absoluteSource) === job) jobs.delete(absoluteSource);
    throw error;
  }).finally(() => {
    finished = true;
    listeners.clear();
  });
  jobs.set(absoluteSource, job);
  return job;
}
