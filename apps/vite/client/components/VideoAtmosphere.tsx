import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useLiquidOil } from "./useLiquidOil";
import { usePerformanceBudget } from "../lib/performanceBudget";
import "./video-atmosphere.css";

/** Decorative only: a fluid thin-film surface and a small, cached grain tile. */
export function VideoAtmosphere() {
  const surfaceRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(false);
  const [grain, setGrain] = useState<string>();
  const { light, busy, hidden } = usePerformanceBudget();
  const animated = active && !light && !busy && !hidden;

  useLiquidOil(canvasRef, animated);

  useEffect(() => {
    const tile = document.createElement("canvas");
    tile.width = 128;
    tile.height = 128;
    const context = tile.getContext("2d");
    if (context) {
      const pixels = context.createImageData(tile.width, tile.height);
      for (let i = 0; i < pixels.data.length; i += 4) {
        const value = Math.floor(Math.random() * 256);
        pixels.data[i] = value;
        pixels.data[i + 1] = value;
        pixels.data[i + 2] = value;
        pixels.data[i + 3] = 255;
      }
      context.putImageData(pixels, 0, 0);
      setGrain(`url("${tile.toDataURL()}")`);
    }

    let inView = false;
    const update = () => setActive(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    if (surfaceRef.current) observer.observe(surfaceRef.current);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <div
      ref={surfaceRef}
      aria-hidden="true"
      data-active={animated}
      className="video-oil-atmosphere pointer-events-none absolute inset-0 overflow-hidden"
      style={{ "--video-grain-texture": grain } as CSSProperties} data-oid="61ee89a21f" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-style-dynamic="--video-grain-texture"
    >
      <canvas ref={canvasRef} className="video-oil-liquid pointer-events-none absolute inset-0 h-full w-full" data-oid="a49f521783" />
      <div className="video-oil-shade pointer-events-none absolute inset-0" data-oid="5c8b0dd6b0" />
      <div className="video-oil-grain pointer-events-none absolute inset-0" data-oid="305347c861" />
    </div>
  );
}
