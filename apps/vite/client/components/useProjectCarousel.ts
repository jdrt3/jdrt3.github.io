import { useCallback, useEffect, useRef, useState } from "react"
import type { KeyboardEvent } from "react"

export function useProjectCarousel({ paged = false }: { paged?: boolean } = {}) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [canGoBack, setCanGoBack] = useState(false)
  const [canGoForward, setCanGoForward] = useState(false)

  const move = useCallback((direction: -1 | 1) => {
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
  }, [])

  const updateControls = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth)
    const left = Math.max(0, Math.min(maxScroll, track.scrollLeft))
    const remaining = maxScroll - left

    // Runtime geometry drives the viewport mask, so the fade grows naturally
    // as a card leaves an edge and disappears as the end card comes into view.
    // Masking reveals the actual section background, including its animation.
    track.style.setProperty("--carousel-scroll-left", `${left}px`)
    track.style.setProperty("--carousel-scroll-right", `${remaining}px`)
    setCanGoBack(left > 2)
    setCanGoForward(remaining > 2)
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

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    let frame: number | null = null
    let pendingLeft: number | null = null
    let wheelIdleTimer: number | undefined
    let wheelDistance = 0
    let wheelLocked = false

    function releaseAfterGesture() {
      window.clearTimeout(wheelIdleTimer)
      wheelIdleTimer = window.setTimeout(() => {
        wheelDistance = 0
        wheelLocked = false
      }, 220)
    }

    function onWheel(event: WheelEvent) {
      // Leave browser zoom and editable controls alone. Use a native,
      // non-passive listener so the page doesn't move alongside the track.
      if (event.ctrlKey || event.defaultPrevented || !event.cancelable) return
      if (event.target instanceof Element &&
        event.target.closest('input, textarea, select, [contenteditable="true"]')) return

      const maxScroll = Math.max(0, track!.scrollWidth - track!.clientWidth)
      if (maxScroll === 0) return

      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY)
        ? event.deltaX
        : event.deltaY
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? track!.clientWidth : 1

      if (paged) {
        if (!delta) return
        // Treat a wheel/trackpad gesture as one slide, including its momentum.
        // Other portfolio carousels retain their continuous scrolling behavior.
        if (wheelLocked) {
          event.preventDefault()
          releaseAfterGesture()
          return
        }
        const direction = delta > 0 ? 1 : -1
        const left = track!.scrollLeft
        if ((direction === -1 && left <= 2) || (direction === 1 && left >= maxScroll - 2)) return
        event.preventDefault()
        releaseAfterGesture()
        wheelDistance += delta * unit
        if (Math.abs(wheelDistance) >= 24) {
          wheelLocked = true
          move(wheelDistance > 0 ? 1 : -1)
        }
        return
      }

      const currentLeft = pendingLeft ?? track!.scrollLeft
      const nextLeft = Math.max(0, Math.min(maxScroll, currentLeft + delta * unit))

      // At either end, let vertical wheel input scroll the document again.
      if (Math.abs(nextLeft - currentLeft) < 0.01) return
      event.preventDefault()
      pendingLeft = nextLeft

      // Apply at most once per paint, without queuing smooth-scroll animations
      // or snapping back to cards between consecutive wheel events.
      if (frame === null) {
        frame = window.requestAnimationFrame(() => {
          if (pendingLeft !== null) track!.scrollLeft = pendingLeft
          pendingLeft = null
          frame = null
        })
      }
    }

    track.addEventListener("wheel", onWheel, { passive: false })
    return () => {
      track.removeEventListener("wheel", onWheel)
      if (frame !== null) window.cancelAnimationFrame(frame)
      window.clearTimeout(wheelIdleTimer)
    }
  }, [paged, move])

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
