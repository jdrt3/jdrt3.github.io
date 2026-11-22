import { useEffect, useState } from "react";
import "./crt-overlay.css";

export function CrtOverlay({ layer = "page" }: { layer?: "page" | "preview" }) {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const syncVisibility = () => setPaused(document.hidden);
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () => document.removeEventListener("visibilitychange", syncVisibility);
  }, []);

  return (
    <div aria-hidden="true" data-crt-layer={layer} data-paused={paused}
      className="sol-crt-overlay pointer-events-none fixed inset-0 z-[120] overflow-hidden select-none" data-oid="3e8915d98c" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true">
      <div className="sol-crt-phosphors pointer-events-none absolute inset-0" data-oid="5ca963fc05" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
      <div className="sol-crt-bloom pointer-events-none absolute inset-0" data-oid="5f4c144cec" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
    </div>
  );
}
