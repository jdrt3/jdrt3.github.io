import { useEffect, useRef, useState } from "react";
import "./vintage-cursor.css";

const arrow = "M6 4H8V6H10V8H12V10H14V12H16V14H18V16H20V18H22V20H24V22H16V24H18V28H20V32H16V30H14V26H12V24H10V26H8V28H6Z";

// A native PNG fallback plus a top-layer pointer. The latter stays above
// composited media, carousel masks and modal dialogs, outside their layers.
export function VintageCursor() {
  const [image, setImage] = useState("");
  const pointerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sample = document.createElement("canvas");
    sample.width = sample.height = 1;
    const sampleContext = sample.getContext("2d", { willReadFrequently: true });
    const raster = document.createElement("canvas");
    raster.width = 36;
    raster.height = 40;
    const context = raster.getContext("2d");
    if (!context || !sampleContext) return;

    const refresh = () => {
      const theme = getComputedStyle(document.documentElement);
      const color = (token: string, channel?: number) => {
        sampleContext.clearRect(0, 0, 1, 1);
        sampleContext.fillStyle = theme.getPropertyValue(token).trim();
        sampleContext.fillRect(0, 0, 1, 1);
        const pixel = sampleContext.getImageData(0, 0, 1, 1).data;
        return `rgb(${[pixel[0], pixel[1], pixel[2]].map((value, index) => channel === undefined || index === channel ? value : 0).join(",")})`;
      };
      const path = new Path2D(arrow);
      context.clearRect(0, 0, 36, 40);
      context.lineWidth = 2;
      context.lineJoin = "miter";
      const draw = (fill: string, stroke: string, x = 0, y = 0) => {
        context.save();
        context.translate(x, y);
        context.fillStyle = fill;
        context.strokeStyle = stroke;
        context.fill(path);
        context.stroke(path);
        context.restore();
      };
      const red = color("--primary", 0);
      const green = color("--success", 1);
      const blue = color("--accent", 2);
      draw(red, red, -2, 0);
      draw(blue, blue, 2, 0);
      draw(green, green, 0, 2);
      draw(color("--foreground"), color("--background"));
      setImage(raster.toDataURL("image/png"));
    };

    refresh();
    const observer = new MutationObserver(refresh);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const pointer = pointerRef.current;
    if (!pointer || !image) return;
    const desktop = matchMedia("(hover: hover) and (pointer: fine) and (forced-colors: none)");
    let lastDialog: Element | null | undefined;

    const hide = () => {
      pointer.dataset.visible = "false";
      document.documentElement.removeAttribute("data-sol-cursor-overlay");
    };
    const move = (event: PointerEvent) => {
      if (!desktop.matches || event.pointerType !== "mouse" || document.hidden) {
        hide();
        return;
      }
      // These coordinates are genuinely dynamic; no React render or delayed
      // interpolation is involved, including during a captured scrollbar drag.
      pointer.style.transform = `translate3d(${event.clientX - 6}px, ${event.clientY - 4}px, 0)`;
      const dialog = event.target instanceof Element ? event.target.closest("dialog[open]") : null;
      if (typeof pointer.showPopover === "function") {
        // Reinsert above a newly opened modal in the browser's top layer.
        if (lastDialog !== dialog && pointer.matches(":popover-open")) pointer.hidePopover();
        if (!pointer.matches(":popover-open")) pointer.showPopover();
      }
      lastDialog = dialog;
      pointer.dataset.visible = "true";
      if (!document.documentElement.hasAttribute("data-sol-cursor-overlay")) {
        document.documentElement.setAttribute("data-sol-cursor-overlay", "true");
      }
    };
    const leave = (event: PointerEvent) => { if (event.relatedTarget === null) hide(); };
    const visibility = () => { if (document.hidden) hide(); };
    document.addEventListener("pointermove", move, { capture: true, passive: true });
    document.addEventListener("pointerdown", move, { capture: true, passive: true });
    document.addEventListener("pointerout", leave, true);
    document.addEventListener("pointercancel", hide, true);
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("blur", hide);
    desktop.addEventListener("change", hide);
    return () => {
      hide();
      if (typeof pointer.hidePopover === "function" && pointer.matches(":popover-open")) pointer.hidePopover();
      document.removeEventListener("pointermove", move, true);
      document.removeEventListener("pointerdown", move, true);
      document.removeEventListener("pointerout", leave, true);
      document.removeEventListener("pointercancel", hide, true);
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("blur", hide);
      desktop.removeEventListener("change", hide);
    };
  }, [image]);

  return <>
    {image && <style data-oid="57987277a2">{`html:has(.sol-portfolio) { --sol-vintage-arrow: url("${image}") 6 4, auto; }`}</style>}
    <div ref={pointerRef} popover="manual" aria-hidden="true" data-visible="false" className="sol-vintage-pointer pointer-events-none fixed" data-oid="14b14219d8">
      {image && <img src={image} width={36} height={40} alt="" draggable={false} className="pointer-events-none block max-w-none" data-oid="a7270b2069" />}
    </div>
  </>;
}
