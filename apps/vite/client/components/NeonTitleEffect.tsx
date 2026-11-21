import { useEffect, useRef, useState, type CSSProperties } from "react";
import "./neon-title-effect.css";

// The original heading remains the only semantic/editable copy. All distortion
// lives in aria-hidden, pointer-transparent layers and never changes its metrics.
export function useNeonTitle() {
  const ref = useRef<HTMLHeadingElement>(null);
  const [text, setText] = useState("");
  const [scrambled, setScrambled] = useState("");
  const [active, setActive] = useState(false);
  const [bursting, setBursting] = useState(false);
  const [cursorStyle, setCursorStyle] = useState<CSSProperties>({});

  useEffect(() => {
    const heading = ref.current;
    if (!heading) return;
    const overlay = heading.querySelector<HTMLElement>("[data-neon-overlay]");
    if (!overlay) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = window.matchMedia("(any-hover: hover)");
    let original = "";
    let visible = false;
    let engaged = false;
    let point: { x: number; y: number } | null = null;
    let measureFrame = 0;
    let pulseFrame = 0;
    let lastPulse = -Infinity;
    let focusCharacter = 0;
    let disposed = false;

    const readText = () => {
      original = Array.from(heading.childNodes)
        .filter((node) => node !== overlay)
        .map((node) => node.textContent ?? "")
        .join("");
      setText(original);
      setScrambled(original);
    };
    readText();

    const stop = () => {
      engaged = false;
      cancelAnimationFrame(pulseFrame);
      pulseFrame = 0;
      setActive(false);
      setBursting(false);
      setScrambled(original);
    };

    const pulse = (now: number) => {
      lastPulse = now;
      setBursting(true);
      let previousStep = -1;
      const tick = (time: number) => {
        if (disposed) return;
        const elapsed = time - now;
        if (elapsed >= 460 || motion.matches || !engaged) {
          pulseFrame = 0;
          setBursting(false);
          setScrambled(original);
          return;
        }
        const step = Math.floor(elapsed / 48);
        if (step !== previousStep) {
          previousStep = step;
          const glyphs = "X7<>/01_";
          setScrambled(elapsed > 260 ? original : Array.from(original, (character, index) => {
            const nearCursor = Math.abs(index - focusCharacter) <= 2;
            return nearCursor && /[A-Z0-9]/i.test(character) && (index + step) % 3 !== 0
              ? glyphs[(index * 3 + step) % glyphs.length]
              : character;
          }).join(""));
        }
        pulseFrame = requestAnimationFrame(tick);
      };
      pulseFrame = requestAnimationFrame(tick);
    };

    const measure = () => {
      measureFrame = 0;
      if (!point || !visible || !pointer.matches || document.hidden ||
          heading.isContentEditable || heading.closest('[contenteditable="true"]')) {
        if (engaged) stop();
        return;
      }

      // Measure the real text, not the wider grid column or effect copies.
      const range = document.createRange();
      range.setStart(heading, 0);
      range.setEndBefore(overlay);
      const textRects = Array.from(range.getClientRects());
      const bounds = range.getBoundingClientRect();
      const box = heading.getBoundingClientRect();
      const fontSize = parseFloat(getComputedStyle(heading).fontSize);
      const reach = fontSize * 0.9;
      const distance = Math.min(...textRects.filter((rect) => rect.width > 0).map((rect) =>
        Math.hypot(Math.max(rect.left - point!.x, 0, point!.x - rect.right),
          Math.max(rect.top - point!.y, 0, point!.y - rect.bottom))));
      if (distance >= reach) {
        if (engaged) stop();
        return;
      }

      const wasEngaged = engaged;
      engaged = true;
      setActive(true);
      const clamp = (value: number) => Math.max(-1, Math.min(1, value));
      setCursorStyle({
        "--neon-x": `${point.x - box.left}px`,
        "--neon-y": `${point.y - box.top}px`,
        "--neon-pull-x": `${clamp((point.x - bounds.left) / Math.max(bounds.width, 1) * 2 - 1) * fontSize * 0.035}px`,
        "--neon-pull-y": `${clamp((point.y - bounds.top) / Math.max(bounds.height, 1) * 2 - 1) * fontSize * 0.014}px`,
        "--neon-strength": 1 - distance / reach,
      } as CSSProperties);
      focusCharacter = Math.round(Math.max(0, Math.min(1,
        (point.x - bounds.left) / Math.max(bounds.width, 1))) * Math.max(0, original.length - 1));
      const now = performance.now();
      // A short, composed burst on entry, then only occasional movement-triggered
      // echoes. No perpetual timer, render loop, or idle animation.
      if (!motion.matches && !pulseFrame && (!wasEngaged || now - lastPulse > 1250)) pulse(now);
    };

    const schedule = () => {
      if (!measureFrame) measureFrame = requestAnimationFrame(measure);
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      point = { x: event.clientX, y: event.clientY };
      if (visible) schedule();
    };
    const leaveWindow = (event: PointerEvent) => {
      if (!event.relatedTarget) { point = null; stop(); }
    };
    const reset = () => { point = null; stop(); };
    const motionChanged = () => { stop(); schedule(); };
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule(); else stop();
    });
    intersection.observe(heading);
    const observer = new MutationObserver((records) => {
      if (records.some((record) => !overlay.contains(record.target))) readText();
    });
    observer.observe(heading, { childList: true, characterData: true, subtree: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerout", leaveWindow);
    window.addEventListener("blur", reset);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    document.addEventListener("visibilitychange", reset);
    motion.addEventListener("change", motionChanged);

    return () => {
      disposed = true;
      cancelAnimationFrame(measureFrame);
      cancelAnimationFrame(pulseFrame);
      observer.disconnect();
      intersection.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerout", leaveWindow);
      window.removeEventListener("blur", reset);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("visibilitychange", reset);
      motion.removeEventListener("change", motionChanged);
    };
  }, []);

  return { ref, text, scrambled, active, bursting, cursorStyle };
}

export function NeonTitleLayers({ effect }: { effect: ReturnType<typeof useNeonTitle> }) {
  return (
    <span aria-hidden="true" data-neon-overlay="true" data-active={effect.active}
      data-burst={effect.bursting} style={effect.cursorStyle}
      className="sol-neon-window pointer-events-none absolute inset-0 select-none" data-oid="eb6a4da9e0" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true" data-oid-style-dynamic="*">
      <span className="sol-neon-cyan pointer-events-none absolute inset-0" data-oid="4e2175c0ca" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{effect.text}</span>
      <span className="sol-neon-magenta pointer-events-none absolute inset-0" data-oid="3c8a719bfd" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{effect.text}</span>
      <span className="sol-neon-scramble pointer-events-none absolute inset-0" data-oid="7af44e9791" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{effect.scrambled}</span>
    </span>
  );
}
