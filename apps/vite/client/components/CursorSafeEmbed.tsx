import { cloneElement, useEffect, useRef, useState, type IframeHTMLAttributes, type ReactElement } from "react";

type Props = {
  children: ReactElement<IframeHTMLAttributes<HTMLIFrameElement>>;
  className?: string;
};

/** Cross-origin documents cannot inherit a cursor or emit pointer coordinates
 * to the portfolio. Keep browsing in the parent document; hand off input only
 * on an explicit action, and restore protection when the pointer leaves. */
export function CursorSafeEmbed({ children, className = "relative h-full w-full" }: Props) {
  const [desktop, setDesktop] = useState(false);
  const [controls, setControls] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const protectedPreview = desktop && !controls;

  useEffect(() => {
    const media = matchMedia("(hover: hover) and (pointer: fine) and (forced-colors: none)");
    const update = () => { setDesktop(media.matches); setControls(false); };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (controls) frame.current?.querySelector("iframe")?.focus({ preventScroll: true });
  }, [controls]);

  return (
    <div ref={frame} className={`isolate ${className}`} onPointerLeave={() => setControls(false)} data-oid="7028f25a0f" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="element:div|expression:4f9ec7a258d0|expression:de2a4e4ec37a" data-oid-classname-dynamic="true">
      <div className="h-full w-full" style={{ pointerEvents: protectedPreview ? "none" : "auto" }} data-oid="eb2a7b2079" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-style-dynamic="pointerEvents">
        {cloneElement(children, { tabIndex: protectedPreview ? -1 : (children.props.tabIndex ?? 0) })}
      </div>
      {protectedPreview && (
        <button
          type="button"
          aria-label={`Use player controls for ${children.props.title || "video"}`}
          title="Enable the embedded player. It uses its own cursor until you move outside the video."
          onClick={() => setControls(true)}
          className="absolute inset-0 z-10 block h-full w-full border-0 bg-transparent p-0 text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" data-oid="0d86798011" data-oid-callsite-deletable="true" data-oid-callsite-editable="true"
        >
          <span className="type-caption pointer-events-none absolute bottom-ds-md left-ds-md rounded-sm border border-border bg-background/90 px-ds-md py-ds-sm text-foreground" data-oid="e660ea46e2" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">Use player controls</span>
        </button>
      )}
      {desktop && controls && (
        <button
          type="button"
          onClick={() => {
            setControls(false);
            requestAnimationFrame(() => frame.current?.querySelector<HTMLButtonElement>("button")?.focus({ preventScroll: true }));
          }}
          className="ds-button ds-button-secondary absolute left-ds-md top-ds-md z-10 gap-ds-sm"
          title="Return to preview mode with the custom cursor. Playback is not interrupted." data-oid="300234e924" data-oid-callsite-deletable="true" data-oid-callsite-editable="true"
        >Keep custom cursor</button>
      )}
    </div>
  );
}
