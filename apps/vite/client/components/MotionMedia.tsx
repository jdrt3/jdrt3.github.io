import { useLoopingMotionVideo } from "./useLoopingMotionVideo";
import { CursorSafeEmbed } from "./CursorSafeEmbed";

type MotionMediaProps = {
  src: string;
  title: string;
  describedBy?: string;
  fit?: "contain" | "cover";
} & (
  | { kind: "drive"; aspectRatio: number }
  | { kind: "video" | "image"; aspectRatio?: number }
);

// Native files retain their intrinsic ratio unless a gallery frame is supplied.
// Framed media defaults to containment; cover fills a gallery frame uniformly
// without stretching the source. Drive always requires a ratio.
export function MotionMedia({ kind, src, title, describedBy, aspectRatio, fit = "contain" }: MotionMediaProps) {
  const videoRef = useLoopingMotionVideo(src);

  return (
    <div
      className="relative w-full overflow-hidden rounded-md bg-muted"
      style={{ aspectRatio }} data-oid="e42e9d8681" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-text-editable="false" data-oid-text-source="expression:e545bca0137b|expression:92dfe20caeff|expression:fe55dac928f6" data-oid-style-dynamic="aspectRatio" data-oid-callsite-single="true"
    >
      {kind === "drive" && (
        <CursorSafeEmbed className="absolute inset-0 h-full w-full">
        <iframe
          src={src}
          title={title}
          aria-describedby={describedBy}
          loading="lazy"
          allow="fullscreen; encrypted-media; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 block h-full w-full border-0" data-oid="6e9ac63a6c"
        />
        </CursorSafeEmbed>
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
          data-fit={fit}
          className={aspectRatio ? "absolute inset-0 block h-full w-full object-contain data-[fit=cover]:object-cover" : "block h-auto w-full"} data-oid="09d1544305" data-oid-classname-dynamic="true"
        />
      )}
      {kind === "image" && (
        <img
          src={src}
          alt={title}
          aria-describedby={describedBy}
          loading="lazy"
          onError={(event) => { event.currentTarget.hidden = true; }}
          className={aspectRatio ? "absolute inset-0 block h-full w-full object-contain" : "block h-auto w-full"} data-oid="5944ca21d3" data-oid-classname-dynamic="true"
        />
      )}
    </div>
  );
}
