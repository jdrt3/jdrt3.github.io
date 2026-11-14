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
// cannot expose those dimensions, so their viewport uses the supplied preview
// ratio while Drive fits the complete, uncropped source inside its player.
export function MotionMedia({ kind, src, title, describedBy, aspectRatio }: MotionMediaProps) {
  const [intrinsicRatio, setIntrinsicRatio] = useState<number | null>(null);

  useEffect(() => {
    setIntrinsicRatio(null);
  }, [src]);

  const ratio = intrinsicRatio ?? aspectRatio ?? 16 / 9;

  return (
    <div
      className="w-full overflow-hidden rounded-[calc(var(--radius-xl)*4)] bg-background"
      style={{ aspectRatio: ratio }} data-oid="e42e9d8681" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-text-editable="false" data-oid-text-source="expression:c52bccb02779|expression:a9427bc65cee|expression:04dd7ee1ae77" data-oid-style-dynamic="aspectRatio"
    >
      {kind === "drive" && (
        <iframe
          src={src}
          title={title}
          aria-describedby={describedBy}
          loading="lazy"
          allow="fullscreen; encrypted-media; picture-in-picture"
          allowFullScreen
          className="block h-full w-full border-0" data-oid="6e9ac63a6c"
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
          className="block h-full w-full object-contain" data-oid="09d1544305"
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
          className="block h-full w-full object-contain" data-oid="5944ca21d3"
        />
      )}
    </div>
  );
}
