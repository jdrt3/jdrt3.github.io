import { cloneElement, useEffect, useRef, useState, type IframeHTMLAttributes, type ReactElement } from "react";
import { Play } from "lucide-react";
import { observeMediaVisibility } from "../lib/mediaVisibility";
import { setEmbeddedPlayerActive } from "../lib/performanceBudget";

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
  const [loaded, setLoaded] = useState(false);
  const [playbackRequested, setPlaybackRequested] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const protectedPreview = desktop && !controls;

  useEffect(() => {
    const element = frame.current;
    if (!element) return;
    setLoaded(false);
    setControls(false);
    setPlaybackRequested(false);
    let release: ReturnType<typeof setTimeout> | undefined;
    const stop = observeMediaVisibility(element, (active) => {
      if (release !== undefined) clearTimeout(release);
      if (active) {
        // The provider's idle player supplies the real project thumbnail.
        // Mount it on sight, not on click; this does not start playback.
        setLoaded(true);
      } else {
        // Cross-origin players don't expose a reliable pause API. Releasing
        // their iframe stops decoding/audio and frees memory offscreen.
        release = setTimeout(() => {
          setLoaded(false);
          setControls(false);
          setPlaybackRequested(false);
        }, 1200);
      }
    });
    return () => { stop(); if (release !== undefined) clearTimeout(release); };
  }, [children.props.src]);

  useEffect(() => {
    const element = frame.current;
    if (!element) return;
    // An idle thumbnail must not consume the native-video playback budget.
    setEmbeddedPlayerActive(element, loaded && playbackRequested);
    return () => setEmbeddedPlayerActive(element, false);
  }, [loaded, playbackRequested]);

  useEffect(() => {
    const media = matchMedia("(hover: hover) and (pointer: fine) and (forced-colors: none)");
    const update = () => { setDesktop(media.matches); setControls(false); };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (loaded && controls) frame.current?.querySelector("iframe")?.focus({ preventScroll: true });
  }, [controls, loaded]);

  return (
    <div ref={frame} className={`isolate ${className}`} onPointerLeave={() => setControls(false)} data-oid="7028f25a0f" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="element:div|expression:c5f49b3780b3|expression:de2a4e4ec37a" data-oid-classname-dynamic="true">
      <div className="h-full w-full" style={{ pointerEvents: protectedPreview ? "none" : "auto" }} data-oid="eb2a7b2079" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-style-dynamic="pointerEvents">
        {loaded && cloneElement(children, { loading: "eager", tabIndex: protectedPreview ? -1 : (children.props.tabIndex ?? 0) })}
      </div>
      {(!loaded || protectedPreview) && (
        <button
          type="button"
          aria-label={`${loaded ? "Use player controls for" : "Load video:"} ${children.props.title || "video"}`}
          title="Enable the embedded player. It uses its own cursor until you move outside the video."
          onClick={() => { setLoaded(true); setControls(true); setPlaybackRequested(true); }}
          className="group absolute inset-0 z-10 block h-full w-full border-0 bg-transparent p-0 text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" data-oid="0d86798011" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="expression:77f81b7abd21|element:span"
        >
          {!loaded && <span className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-ds-md bg-muted p-ds-lg" data-oid="09e9e5aa0b" data-oid-callsite-deletable="true" data-oid-callsite-editable="true"><Play aria-hidden="true" className="size-10 text-primary" data-oid="cc35e71653" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" /><span className="type-caption max-w-xs text-center text-foreground" data-oid="129ee31570" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{children.props.title || "Video preview"}</span></span>}
          <span className="type-caption pointer-events-none absolute bottom-ds-md left-ds-md rounded-sm border border-border bg-background/90 px-ds-md py-ds-sm text-foreground opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100" data-oid="e660ea46e2" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{loaded ? "Use player controls" : "Load video"}</span>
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
