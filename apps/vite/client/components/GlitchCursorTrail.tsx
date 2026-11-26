import { useEffect, useRef } from "react";
import { usePerformanceBudget } from "../lib/performanceBudget";

type Point = { x: number; y: number };
type Echo = Point & { born: number; id: number; strength: number };

/** A decorative afterimage, not a replacement for the native cursor. */
export function GlitchCursorTrail() {
  const ref = useRef<HTMLCanvasElement>(null);
  const { light, busy } = usePerformanceBudget();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !ctx) return;
    if (light || busy) { canvas.width = canvas.height = 1; return; }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine)");
    let width = 0;
    let height = 0;
    let unit = 4;
    let colors: string[] = [];
    let echoes: Echo[] = [];
    let previous: Point | null = null;
    let pending: Point | null = null;
    let serial = 0;
    let frame = 0;
    let origin = { left: 0, top: 0 };
    let dirty: { left: number; top: number; right: number; bottom: number } | null = null;
    const lifetime = 290;
    const enabled = () => !reducedMotion.matches && mouse.matches && !document.hidden;

    const clearPixels = () => {
      if (dirty) ctx.clearRect(dirty.left, dirty.top, dirty.right - dirty.left, dirty.bottom - dirty.top);
      dirty = null;
    };
    const clear = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = null;
      pending = null;
      echoes = [];
      clearPixels();
    };

    const resize = () => {
      clear();
      const box = canvas.getBoundingClientRect();
      width = box.width;
      height = box.height;
      origin = { left: box.left, top: box.top };
      // Small luminous fragments need no retina-sized full-screen buffer.
      // Capping DPR at 1 keeps broad desktop canvases inexpensive to clear.
      const scale = Math.min(1, Math.sqrt(2000000 / Math.max(1, width * height)));
      canvas.width = enabled() ? Math.ceil(width * scale) : 1;
      canvas.height = enabled() ? Math.ceil(height * scale) : 1;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      const style = getComputedStyle(canvas);
      unit = parseFloat(style.getPropertyValue("--ds-space-xs")) *
        parseFloat(getComputedStyle(document.documentElement).fontSize) || 4;
      // Match the title effect's isolated RGB channels, using theme tokens
      // rather than introducing a second, unrelated palette.
      colors = [
        ["--primary", "r 0 0"],
        ["--success", "0 g 0"],
        ["--accent", "0 0 b"],
      ].map(([token, channels]) => {
        const base = style.getPropertyValue(token).trim();
        ctx.fillStyle = base;
        // Unsupported relative colors retain the valid theme-color fallback.
        ctx.fillStyle = `color(from ${base} srgb ${channels})`;
        return ctx.fillStyle as string;
      });
    };

    const paint = (now: number) => {
      frame = 0;
      if (!enabled()) { clear(); return; }

      if (pending) {
        const next = pending;
        pending = null;
        const start = previous ?? next;
        const dx = next.x - start.x;
        const dy = next.y - start.y;
        const distance = Math.hypot(dx, dy);
        // Do not bridge a cursor jump between windows or across an iframe.
        if (distance < unit * 70) {
          const count = Math.min(5, Math.max(1, Math.ceil(distance / (unit * 2))));
          for (let i = 0; i < count; i++) {
            const t = i / count;
            echoes.push({
              x: start.x + dx * t,
              y: start.y + dy * t,
              born: now,
              id: serial++,
              strength: Math.min(1, 0.55 + distance / (unit * 18)),
            });
          }
        }
        previous = next;
      }

      echoes = echoes.filter((echo) => now - echo.born < lifetime).slice(-24);
      // Only the small old/new trail area is dirty, not a 4K/5K framebuffer.
      clearPixels();
      if (echoes.length) dirty = {
        left: Math.min(...echoes.map((echo) => echo.x)) - unit * 12,
        top: Math.min(...echoes.map((echo) => echo.y)) - unit * 12,
        right: Math.max(...echoes.map((echo) => echo.x)) + unit * 12,
        bottom: Math.max(...echoes.map((echo) => echo.y)) + unit * 12,
      };

      for (const echo of echoes) {
        const age = (now - echo.born) / lifetime;
        const fade = Math.pow(1 - age, 1.6) * echo.strength;
        const phase = Math.floor((now - echo.born) / 46);
        // Quantized, deterministic offsets create a controlled digital tear,
        // without random flashing, expensive blur, or full-screen filters.
        const tear = phase < 3 ? ((echo.id + phase) % 3 - 1) * unit * 0.7 : 0;
        const separation = unit * (0.55 + age * 0.8);

        colors.forEach((color, channel) => {
          ctx.fillStyle = color;
          const offset = (channel - 1) * separation;
          ctx.save();
          ctx.translate(echo.x + offset, echo.y + (channel === 1 ? unit * 0.3 : 0));

          if (echo.id % 3 === 0) {
            // Broken cursor silhouettes, clipped into narrow scanline bands.
            ctx.globalAlpha = fade * 0.46;
            ctx.beginPath();
            ctx.rect(-unit * 2, 0, unit * 7, unit * 1.1);
            ctx.rect(-unit * 2, unit * 1.5, unit * 7, unit * 0.7);
            ctx.rect(-unit * 2, unit * 2.6, unit * 7, unit * 1.3);
            ctx.clip();
            ctx.translate(tear, 0);
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(0, unit * 3.9);
            ctx.lineTo(unit, unit * 2.8);
            ctx.lineTo(unit * 1.65, unit * 4);
            ctx.lineTo(unit * 2.15, unit * 3.7);
            ctx.lineTo(unit * 1.55, unit * 2.5);
            ctx.lineTo(unit * 2.9, unit * 2.5);
            ctx.closePath();
            ctx.fill();
          } else {
            // Sparse signal fragments connect the echoes without a solid
            // ribbon obscuring project thumbnails or editable text.
            ctx.globalAlpha = fade * 0.6;
            ctx.fillRect(tear, unit * ((echo.id % 4) * 0.65),
              unit * (1.2 + (echo.id % 3) * 0.6), unit * 0.25);
          }
          ctx.restore();
        });
      }
      ctx.globalAlpha = 1;
      // Sleep completely as soon as the last afterimage fades.
      if (echoes.length || pending) frame = requestAnimationFrame(paint);
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !enabled()) return;
      // Let scrollbar dragging own the frame budget; resume on normal hover.
      if (event.buttons !== 0) { clear(); return; }
      const target = event.target;
      if (target instanceof Element && target.closest(
        'input, textarea, [contenteditable="true"], dialog[open]',
      )) { clear(); return; }
      const point = { x: event.clientX - origin.left, y: event.clientY - origin.top };
      if (previous && Math.hypot(point.x - previous.x, point.y - previous.y) < 1) return;
      pending = point;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const leave = (event: PointerEvent) => { if (!event.relatedTarget) clear(); };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerout", leave);
    window.addEventListener("pointercancel", clear);
    window.addEventListener("blur", clear);
    window.addEventListener("scroll", clear, { passive: true });
    document.addEventListener("visibilitychange", resize);
    reducedMotion.addEventListener("change", resize);
    mouse.addEventListener("change", resize);

    return () => {
      clear();
      observer.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerout", leave);
      window.removeEventListener("pointercancel", clear);
      window.removeEventListener("blur", clear);
      window.removeEventListener("scroll", clear);
      document.removeEventListener("visibilitychange", resize);
      reducedMotion.removeEventListener("change", resize);
      mouse.removeEventListener("change", resize);
    };
  }, [light, busy]);

  return <canvas ref={ref} aria-hidden="true"
    className="pointer-events-none fixed inset-0 z-[100] h-full w-full select-none" data-oid="7a8148db98" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" />;
}
