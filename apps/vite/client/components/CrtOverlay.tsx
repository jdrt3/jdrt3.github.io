import { useEffect, useRef, useState } from "react";
import { observeMediaVisibility } from "../lib/mediaVisibility";
import { usePerformanceBudget } from "../lib/performanceBudget";
import "./crt-overlay.css";

export function CrtOverlay({ layer = "page" }: { layer?: "page" | "preview" }) {
  const [paused, setPaused] = useState(false);
  const grain = useRef<HTMLCanvasElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const { light, busy } = usePerformanceBudget();

  useEffect(() => {
    if (overlay.current) return observeMediaVisibility(overlay.current, (active) => setPaused(!active));
  }, []);

  useEffect(() => {
    const canvas = grain.current;
    if (!canvas || paused) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setTimeout> | undefined;
    let pixels: ImageData;

    const resize = () => {
      // One continuous noise field, never a repeating texture tile. Limit
      // resolution and refresh rate to leave room for carousel video playback.
      const scale = Math.min(0.5, (light ? 480 : 720) / window.innerWidth, (light ? 320 : 480) / window.innerHeight);
      canvas.width = Math.max(1, Math.round(window.innerWidth * scale));
      canvas.height = Math.max(1, Math.round(window.innerHeight * scale));
      context.fillStyle = getComputedStyle(canvas).getPropertyValue("--foreground").trim();
      context.fillRect(0, 0, 1, 1);
      const tint = context.getImageData(0, 0, 1, 1).data;
      pixels = context.createImageData(canvas.width, canvas.height);
      for (let i = 0; i < pixels.data.length; i += 4) {
        pixels.data[i] = tint[0];
        pixels.data[i + 1] = tint[1];
        pixels.data[i + 2] = tint[2];
      }
    };
    const paint = () => {
      if (timer !== undefined) clearTimeout(timer);
      const obscured = layer === "page" && document.querySelector(".sol-project-dialog[open]");
      if (!document.hidden && !obscured) {
        for (let i = 3; i < pixels.data.length; i += 4) {
          pixels.data[i] = Math.random() * 64;
        }
        context.putImageData(pixels, 0, 0);
      }
      // Keep the analog surface, but freeze its grain while a player needs the
      // frame budget. Lower-power devices retain a clean, static treatment.
      if (!reducedMotion.matches && !light && !busy) timer = setTimeout(paint, 200);
    };
    const refresh = () => { resize(); paint(); };
    refresh();
    window.addEventListener("resize", refresh);
    reducedMotion.addEventListener("change", refresh);
    return () => {
      if (timer !== undefined) clearTimeout(timer);
      window.removeEventListener("resize", refresh);
      reducedMotion.removeEventListener("change", refresh);
    };
  }, [paused, layer, light, busy]);

  return (
    <div ref={overlay} aria-hidden="true" data-crt-layer={layer} data-paused={paused || light || busy}
      className="sol-crt-overlay pointer-events-none fixed inset-0 z-[120] overflow-hidden select-none" data-oid="3e8915d98c" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true">
      <div className="sol-crt-phosphors pointer-events-none absolute inset-0" data-oid="5ca963fc05" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
      <div className="sol-crt-bloom pointer-events-none absolute inset-0" data-oid="5f4c144cec" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
      <canvas ref={grain} className="sol-vhs-grain pointer-events-none absolute inset-0 h-full w-full" data-oid="7bd7612cf0" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
      <div className="sol-vhs-tracking pointer-events-none absolute inset-0" data-oid="7931758c53" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
    </div>
  );
}
