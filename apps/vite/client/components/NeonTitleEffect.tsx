import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import "./neon-title-effect.css";

type LetterBounds = {
  index: number;
  offset: number;
  length: number;
  left: number;
  top: number;
  width: number;
  height: number;
};

type LetterBurst = {
  id: number;
  letterIndex: number;
  text: string;
  code: string;
  echo: string;
  style: CSSProperties;
};

// Hit-test real typeset characters without splitting, replacing, or moving
// the editable heading. Only decorative React-owned copies are animated.
export function useNeonTitle() {
  const ref = useRef<HTMLHeadingElement>(null);
  const [active, setActive] = useState(false);
  const [bursts, setBursts] = useState<LetterBurst[]>([]);
  const complete = useCallback((id: number) => {
    setBursts((previous) => previous.filter((burst) => burst.id !== id));
  }, []);

  useEffect(() => {
    const heading = ref.current;
    if (!heading) return;
    const overlay = heading.querySelector<HTMLElement>("[data-neon-overlay]");
    if (!overlay) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let point: { x: number; y: number } | null = null;
    let letters: LetterBounds[] | null = null;
    let original = "";
    let focused = -1;
    let serial = 0;
    let frame = 0;
    let disposed = false;

    const isEditing = () => heading.isContentEditable ||
      !!heading.closest('[contenteditable="true"]') ||
      !!heading.querySelector('[contenteditable="true"]');

    const reset = (clear = true) => {
      point = null;
      focused = -1;
      cancelAnimationFrame(frame);
      frame = 0;
      setActive(false);
      if (clear || motion.matches) setBursts([]);
    };

    const measureLetters = () => {
      const box = heading.getBoundingClientRect();
      const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT, {
        acceptNode: (node) => overlay.contains(node)
          ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
      });
      const result: LetterBounds[] = [];
      const range = document.createRange();
      original = "";
      let node: Node | null;
      let index = 0;
      while ((node = walker.nextNode())) {
        const value = node.textContent ?? "";
        const base = original.length;
        original += value;
        let offset = 0;
        for (const character of value) {
          if (!/\s/u.test(character)) {
            range.setStart(node, offset);
            range.setEnd(node, offset + character.length);
            const rect = range.getBoundingClientRect();
            if (rect.width > 0 && rect.height > 0) {
              result.push({
                index: index++, offset: base + offset, length: character.length,
                left: rect.left - box.left, top: rect.top - box.top,
                width: rect.width, height: rect.height,
              });
            }
          }
          offset += character.length;
        }
      }
      letters = result;
    };

    const measure = () => {
      frame = 0;
      if (!point || document.hidden || isEditing()) {
        reset();
        return;
      }
      if (!letters) measureLetters();
      const box = heading.getBoundingClientRect();
      const x = point.x - box.left;
      const y = point.y - box.top;
      // Range geometry includes real kerning and wrapped lines; proportional
      // division of the whole title would miss the narrow/wide letters.
      const hit = (letters ?? [])
        .filter((letter) => x >= letter.left && x <= letter.left + letter.width &&
          y >= letter.top && y <= letter.top + letter.height)
        .sort((a, b) => Math.abs(x - a.left - a.width / 2) -
          Math.abs(x - b.left - b.width / 2))[0];
      if (!hit) {
        focused = -1;
        setActive(false);
        if (motion.matches) setBursts([]);
        return;
      }
      if (focused === hit.index) return;
      focused = hit.index;
      setActive(true);

      const fontSize = parseFloat(getComputedStyle(heading).fontSize);
      const bleed = fontSize * 0.018;
      const replace = (glyph: string) => original.slice(0, hit.offset) + glyph +
        original.slice(hit.offset + hit.length);
      const codes = ["/", "7", "<", "X", ">", "0"];
      const burst: LetterBurst = {
        id: ++serial,
        letterIndex: hit.index,
        text: original,
        code: replace(codes[hit.index % codes.length]),
        echo: replace(codes[(hit.index + 3) % codes.length]),
        style: {
          clipPath: `inset(${hit.top - bleed}px ${box.width - hit.left - hit.width - bleed}px ${box.height - hit.top - hit.height - bleed}px ${hit.left - bleed}px)`,
          "--slice-a": `${hit.top + hit.height * 0.22}px`,
          "--slice-b": `${hit.top + hit.height * 0.39}px`,
          "--slice-c": `${hit.top + hit.height * 0.57}px`,
          "--slice-d": `${hit.top + hit.height * 0.73}px`,
        } as CSSProperties,
      };
      // Each new letter starts immediately, including backtracking. Older
      // letters finish their short resolve instead of snapping off mid-burst.
      setBursts((previous) => motion.matches ? [burst] : [
        ...previous.filter((item) => item.letterIndex !== hit.index).slice(-11), burst,
      ]);
    };

    const schedule = () => {
      if (!frame && !disposed) frame = requestAnimationFrame(measure);
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      point = { x: event.clientX, y: event.clientY };
      schedule();
    };
    const onLeave = () => reset(false);
    const clear = () => reset();
    const refresh = () => {
      letters = null;
      focused = -1;
      setActive(false);
      setBursts([]);
      if (point) schedule();
    };
    const motionChanged = () => { reset(); letters = null; };
    const resize = new ResizeObserver(refresh);
    resize.observe(heading);
    const observer = new MutationObserver((records) => {
      // Never observe our own animation copies as source text changes.
      if (records.some((record) => !overlay.contains(record.target))) refresh();
    });
    observer.observe(heading, {
      childList: true, characterData: true, subtree: true,
      attributes: true, attributeFilter: ["contenteditable"],
    });
    heading.addEventListener("pointerenter", onMove, { passive: true });
    heading.addEventListener("pointermove", onMove, { passive: true });
    heading.addEventListener("pointerleave", onLeave);
    heading.addEventListener("pointercancel", clear);
    heading.addEventListener("focusin", clear);
    window.addEventListener("blur", clear);
    window.addEventListener("scroll", clear, { passive: true });
    window.addEventListener("resize", refresh, { passive: true });
    document.addEventListener("visibilitychange", clear);
    document.fonts.addEventListener("loadingdone", refresh);
    motion.addEventListener("change", motionChanged);
    void document.fonts.ready.then(() => { if (!disposed) refresh(); });

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      heading.removeEventListener("pointerenter", onMove);
      heading.removeEventListener("pointermove", onMove);
      heading.removeEventListener("pointerleave", onLeave);
      heading.removeEventListener("pointercancel", clear);
      heading.removeEventListener("focusin", clear);
      window.removeEventListener("blur", clear);
      window.removeEventListener("scroll", clear);
      window.removeEventListener("resize", refresh);
      document.removeEventListener("visibilitychange", clear);
      document.fonts.removeEventListener("loadingdone", refresh);
      motion.removeEventListener("change", motionChanged);
    };
  }, []);

  return { ref, active, bursts, complete };
}

