import { useLoopingMotionVideo } from "./useLoopingMotionVideo";

type MotionMediaProps = {
  src: string;
  title: string;
  describedBy?: string;
} & (
  | { kind: "drive"; aspectRatio: number }
  | { kind: "video" | "image"; aspectRatio?: never }
);

// Native files stay in normal flow at their intrinsic ratio, without a fixed
// height, crop, or letterboxed container. Drive is cross-origin and cannot
// report source dimensions, so each embed requires an explicit source ratio.
export function MotionMedia({ kind, src, title, describedBy, aspectRatio }: MotionMediaProps) {
  const videoRef = useLoopingMotionVideo(src);

  return (
    <div
      className="relative w-full overflow-hidden rounded-md bg-muted"
      style={{ aspectRatio: kind === "drive" ? aspectRatio : undefined }} data-oid="e42e9d8681" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-text-editable="false" data-oid-text-source="expression:3eb7c67bb9fc|expression:1cde79ee5fff|expression:e5a07e5c8cf1" data-oid-style-dynamic="aspectRatio"
    >
      {kind === "drive" && (
        <iframe
          src={src}
          title={title}
          aria-describedby={describedBy}
          loading="lazy"
          allow="fullscreen; encrypted-media; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 block h-full w-full border-0" data-oid="6e9ac63a6c"
        />
      )}
      {kind === "video" && (
        <video
          ref={videoRef}
          src={src}
          aria-label={title}
          aria-describedby={describedBy}
          autoPlay
          muted
          loop
          controls
          playsInline
          preload="auto"
          className="block h-auto w-full" data-oid="09d1544305"
        />
      )}
      {kind === "image" && (
        <img
          src={src}
          alt={title}
          aria-describedby={describedBy}
          loading="lazy"
          onError={(event) => { event.currentTarget.hidden = true; }}
          className="block h-auto w-full" data-oid="5944ca21d3"
        />
      )}
    </div>
  );
}
