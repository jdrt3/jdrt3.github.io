import { BufferedLoopVideo } from "./BufferedLoopVideo";

export function MotionProjectPreview({ src, title }: { src: string; title: string }) {
  return (
    <div className="flex w-full items-center justify-center bg-background" data-oid="9c6528aa53" data-oid-component-root="true">
      <BufferedLoopVideo src={src} title={`${title} — motion design preview`} presentation="preview" />
    </div>
  );
}
