// One complete download shared by the carousel and project dialog. A blob URL
// makes native looping independent of repeated HTTP range requests.
const sources = new Map<string, Promise<string>>();

export function getBufferedVideoSource(src: string) {
  const key = new URL(src, document.baseURI).href;
  const existing = sources.get(key);
  if (existing) return existing;

  const pending = (async () => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 120_000);
    try {
      const response = await fetch(key, { signal: controller.signal });
      if (!response.ok || response.headers.get("Content-Type")?.includes("text/html")) {
        throw new Error("The video couldn’t be downloaded. Please retry.");
      }
      const blob = await response.blob();
      if (!blob.size) throw new Error("The video download was empty. Please retry.");
      return URL.createObjectURL(new Blob([blob], { type: "video/mp4" }));
    } catch (error) {
      sources.delete(key);
      if (error instanceof DOMException && error.name === "AbortError") {
        throw new Error("The video download timed out. Please retry.");
      }
      throw error;
    } finally {
      window.clearTimeout(timeout);
    }
  })();
  sources.set(key, pending);
  return pending;
}
