import { useEffect, useState } from "react";

type MotionMediaProps = {
  kind: "drive" | "video" | "image";
  src: string;
  title: string;
  describedBy?: string;
  aspectRatio?: number;
};

// Every motion piece owns its ratio; never apply a shared square or reel crop.
// Direct uploads report their intrinsic dimensions. Cross-origin Drive players
// cannot expose those dimensions, so each Drive item must supply its source
// ratio so the player viewport matches the piece rather than a landscape card.
export function MotionMedia({ kind, src, title, describedBy, aspectRatio }: MotionMediaProps) {
  const [intrinsicRatio, setIntrinsicRatio] = useState<number | null>(null);

  useEffect(() => {
    setIntrinsicRatio(null);
  }, [src]);

  const ratio = intrinsicRatio ?? aspectRatio ?? 16 / 9;

  return (
    <div
      className="relative w-full overflow-hidden rounded-[calc(var(--radius-xl)*4)] bg-background"
      style={{ aspectRatio: ratio }} data-oid="e42e9d8681" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-text-editable="false" data-oid-text-source="expression:adb8ca1ddc67|expression:c8a176e701da|expression:64468c344a10" data-oid-style-dynamic="aspectRatio" data-oid-callsite-editable="true"
    >
      {kind === "drive" && (
        <iframe
          src={src}
          title={title}
          aria-describedby={describedBy}
          loading="lazy"
          allow="fullscreen; encrypted-media; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 block h-full w-full border-0" data-oid="6e9ac63a6c" data-oid-callsite-deletable="true" data-oid-callsite-editable="true"
        />
      )}
      {kind === "video" && (
        <video
          src={src}
          aria-label={title}
          aria-describedby={describedBy}
          controls
          playsInline
          preload="metadata"
          onLoadedMetadata={(event) => {
            const { videoWidth, videoHeight } = event.currentTarget;
            if (videoWidth && videoHeight) setIntrinsicRatio(videoWidth / videoHeight);
          }}
          className="block h-full w-full object-contain" data-oid="09d1544305" data-oid-callsite-deletable="true" data-oid-callsite-editable="true"
        />
      )}
      {kind === "image" && (
        <img
          src={src}
          alt={title}
          aria-describedby={describedBy}
          loading="lazy"
          onLoad={(event) => {
            const { naturalWidth, naturalHeight } = event.currentTarget;
            if (naturalWidth && naturalHeight) setIntrinsicRatio(naturalWidth / naturalHeight);
          }}
          onError={(event) => { event.currentTarget.hidden = true; }}
          className="block h-full w-full object-contain" data-oid="5944ca21d3" data-oid-callsite-deletable="true" data-oid-callsite-editable="true"
        />
      )}
    </div>
  );
}
