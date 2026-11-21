import { useLoopingMotionVideo } from "./useLoopingMotionVideo";

export function MotionProjectPreview({ src, title }: { src: string; title: string }) {
  const videoRef = useLoopingMotionVideo(src);

  return (
    <div className="flex w-full items-center justify-center bg-background" data-oid="9c6528aa53" data-oid-component-root="true">
      <video
        ref={videoRef}
        src={src}
        aria-label={`${title} — motion design preview`}
        autoPlay
        muted
        loop
        controls
        playsInline
        preload="auto"
        className="block h-auto max-h-[60dvh] w-auto max-w-full" data-oid="e37e602e66"
      />
    </div>
  );
}
