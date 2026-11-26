import { useEffect, useRef, type RefObject } from "react";

/** A small, CPU-capped thin-film surface; no full-size per-frame blur or textures. */
export function useLiquidOil(canvasRef: RefObject<HTMLCanvasElement>, active: boolean) {
  const clock = useRef(7);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return;

    // Stable, seamless noise, sampled with smooth interpolation rather than
    // moving a rainbow image across the section. Each pool changes shape.
    const field = new Float32Array(256 * 256);
    let seed = 170826;
    for (let i = 0; i < field.length; i++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      field[i] = seed / 4294967296;
    }
    const noise = (x: number, y: number) => {
      const ix = Math.floor(x);
      const iy = Math.floor(y);
      let fx = x - ix;
      let fy = y - iy;
      fx = fx * fx * (3 - 2 * fx);
      fy = fy * fy * (3 - 2 * fy);
      const x0 = ix & 255;
      const x1 = (ix + 1) & 255;
      const y0 = (iy & 255) * 256;
      const y1 = ((iy + 1) & 255) * 256;
      const a = field[y0 + x0] * (1 - fx) + field[y0 + x1] * fx;
      const b = field[y1 + x0] * (1 - fx) + field[y1 + x1] * fx;
      return a * (1 - fy) + b * fy;
    };

    // Read the unmodified design-system palette, not the segment's white accents.
    const root = getComputedStyle(document.documentElement);
    const swatch = document.createElement("canvas").getContext("2d");
    if (!swatch) return;
    const readColor = (token: string) => {
      swatch.clearRect(0, 0, 1, 1);
      swatch.fillStyle = root.getPropertyValue(token).trim();
      swatch.fillRect(0, 0, 1, 1);
      return swatch.getImageData(0, 0, 1, 1).data;
    };
    const light = readColor("--foreground");
    const stops = ["--accent", "--destructive", "--primary", "--secondary", "--success", "--accent"].map(readColor);
    const palette = new Uint8ClampedArray(1024 * 3);
    for (let i = 0; i < 1024; i++) {
      const position = (i / 1024) * (stops.length - 1);
      const first = Math.floor(position);
      const blend = position - first;
      for (let channel = 0; channel < 3; channel++) {
        const color = stops[first][channel] * (1 - blend) + stops[first + 1][channel] * blend;
        palette[i * 3 + channel] = color * 0.9 + light[channel] * 0.1;
      }
    }

    let image: ImageData;
    let width = 1;
    let height = 1;
    const paint = () => {
      if (!image) return;
      const pixels = image.data;
      const dimension = Math.max(width, height);
      const t = clock.current;
      for (let y = 0; y < height; y++) {
        const v = (y / dimension) * 3.4;
        for (let x = 0; x < width; x++) {
          const u = (x / dimension) * 3.4;
          const driftX = noise(u * 0.8 + t * 0.055, v * 0.8 + 4.3);
          const driftY = noise(u * 0.8 + 9.1, v * 0.8 - t * 0.045);
          const px = u + (driftX - 0.5) * 2.8;
          const py = v + (driftY - 0.5) * 2.8;
          const broad = noise(px * 1.15 + 3.7, py * 1.15 + t * 0.018);
          const eddies = noise(px * 3.8 + driftY, py * 3.8 + driftX);
          const ripples = noise(px * 15 + eddies * 2, py * 15 - eddies * 2);
          const thickness = broad * 0.74 + eddies * 0.22 + ripples * 0.04;
          const colorIndex = (Math.floor((thickness * 2.3 + driftY * 0.3) * 1024) & 1023) * 3;

          // Broad dark pools interrupt the spectrum. Faint irregular contour
          // highlights suggest interference on liquid, not a rainbow stripe.
          const pool = noise(u * 1.05 + 21.4 - t * 0.022, v * 1.05 + 13.8);
          const coverage = Math.max(0, Math.min(1, (pool - 0.22) / 0.56));
          const glint = 0.82 + 0.18 * Math.sin(thickness * 110 + eddies * 5);
          const offset = (y * width + x) * 4;
          pixels[offset] = palette[colorIndex];
          pixels[offset + 1] = palette[colorIndex + 1];
          pixels[offset + 2] = palette[colorIndex + 2];
          pixels[offset + 3] = 255 * (0.06 + coverage * coverage * 0.7) * glint;
        }
      }
      context.putImageData(image, 0, 0);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      // The surface is deliberately soft and behind a dark scrim; a 36k
      // pixel buffer is sufficient even on ultrawide/retina displays.
      const scale = Math.min(0.25, 320 / Math.max(rect.width, rect.height), Math.sqrt(36000 / (rect.width * rect.height)));
      width = Math.max(1, Math.round(rect.width * scale));
      height = Math.max(1, Math.round(rect.height * scale));
      canvas.width = width;
      canvas.height = height;
      image = context.createImageData(width, height);
      paint();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    let timer: ReturnType<typeof setTimeout> | undefined;
    let previous = performance.now();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const tick = () => {
      if (document.hidden || !active || reducedMotion.matches) return;
      const now = performance.now();
      clock.current += Math.min((now - previous) / 1000, 0.12);
      previous = now;
      paint();
      timer = setTimeout(tick, 100);
    };
    const syncMotion = () => {
      if (timer !== undefined) clearTimeout(timer);
      previous = performance.now();
      if (active && !document.hidden && !reducedMotion.matches) timer = setTimeout(tick, 100);
    };
    syncMotion();
    reducedMotion.addEventListener("change", syncMotion);
    return () => {
      if (timer !== undefined) clearTimeout(timer);
      observer.disconnect();
      reducedMotion.removeEventListener("change", syncMotion);
    };
  }, [active, canvasRef]);
}