export function NeonTitleLayers({ effect }: { effect: ReturnType<typeof useNeonTitle> }) {
  return (
    <span aria-hidden="true" data-neon-overlay="true"
      className="sol-neon-window pointer-events-none absolute inset-0 select-none" data-oid="c7b6ae8a9e" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true">
      {effect.bursts.map((burst, index) => (
        <span key={burst.id} style={burst.style}
          className="sol-neon-cell pointer-events-none absolute inset-0"
          data-letter-index={burst.letterIndex} data-trail-index={index}
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget) effect.complete(burst.id);
          }} data-oid="87078f6ba6" data-oid-shared="true" data-oid-style-dynamic="*">
          <span className="sol-neon-channel pointer-events-none absolute inset-0" data-channel="cyan" data-oid="d716ed3bca" data-oid-shared="true">{burst.text}</span>
          <span className="sol-neon-channel pointer-events-none absolute inset-0" data-channel="magenta" data-oid="039afb42c8" data-oid-shared="true">{burst.text}</span>
          <span className="sol-neon-channel pointer-events-none absolute inset-0" data-channel="red" data-oid="04a1396788" data-oid-shared="true">{burst.text}</span>
          <span className="sol-neon-code pointer-events-none absolute inset-0" data-code="primary" data-oid="5e8dc1570b" data-oid-shared="true">{burst.code}</span>
          <span className="sol-neon-code pointer-events-none absolute inset-0" data-code="echo" data-oid="837d3ec82a" data-oid-shared="true">{burst.echo}</span>
        </span>
      ))}
    </span>
  );
}
