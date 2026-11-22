import { useEffect, useState, type CSSProperties } from "react";
import "./crt-overlay.css";

let grainTexture: string | undefined;

/** A small cached texture, not a continuously repainted viewport canvas. */
function getGrainTexture() {
  if (grainTexture) return grainTexture;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const context = canvas.getContext("2d");
  if (!context) return undefined;

  const theme = getComputedStyle(document.documentElement);
  const sample = (token: string) => {
    context.clearRect(0, 0, 1, 1);
    context.fillStyle = theme.getPropertyValue(token).trim();
    context.fillRect(0, 0, 1, 1);
    return context.getImageData(0, 0, 1, 1).data;
  };
  const light = sample("--foreground");
  const dark = sample("--background");
  const pixels = context.createImageData(canvas.width, canvas.height);
  for (let i = 0; i < pixels.data.length; i += 4) {
    const color = Math.random() > 0.5 ? light : dark;
    pixels.data[i] = color[0];
    pixels.data[i + 1] = color[1];
    pixels.data[i + 2] = color[2];
    pixels.data[i + 3] = 40 + Math.floor(Math.random() * 85);
  }
  context.putImageData(pixels, 0, 0);
  grainTexture = canvas.toDataURL("image/png");
  return grainTexture;
}

export function CrtOverlay({ layer = "page" }: { layer?: "page" | "preview" }) {
  const [texture, setTexture] = useState<string>();
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    setTexture(getGrainTexture());
    const syncVisibility = () => setPaused(document.hidden);
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () => document.removeEventListener("visibilitychange", syncVisibility);
  }, []);

  return (
    <div aria-hidden="true" data-crt-layer={layer} data-paused={paused}
      className="sol-crt-overlay pointer-events-none fixed inset-0 z-[120] overflow-hidden select-none" data-oid="3e8915d98c" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true">
      <div className="sol-crt-grain pointer-events-none absolute"
        style={{ "--crt-grain-texture": texture ? `url("${texture}")` : "none" } as CSSProperties} data-oid="d850cfe294" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-style-dynamic="--crt-grain-texture" />
      <div className="sol-crt-tracking pointer-events-none absolute" data-oid="7d034cfed6" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
    </div>
  );
}
