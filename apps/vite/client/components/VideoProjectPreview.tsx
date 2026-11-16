export function VideoProjectPreview({ src, title, portrait = false }: { src: string; title: string; portrait?: boolean }) {
  return (
    <div className="flex w-full items-center justify-center bg-background" data-oid="f52cd1fe5a" data-oid-component-root="true">
      <iframe
        src={src}
        title={`${title} — video preview`}
        data-portrait={portrait}
        allow="fullscreen; encrypted-media; picture-in-picture"
        allowFullScreen
        className="block aspect-video w-full border-0 data-[portrait=true]:aspect-[9/16] data-[portrait=true]:h-[60dvh] data-[portrait=true]:w-auto data-[portrait=true]:max-w-full" data-oid="c173e991c9"
      />
    </div>
  )
}
