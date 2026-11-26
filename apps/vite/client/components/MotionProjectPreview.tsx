import { useLoopingMotionVideo } from "./useLoopingMotionVideo";

export function MotionProjectPreview({ src, title }: { src: string; title: string }) {
  const videoRef = useLoopingMotionVideo(src, true);

  return (
    <div className="flex w-full items-center justify-center bg-background" data-oid="9c6528aa53" data-oid-component-root="true">
      <video
        ref={videoRef}
        aria-label={`${title} — motion design preview`}
        muted
        loop
        controls
        playsInline
        preload="none"
        className="block h-auto max-h-[70dvh] w-auto max-w-full" data-oid="e37e602e66"
      />
    </div>
  );
}
