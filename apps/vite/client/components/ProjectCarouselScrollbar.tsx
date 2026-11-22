import { useEffect, useRef } from "react";
import type { RefObject } from "react";

type Props = {
  trackRef: RefObject<HTMLDivElement>;
  controls: string;
  label: string;
  className?: string;
};

/** Separate from the media surface so a drag cannot become text selection or
 * disappear into a third-party video iframe. Only this control repaints. */
export function ProjectCarouselScrollbar({ trackRef, controls, label, className = "" }: Props) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    const track = trackRef.current;
    if (!bar || !track) return;

    let width = 0;
    let max = 0;
    let thumb = 0;
    let travel = 0;
    let frame = 0;
    let pending: number | null = null;
    let drag: { id: number; x: number; left: number; scale: number } | null = null;
    const clamp = (left: number) => Math.max(0, Math.min(max, left));

    const paint = (left: number) => {
      const progress = max > 0 ? clamp(left) / max : 0;
      bar.style.setProperty("--carousel-thumb-offset", `${progress * travel}px`);
      bar.setAttribute("aria-valuenow", String(Math.round(progress * 100)));
    };

    const flush = () => {
      frame = 0;
      if (pending !== null) {
        // No smooth-scroll queue during a drag: the thumb and content must
        // respond to the same position on the very same frame.
        track.scrollTo({ left: pending, behavior: "auto" });
        pending = null;
      }
      paint(track.scrollLeft);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(flush);
    };

    const finish = () => {
      if (!drag) return;
      const id = drag.id;
      drag = null;
      cancelAnimationFrame(frame);
      flush();
      delete bar.dataset.dragging;
      delete track.dataset.carouselDragging;
      if (bar.hasPointerCapture(id)) bar.releasePointerCapture(id);
    };

    const measure = () => {
      finish();
      width = bar.clientWidth;
      max = Math.max(0, track.scrollWidth - track.clientWidth);
      // The minimum thumb size follows the control's token-sized hit area.
      thumb = Math.min(width, Math.max(bar.clientHeight, width * track.clientWidth / Math.max(1, track.scrollWidth)));
      travel = Math.max(0, width - thumb);
      bar.style.setProperty("--carousel-thumb-size", `${thumb}px`);
      bar.setAttribute("aria-disabled", String(max <= 0));
      bar.tabIndex = max > 0 ? 0 : -1;
      paint(track.scrollLeft);
    };

    const down = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0 || drag || max <= 0 || travel <= 0) return;
      // Stop native selection/HTML dragging only on the scrollbar, never on
      // project titles (which must remain editable).
      event.preventDefault();
      event.stopPropagation();
      bar.focus({ preventScroll: true });
      window.getSelection()?.removeAllRanges();
      bar.setPointerCapture(event.pointerId);

      const bounds = bar.getBoundingClientRect();
      const scale = width / Math.max(1, bounds.width);
      const x = (event.clientX - bounds.left) * scale;
      const offset = clamp(track.scrollLeft) / max * travel;
      // Grabbing inside the thumb preserves the exact grab offset. Clicking
      // the rail moves it under the pointer and continues the same drag.
      const left = x >= offset && x <= offset + thumb
        ? clamp(track.scrollLeft)
        : clamp((x - thumb / 2) / travel * max);
      cancelAnimationFrame(frame);
      pending = left;
      flush(); // Also interrupts any arrow-initiated smooth scroll.
      drag = { id: event.pointerId, x: event.clientX, left, scale };
      bar.dataset.dragging = "true";
      track.dataset.carouselDragging = "true";
    };

    const move = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.id) return;
      if (event.pointerType === "mouse" && event.buttons === 0) { finish(); return; }
      event.preventDefault();
      event.stopPropagation();
      pending = clamp(drag.left + (event.clientX - drag.x) * drag.scale / travel * max);
      schedule();
    };

    const up = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.id) return;
      // Use the final coordinate even if the last move was coalesced.
      pending = clamp(drag.left + (event.clientX - drag.x) * drag.scale / travel * max);
      finish();
    };

    const key = (event: KeyboardEvent) => {
      let target = track.scrollLeft;
      switch (event.key) {
        case "ArrowLeft": target -= track.clientWidth / 10; break;
        case "ArrowRight": target += track.clientWidth / 10; break;
        case "PageUp": target -= track.clientWidth; break;
        case "PageDown": target += track.clientWidth; break;
        case "Home": target = 0; break;
        case "End": target = max; break;
        default: return;
      }
      event.preventDefault();
      event.stopPropagation();
      pending = clamp(target);
      schedule();
    };

    const preventDrag = (event: Event) => event.preventDefault();
    const observer = new ResizeObserver(measure);
    observer.observe(bar);
    observer.observe(track);
    Array.from(track.children).forEach((child) => observer.observe(child));
    measure();
    track.addEventListener("scroll", schedule, { passive: true });
    bar.addEventListener("pointerdown", down);
    bar.addEventListener("pointermove", move);
    bar.addEventListener("pointerup", up);
    bar.addEventListener("pointercancel", finish);
    bar.addEventListener("lostpointercapture", finish);
    bar.addEventListener("keydown", key);
    bar.addEventListener("dragstart", preventDrag);
    bar.addEventListener("selectstart", preventDrag);
    window.addEventListener("blur", finish);

    return () => {
      finish();
      cancelAnimationFrame(frame);
      observer.disconnect();
      track.removeEventListener("scroll", schedule);
      bar.removeEventListener("pointerdown", down);
      bar.removeEventListener("pointermove", move);
      bar.removeEventListener("pointerup", up);
      bar.removeEventListener("pointercancel", finish);
      bar.removeEventListener("lostpointercapture", finish);
      bar.removeEventListener("keydown", key);
      bar.removeEventListener("dragstart", preventDrag);
      bar.removeEventListener("selectstart", preventDrag);
      window.removeEventListener("blur", finish);
    };
  }, [trackRef]);

  return (
    <div ref={barRef} role="scrollbar" aria-label={label} aria-controls={controls}
      aria-orientation="horizontal" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}
      tabIndex={0} className={`sol-carousel-scrollbar relative flex w-full select-none items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${className}`} data-oid="1db41bed12" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true" data-oid-classname-dynamic="true">
      <div aria-hidden="true" className="sol-carousel-scrollbar-rail pointer-events-none w-full rounded-md bg-muted" data-oid="def3d7bdaa" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
      <div aria-hidden="true" className="sol-carousel-scrollbar-thumb pointer-events-none absolute left-0 rounded-md bg-primary" data-oid="2d2f3d694c" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
    </div>
  );
}
