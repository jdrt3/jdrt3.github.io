import { useCallback, useEffect, useRef, useState } from "react"
import type { KeyboardEvent } from "react"

export function useProjectCarousel() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [canGoBack, setCanGoBack] = useState(false)
  const [canGoForward, setCanGoForward] = useState(false)

  const updateControls = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    setCanGoBack(track.scrollLeft > 2)
    setCanGoForward(track.scrollLeft < track.scrollWidth - track.clientWidth - 2)
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const observer = new ResizeObserver(updateControls)
    observer.observe(track)
    Array.from(track.children).forEach((child) => observer.observe(child))
    updateControls()
    return () => observer.disconnect()
  }, [updateControls])

  function move(direction: -1 | 1) {
    const track = trackRef.current
    if (!track) return
    const maxScroll = track.scrollWidth - track.clientWidth
    const trackLeft = track.getBoundingClientRect().left
    const positions = Array.from(track.children).map((child) =>
      Math.min(maxScroll, Math.max(0, child.getBoundingClientRect().left - trackLeft + track.scrollLeft)),
    )
    const target = direction === 1
      ? positions.find((position) => position > track.scrollLeft + 2) ?? maxScroll
      : positions.reverse().find((position) => position < track.scrollLeft - 2) ?? 0

    track.scrollTo({
      left: target,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    })
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault()
      move(event.key === "ArrowLeft" ? -1 : 1)
    }
    if (event.key === "Home" || event.key === "End") {
      event.preventDefault()
      const track = trackRef.current
      track?.scrollTo({ left: event.key === "Home" ? 0 : track.scrollWidth, behavior: "auto" })
    }
  }

  return { trackRef, canGoBack, canGoForward, move, onScroll: updateControls, onKeyDown }
}
