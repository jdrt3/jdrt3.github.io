import { useCallback, useEffect, useRef, useState } from "react"
import type { KeyboardEvent } from "react"

export function useProjectCarousel() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [canGoBack, setCanGoBack] = useState(false)
  const [canGoForward, setCanGoForward] = useState(false)
  const controls = useRef({ back: false, forward: false })
  const maxScroll = useRef(0)
  const scrollFrame = useRef(0)
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const scrolling = useRef(false)

  const move = useCallback((direction: -1 | 1) => {
    const track = trackRef.current
    if (!track) return
    const limit = Math.max(0, track.scrollWidth - track.clientWidth)
    const trackLeft = track.getBoundingClientRect().left
    const positions = Array.from(track.children).map((child) =>
      Math.min(limit, Math.max(0, child.getBoundingClientRect().left - trackLeft + track.scrollLeft)),
    )
    const target = direction === 1
      ? positions.find((position) => position > track.scrollLeft + 2) ?? limit
      : positions.reverse().find((position) => position < track.scrollLeft - 2) ?? 0

    track.scrollTo({
      left: target,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    })
  }, [])

  const updateControls = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    // Bounds are measured on resize, not repeatedly during scrollbar dragging.
    const left = Math.max(0, Math.min(maxScroll.current, track.scrollLeft))
    const back = left > 2
    const forward = maxScroll.current - left > 2

    // Do not re-render the video/project sections for every scroll position.
    if (back !== controls.current.back) {
      controls.current.back = back
      setCanGoBack(back)
    }
    if (forward !== controls.current.forward) {
      controls.current.forward = forward
      setCanGoForward(forward)
    }
  }, [])

  const updateEdgeFade = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const left = Math.max(0, Math.min(maxScroll.current, track.scrollLeft))
    // Rebuild the large alpha mask only when scrolling has finished. Updating
    // inherited mask variables every frame repaints embedded video surfaces.
    track.style.setProperty("--carousel-scroll-left", `${left}px`)
    track.style.setProperty("--carousel-scroll-right", `${maxScroll.current - left}px`)
  }, [])

  const onScroll = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    if (!scrolling.current) {
      scrolling.current = true
      track.dataset.carouselScrolling = "true"
    }
    if (!scrollFrame.current) {
      scrollFrame.current = requestAnimationFrame(() => {
        scrollFrame.current = 0
        updateControls()
      })
    }
    if (idleTimer.current !== null) clearTimeout(idleTimer.current)
    idleTimer.current = setTimeout(() => {
      idleTimer.current = null
      scrolling.current = false
      updateEdgeFade()
      delete track.dataset.carouselScrolling
      updateControls()
    }, 180)
  }, [updateControls, updateEdgeFade])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const measure = () => {
      maxScroll.current = Math.max(0, track.scrollWidth - track.clientWidth)
      updateControls()
      if (!scrolling.current) updateEdgeFade()
    }
    const observer = new ResizeObserver(measure)
    observer.observe(track)
    Array.from(track.children).forEach((child) => observer.observe(child))
    measure()
    return () => {
      observer.disconnect()
      cancelAnimationFrame(scrollFrame.current)
      scrollFrame.current = 0
      if (idleTimer.current !== null) clearTimeout(idleTimer.current)
      idleTimer.current = null
      scrolling.current = false
      delete track.dataset.carouselScrolling
    }
  }, [updateControls, updateEdgeFade])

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

  return { trackRef, canGoBack, canGoForward, move, onScroll, onKeyDown }
}
