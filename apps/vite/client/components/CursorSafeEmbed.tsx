import { cloneElement, useEffect, useRef, useState, type IframeHTMLAttributes, type ReactElement } from "react";
import { ArrowUpRight, Play } from "lucide-react";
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
  const [iframeReady, setIframeReady] = useState(false);
  const [slow, setSlow] = useState(false);
  const [attempt, setAttempt] = useState(0);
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

  useEffect(() => {
    setIframeReady(false);
    setSlow(false);
  }, [loaded, children.props.src, attempt]);

  useEffect(() => {
    if (!loaded || iframeReady) return;
    const timeout = window.setTimeout(() => setSlow(true), 12_000);
    return () => window.clearTimeout(timeout);
  }, [loaded, iframeReady, attempt]);

  return (
    <div ref={frame} className={`isolate ${className}`} onPointerLeave={() => setControls(false)} data-oid="7028f25a0f" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="element:div|expression:c5f49b3780b3|expression:de2a4e4ec37a|expression:231de8ca1b32|expression:69fda4408b50" data-oid-classname-dynamic="true">
      <div className="h-full w-full" style={{ pointerEvents: protectedPreview ? "none" : "auto" }} data-oid="eb2a7b2079" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-style-dynamic="pointerEvents">
        {loaded && cloneElement(children, {
          key: attempt,
          loading: "eager",
          referrerPolicy: "strict-origin-when-cross-origin",
          tabIndex: protectedPreview ? -1 : (children.props.tabIndex ?? 0),
          onLoad: (event) => { setIframeReady(true); setSlow(false); children.props.onLoad?.(event); },
          onError: (event) => { setSlow(true); children.props.onError?.(event); },
        })}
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
      {(controls || slow || (!desktop && loaded)) && children.props.src && (
        <a href={children.props.src} target="_blank" rel="noopener noreferrer" aria-label={`Open ${children.props.title || "video"} in a new tab`} className="ds-button ds-button-secondary absolute right-ds-md top-ds-md z-10 gap-ds-sm bg-background/90" data-oid="8399ca7514" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
          Open video <ArrowUpRight aria-hidden="true" className="size-4" data-oid="e90e2cfe74" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
        </a>
      )}
      {slow && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-wrap items-center justify-center gap-ds-md border-t border-border bg-background/95 p-ds-md" data-oid="592bb515d0" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
          <p role="status" className="type-caption text-center text-muted-foreground" data-oid="c61b1de912" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">Player taking too long? Retry or open the video in a new tab.</p>
          <button type="button" onClick={() => { setSlow(false); setIframeReady(false); setAttempt((value) => value + 1); }} className="ds-button ds-button-secondary pointer-events-auto" data-oid="77b5e1a9ac" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">Retry player</button>
        </div>
      )}
    </div>
  );
}
