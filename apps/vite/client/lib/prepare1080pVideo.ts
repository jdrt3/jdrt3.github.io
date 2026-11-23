export type OptimizationMessage =
  | { type: "progress"; progress: number }
  | { type: "complete"; buffer: ArrayBuffer }
  | { type: "error"; message: string };

type Job = {
  ready: Promise<string>;
  progress: number;
  listeners: Set<(progress: number) => void>;
};

const jobs = new Map<string, Job>();
// Increment this when changing encoding settings; never reuse an older encode.
const CACHE = "fizzy-h264-1080p30-4mbps-v1";

/** One real encode per browser, shared by the carousel and enlarged preview.
 * Only the smaller finished MP4 is retained, not the full-resolution source. */
export function prepare1080pVideo(src: string) {
  const absoluteSource = new URL(src, document.baseURI).href;
  const existing = jobs.get(absoluteSource);
  if (existing) return existing;

  const listeners = new Set<(progress: number) => void>();
  const job: Job = { ready: Promise.resolve(""), progress: 0, listeners };
  job.ready = (async () => {
    let cache: Cache | undefined;
    try {
      cache = await caches.open(CACHE);
      const hit = await cache.match(absoluteSource);
      if (hit) {
        const blob = await hit.blob();
        if (blob.size) return URL.createObjectURL(blob);
      }
    } catch {
      // Private browsing / quota restrictions must not prevent playback.
    }

    const blob = await new Promise<Blob>((resolve, reject) => {
      const worker = new Worker(new URL("./makeItFizzy.worker.ts", import.meta.url), { type: "module" });
      let timeout: number;
      const finish = (error?: Error, buffer?: ArrayBuffer) => {
        window.clearTimeout(timeout);
        worker.terminate();
        if (error) reject(error);
        else if (buffer?.byteLength) resolve(new Blob([buffer], { type: "video/mp4" }));
        else reject(new Error("The optimized video is empty."));
      };
      const resetTimeout = () => {
        window.clearTimeout(timeout);
        timeout = window.setTimeout(() => finish(new Error("Video preparation timed out. Please retry.")), 120000);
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
      worker.postMessage({ src: absoluteSource });
    });

    // Persist the actual encoded bytes across visits when browser storage allows.
    // A storage failure doesn't discard the successful in-memory encode.
    if (cache) void cache.put(absoluteSource, new Response(blob, {
      headers: { "Content-Type": "video/mp4" },
    })).catch(() => {});
    return URL.createObjectURL(blob);
  })().catch((error: unknown) => {
    jobs.delete(absoluteSource);
    throw error;
  }).finally(() => { listeners.clear(); });
  jobs.set(absoluteSource, job);
  return job;
}
