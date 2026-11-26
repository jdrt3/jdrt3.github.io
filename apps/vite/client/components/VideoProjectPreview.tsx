import { CursorSafeEmbed } from "./CursorSafeEmbed";

export function VideoProjectPreview({ src, title, portrait = false }: { src: string; title: string; portrait?: boolean }) {
  return (
    <div className="flex w-full items-center justify-center bg-background" data-oid="f52cd1fe5a" data-oid-component-root="true">
      <CursorSafeEmbed className={portrait ? "relative aspect-[9/16] w-full max-w-[calc(70dvh*9/16)]" : "relative aspect-video w-full max-w-[calc(70dvh*16/9)]"}>
      <iframe
        src={src}
        title={`${title} — video preview`}
        data-portrait={portrait}
        allow="fullscreen; encrypted-media; picture-in-picture"
        allowFullScreen
        className="block h-full w-full border-0" data-oid="c173e991c9"
      />
      </CursorSafeEmbed>
    </div>
  )
}
