export function MotionProjectPreview({ src, title }: { src: string; title: string }) {
  return (
    <div className="flex w-full items-center justify-center bg-background" data-oid="9c6528aa53" data-oid-component-root="true">
      <video
        src={src}
        aria-label={`${title} — motion design preview`}
        autoPlay
        muted
        loop
        controls
        playsInline
        preload="metadata"
        className="block h-auto max-h-[60dvh] w-auto max-w-full" data-oid="e37e602e66"
      />
    </div>
  );
}
