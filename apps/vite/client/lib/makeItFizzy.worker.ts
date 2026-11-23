import { ALL_FORMATS, BufferTarget, Conversion, Input, Mp4OutputFormat, Output, UrlSource } from "mediabunny";
import type { OptimizationMessage } from "./prepare1080pVideo";

// Run demuxing, scaling and encoding off the UI thread. WebCodecs processes
// samples directly, without playing/capturing the original in real time.
const scope = self as unknown as {
  onmessage: ((event: MessageEvent<{ src: string }>) => void) | null;
  postMessage: (message: OptimizationMessage, transfer?: Transferable[]) => void;
};

scope.onmessage = async ({ data }) => {
  let input: Input | undefined;
  let conversion: Conversion | undefined;
  try {
    if (!("VideoEncoder" in globalThis) || !("VideoDecoder" in globalThis)) {
      throw new Error("1080p preparation isn’t supported in this browser. Try a current Chrome, Edge, or Safari browser.");
    }
    input = new Input({
      formats: ALL_FORMATS,
      source: new UrlSource(data.src, { maxCacheSize: 16 * 1024 * 1024 }),
    });
    const track = await input.getPrimaryVideoTrack();
    if (!track) throw new Error("The source has no video track.");
    const originalWidth = await track.getDisplayWidth();
    const originalHeight = await track.getDisplayHeight();
    if (originalWidth <= 0 || originalHeight <= 0) throw new Error("The video dimensions couldn’t be read.");

    // Full HD in either orientation: portrait stays portrait (1080 × 1920),
    // landscape stays landscape (1920 × 1080), and smaller sources aren't enlarged.
    const scale = Math.min(1, 1920 / Math.max(originalWidth, originalHeight),
      1080 / Math.min(originalWidth, originalHeight));
    const width = Math.max(2, Math.floor(originalWidth * scale / 2) * 2);
    const height = Math.max(2, Math.floor(originalHeight * scale / 2) * 2);
    const target = new BufferTarget();
    const output = new Output({
      target,
      format: new Mp4OutputFormat({ fastStart: "in-memory" }),
    });
    conversion = await Conversion.init({
      input,
      output,
      tracks: "primary",
      video: {
        codec: "avc",
        width,
        height,
        fit: "contain",
        frameRate: 30,
        bitrate: 4_000_000,
        keyFrameInterval: 1,
        forceTranscode: true,
        allowTransformationMetadata: false,
      },
      // No audio overrides: compatible original audio is copied losslessly.
      showWarnings: false,
    });
    // A valid audio-only conversion isn't a successful video optimization.
    if (!conversion.isValid || !conversion.utilizedTracks.some((used) => used.isVideoTrack() && used.id === track.id) ||
      conversion.discardedTracks.some(({ track: discarded }) => discarded.isAudioTrack())) {
      throw new Error("This browser can’t encode this video while preserving its audio. Try another browser.");
    }
    let lastPercent = -1;
    conversion.onProgress = (value) => {
      const progress = Math.min(99, Math.max(0, Math.floor(value * 100)));
      if (progress !== lastPercent) {
        lastPercent = progress;
        scope.postMessage({ type: "progress", progress });
      }
    };
    await conversion.execute();
    if (!target.buffer?.byteLength) throw new Error("The optimized video is empty.");
    scope.postMessage({ type: "complete", buffer: target.buffer }, [target.buffer]);
  } catch (error) {
    scope.postMessage({ type: "error", message: error instanceof Error ? error.message : "Video preparation failed. Please retry." });
  } finally {
    await conversion?.cancel().catch(() => {});
    input?.dispose();
  }
};
