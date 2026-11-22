import { useEffect, useState } from "react";
import "./vintage-cursor.css";

// Native cursor images keep the hotspot locked to the actual mouse, including
// during scrollbar drags, without another full-screen mouse-following layer.
const arrow = "M6 4H8V6H10V8H12V10H14V12H16V14H18V16H20V18H22V20H24V22H16V24H18V28H20V32H16V30H14V26H12V24H10V26H8V28H6Z";
const hand = "M12 18V6H14V4H16V6H18V16H20V14H22V16H26V18H28V28H26V32H24V34H14V32H12V28H10V26H8V22H6V18H8V16H10V18Z";

export function VintageCursor() {
  const [cursorStyles, setCursorStyles] = useState("");

  useEffect(() => {
    const sample = document.createElement("canvas");
    sample.width = sample.height = 1;
    const ctx = sample.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const refresh = () => {
      const theme = getComputedStyle(document.documentElement);
      const color = (token: string, channel?: number) => {
        ctx.clearRect(0, 0, 1, 1);
        ctx.fillStyle = theme.getPropertyValue(token).trim();
        ctx.fillRect(0, 0, 1, 1);
        const pixel = ctx.getImageData(0, 0, 1, 1).data;
        const rgb = [pixel[0], pixel[1], pixel[2]];
        return `rgb(${rgb.map((value, index) => channel === undefined || index === channel ? value : 0).join(",")})`;
      };
      const paper = color("--foreground");
      const ink = color("--background");
      const red = color("--primary", 0);
      const green = color("--success", 1);
      const blue = color("--accent", 2);

      const image = (path: string, hotspot: string) => {
        // Integer stair steps and crisp edges give the original bitmap-mouse
        // silhouette. The stationary channel offsets are visible even at rest.
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="40" viewBox="0 0 36 40" shape-rendering="crispEdges"><g stroke-width="2" stroke-linejoin="miter"><path d="${path}" fill="${red}" stroke="${red}" transform="translate(-2 0)"/><path d="${path}" fill="${blue}" stroke="${blue}" transform="translate(2 0)"/><path d="${path}" fill="${green}" stroke="${green}" transform="translate(0 2)"/><path d="${path}" fill="${paper}" stroke="${ink}"/></g></svg>`;
        return `url("data:image/svg+xml,${encodeURIComponent(svg)}") ${hotspot}`;
      };

      setCursorStyles(`:is(.sol-portfolio, .sol-project-dialog) {
        --sol-vintage-arrow: ${image(arrow, "6 4")};
        --sol-vintage-hand: ${image(hand, "14 4")};
      }`);
    };

    refresh();
    const observer = new MutationObserver(refresh);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style"] });
    return () => observer.disconnect();
  }, []);

  return cursorStyles ? <style data-oid="f0b81e0ab4">{cursorStyles}</style> : null;
}
