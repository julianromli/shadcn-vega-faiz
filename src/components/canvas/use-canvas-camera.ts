import * as React from "react"
import { animate, type AnimationPlaybackControls } from "motion/react"

import { cameraSpring } from "@/lib/motion"
import {
  clampCamera,
  DEFAULT_CAMERA,
  fitCamera,
  loadCamera,
  saveCamera,
  zoomAt,
  type Camera,
  type Point,
  type Rect,
} from "@/components/canvas/camera"

// Selectors for content that the browser shows in the top layer: popovers,
// menus, dialogs, drawers and toasts. These render in place inside the
// previews, so canvas gestures must leave them alone.
const TOP_LAYER_SELECTOR = "[popover], dialog, [role='dialog']"
const SURFACE_SELECTOR = "[data-canvas-surface], [data-canvas-preview]"

const KEY_PAN_STEP = 64
const KEY_PAN_STEP_LARGE = 320
const KEY_ZOOM_STEP = 1.25
const WHEEL_ZOOM_SPEED = 0.0025
const SAVE_DELAY = 250
const REVEAL_MARGIN = 48

type GestureEvent = UIEvent & {
  scale: number
  clientX: number
  clientY: number
}

type Options = {
  viewportRef: React.RefObject<HTMLDivElement | null>
  worldRef: React.RefObject<HTMLDivElement | null>
  zoomLabelRef: React.RefObject<HTMLElement | null>
  // The bounds of every group, in world coordinates, or null before the
  // first layout.
  contentBoundsRef: React.RefObject<Rect | null>
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

function isInTopLayer(target: EventTarget | null) {
  return (
    target instanceof Element && target.closest(TOP_LAYER_SELECTOR) !== null
  )
}

// True for empty canvas space: the background, and the chrome around the
// examples. False inside a live example.
function isPanSurface(target: EventTarget | null, viewport: HTMLElement) {
  if (!(target instanceof Element)) {
    return false
  }

  if (target === viewport || target.hasAttribute("data-canvas-background")) {
    return true
  }

  const marked = target.closest(SURFACE_SELECTOR)
  return marked !== null && marked.hasAttribute("data-canvas-surface")
}

// True when an element between the target and the viewport can scroll in
// the wheel's direction. The wheel then belongs to that element.
function canScrollNatively(
  target: EventTarget | null,
  viewport: HTMLElement,
  deltaX: number,
  deltaY: number
) {
  let element = target instanceof Element ? target : null

  while (element && element !== viewport) {
    if (element instanceof HTMLElement) {
      const style = window.getComputedStyle(element)
      const scrollsY =
        /(auto|scroll)/.test(style.overflowY) &&
        element.scrollHeight > element.clientHeight
      const scrollsX =
        /(auto|scroll)/.test(style.overflowX) &&
        element.scrollWidth > element.clientWidth

      if (scrollsY && deltaY !== 0) {
        const atStart = element.scrollTop <= 0
        const atEnd =
          element.scrollTop + element.clientHeight >= element.scrollHeight - 1

        if ((deltaY < 0 && !atStart) || (deltaY > 0 && !atEnd)) {
          return true
        }
      }

      if (scrollsX && deltaX !== 0) {
        const atStart = element.scrollLeft <= 0
        const atEnd =
          element.scrollLeft + element.clientWidth >= element.scrollWidth - 1

        if ((deltaX < 0 && !atStart) || (deltaX > 0 && !atEnd)) {
          return true
        }
      }
    }

    element = element.parentElement
  }

  return false
}

function wheelDelta(event: WheelEvent, viewport: HTMLElement) {
  const scale =
    event.deltaMode === WheelEvent.DOM_DELTA_LINE
      ? 16
      : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
        ? viewport.clientHeight
        : 1

  return { x: event.deltaX * scale, y: event.deltaY * scale }
}


export function useCanvasCamera({
  viewportRef,
  worldRef,
  zoomLabelRef,
  contentBoundsRef,
}: Options) {
  const cameraRef = React.useRef<Camera>(DEFAULT_CAMERA)
  const frameRef = React.useRef(0)
  const animationRef = React.useRef<AnimationPlaybackControls | null>(null)
  const saveTimerRef = React.useRef(0)

  const viewportSize = React.useCallback(() => {
    const viewport = viewportRef.current
    return {
      width: viewport?.clientWidth ?? window.innerWidth,
      height: viewport?.clientHeight ?? window.innerHeight,
    }
  }, [viewportRef])

  // Writes the camera to the page at most once per animation frame.
  const scheduleRender = React.useCallback(() => {
    if (frameRef.current) {
      return
    }

    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = 0
      const { x, y, zoom } = cameraRef.current

      if (worldRef.current) {
        worldRef.current.style.transform = `translate(${x}px, ${y}px) scale(${zoom})`
        // Popups open in the top layer, which ignores this transform. The
        // canvas scales them by this value so they match their trigger.
        worldRef.current.style.setProperty("--canvas-zoom", String(zoom))
      }

      if (zoomLabelRef.current) {
        zoomLabelRef.current.textContent = `${Math.round(zoom * 100)}%`
      }
    })
  }, [worldRef, zoomLabelRef])

  const scheduleSave = React.useCallback(() => {
    window.clearTimeout(saveTimerRef.current)
    saveTimerRef.current = window.setTimeout(() => {
      saveCamera(cameraRef.current)
    }, SAVE_DELAY)
  }, [])

  const stopAnimation = React.useCallback(() => {
    animationRef.current?.stop()
    animationRef.current = null
  }, [])

  const setCamera = React.useCallback(
    (next: Camera, { persist = true } = {}) => {
      cameraRef.current = clampCamera(
        next,
        contentBoundsRef.current,
        viewportSize()
      )
      scheduleRender()

      if (persist) {
        scheduleSave()
      }
    },
    [contentBoundsRef, scheduleRender, scheduleSave, viewportSize]
  )

  const animateTo = React.useCallback(
    (target: Camera) => {
      stopAnimation()
      const goal = clampCamera(target, contentBoundsRef.current, viewportSize())

      if (prefersReducedMotion()) {
        setCamera(goal)
        return
      }

      const from = cameraRef.current

      // A camera pan is a spring with no bounce (tactile-design motion.md).
      animationRef.current = animate(0, 1, {
        ...cameraSpring,
        onUpdate: (k) => {
          cameraRef.current = {
            x: from.x + (goal.x - from.x) * k,
            y: from.y + (goal.y - from.y) * k,
            zoom: from.zoom + (goal.zoom - from.zoom) * k,
          }
          scheduleRender()
        },
        onComplete: () => {
          animationRef.current = null
          setCamera(goal)
        },
      })
    },
    [contentBoundsRef, scheduleRender, setCamera, stopAnimation, viewportSize]
  )

  const zoomBy = React.useCallback(
    (factor: number, point?: Point) => {
      stopAnimation()
      const { width, height } = viewportSize()
      setCamera(
        zoomAt(
          cameraRef.current,
          factor,
          point ?? { x: width / 2, y: height / 2 }
        )
      )
    },
    [setCamera, stopAnimation, viewportSize]
  )

  const fitAll = React.useCallback(
    ({ animate = true } = {}) => {
      const bounds = contentBoundsRef.current

      if (!bounds) {
        return
      }

      const target = fitCamera(bounds, viewportSize())

      if (animate) {
        animateTo(target)
      } else {
        stopAnimation()
        setCamera(target, { persist: false })
      }
    },
    [animateTo, contentBoundsRef, setCamera, stopAnimation, viewportSize]
  )

  // Reset restores the camera only. Example state stays as it is.
  const reset = React.useCallback(() => {
    animateTo(DEFAULT_CAMERA)
  }, [animateTo])

  // Moves the camera to a group, as a link to that group does.
  const moveToRect = React.useCallback(
    (rect: Rect) => {
      animateTo(
        fitCamera(rect, viewportSize(), {
          padding: 48,
          maxZoom: Math.max(1, cameraRef.current.zoom),
        })
      )
    },
    [animateTo, viewportSize]
  )

  // Runs once the groups have their first layout. A saved camera wins over
  // fitting.
  const initialize = React.useCallback(() => {
    const saved = loadCamera()

    if (saved) {
      setCamera(saved, { persist: false })
    } else {
      fitAll({ animate: false })
    }
  }, [fitAll, setCamera])

  React.useEffect(() => {
    const viewport = viewportRef.current

    if (!viewport) {
      return
    }

    const pointers = new Map<number, Point>()
    let baseline: { camera: Camera; pointers: Map<number, Point> } | null = null
    let gestureStart: Camera | null = null
    let spaceHeld = false
    let gestureScaleStart: { zoom: number } | null = null

    const localPoint = (event: { clientX: number; clientY: number }) => {
      const rect = viewport.getBoundingClientRect()
      return { x: event.clientX - rect.left, y: event.clientY - rect.top }
    }

    const rebaseline = () => {
      baseline =
        pointers.size > 0
          ? { camera: cameraRef.current, pointers: new Map(pointers) }
          : null
    }

    const endGestures = () => {
      for (const id of pointers.keys()) {
        if (viewport.hasPointerCapture(id)) {
          viewport.releasePointerCapture(id)
        }
      }

      const hadGesture = pointers.size > 0
      pointers.clear()
      baseline = null
      gestureStart = null
      viewport.removeAttribute("data-panning")

      if (hadGesture) {
        scheduleSave()
      }
    }

    const applyGesture = () => {
      if (!baseline) {
        return
      }

      const ids = [...pointers.keys()].filter((id) =>
        baseline!.pointers.has(id)
      )

      if (ids.length === 0) {
        return
      }

      if (ids.length === 1) {
        const now = pointers.get(ids[0])!
        const then = baseline.pointers.get(ids[0])!
        setCamera(
          {
            x: baseline.camera.x + now.x - then.x,
            y: baseline.camera.y + now.y - then.y,
            zoom: baseline.camera.zoom,
          },
          { persist: false }
        )
        return
      }

      // Pinch with the first two pointers.
      const [a, b] = ids
      const a0 = baseline.pointers.get(a)!
      const b0 = baseline.pointers.get(b)!
      const a1 = pointers.get(a)!
      const b1 = pointers.get(b)!
      const center0 = { x: (a0.x + b0.x) / 2, y: (a0.y + b0.y) / 2 }
      const center1 = { x: (a1.x + b1.x) / 2, y: (a1.y + b1.y) / 2 }
      const distance0 = Math.max(1, Math.hypot(a0.x - b0.x, a0.y - b0.y))
      const distance1 = Math.hypot(a1.x - b1.x, a1.y - b1.y)
      const zoomed = zoomAt(baseline.camera, distance1 / distance0, center0)

      setCamera(
        {
          x: zoomed.x + center1.x - center0.x,
          y: zoomed.y + center1.y - center0.y,
          zoom: zoomed.zoom,
        },
        { persist: false }
      )
    }

    const onPointerDown = (event: PointerEvent) => {
      if (isInTopLayer(event.target)) {
        return
      }

      const middle = event.button === 1
      const spacePan = spaceHeld && event.button === 0
      const surfacePan =
        event.button === 0 && isPanSurface(event.target, viewport)

      if (!middle && !spacePan && !surfacePan) {
        return
      }

      // Stops text selection and, for middle and Space drags over an
      // example, keeps the example from taking focus.
      event.preventDefault()
      stopAnimation()

      if (surfacePan && document.activeElement !== viewport) {
        viewport.focus({ preventScroll: true })
      }

      if (pointers.size === 0) {
        gestureStart = cameraRef.current
      }

      pointers.set(event.pointerId, localPoint(event))
      viewport.setPointerCapture(event.pointerId)
      viewport.setAttribute("data-panning", "")
      rebaseline()
    }

    const onPointerMove = (event: PointerEvent) => {
      if (!pointers.has(event.pointerId)) {
        return
      }

      pointers.set(event.pointerId, localPoint(event))
      applyGesture()
    }

    const onPointerEnd = (event: PointerEvent) => {
      if (!pointers.has(event.pointerId)) {
        return
      }

      pointers.delete(event.pointerId)

      if (viewport.hasPointerCapture(event.pointerId)) {
        viewport.releasePointerCapture(event.pointerId)
      }

      if (pointers.size === 0) {
        endGestures()
      } else {
        rebaseline()
      }
    }

    const onWheel = (event: WheelEvent) => {
      if (isInTopLayer(event.target)) {
        return
      }

      const delta = wheelDelta(event, viewport)

      // Pinch on a trackpad arrives as a wheel with the Control key.
      if (event.ctrlKey || event.metaKey) {
        event.preventDefault()
        stopAnimation()
        const factor = Math.exp(
          Math.max(-0.5, Math.min(0.5, -delta.y * WHEEL_ZOOM_SPEED))
        )
        setCamera(zoomAt(cameraRef.current, factor, localPoint(event)))
        return
      }

      if (canScrollNatively(event.target, viewport, delta.x, delta.y)) {
        return
      }

      event.preventDefault()
      stopAnimation()
      const camera = cameraRef.current
      setCamera({
        x: camera.x - delta.x,
        y: camera.y - delta.y,
        zoom: camera.zoom,
      })
    }

    // Safari sends trackpad pinches as gesture events.
    const onGestureStart = (event: Event) => {
      if (isInTopLayer(event.target)) {
        return
      }

      event.preventDefault()
      stopAnimation()
      gestureScaleStart = { zoom: cameraRef.current.zoom }
    }

    const onGestureChange = (event: Event) => {
      if (!gestureScaleStart) {
        return
      }

      event.preventDefault()
      const gesture = event as GestureEvent
      const camera = cameraRef.current
      const factor = (gestureScaleStart.zoom * gesture.scale) / camera.zoom
      setCamera(zoomAt(camera, factor, localPoint(gesture)))
    }

    const onGestureEnd = (event: Event) => {
      if (!gestureScaleStart) {
        return
      }

      event.preventDefault()
      gestureScaleStart = null
    }

    // Canvas shortcuts work only while the canvas shell itself has focus, so
    // every example keeps its own keys.
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.target !== viewport) {
        return
      }

      if (event.metaKey || event.ctrlKey || event.altKey) {
        return
      }

      const step = event.shiftKey ? KEY_PAN_STEP_LARGE : KEY_PAN_STEP
      const camera = cameraRef.current
      let handled = true

      switch (event.key) {
        case " ":
          spaceHeld = true
          viewport.setAttribute("data-space", "")
          break
        case "ArrowLeft":
          stopAnimation()
          setCamera({ ...camera, x: camera.x + step })
          break
        case "ArrowRight":
          stopAnimation()
          setCamera({ ...camera, x: camera.x - step })
          break
        case "ArrowUp":
          stopAnimation()
          setCamera({ ...camera, y: camera.y + step })
          break
        case "ArrowDown":
          stopAnimation()
          setCamera({ ...camera, y: camera.y - step })
          break
        case "+":
        case "=":
          zoomBy(KEY_ZOOM_STEP)
          break
        case "-":
        case "_":
          zoomBy(1 / KEY_ZOOM_STEP)
          break
        case "0":
          reset()
          break
        case "1":
          fitAll()
          break
        case "Escape":
          stopAnimation()

          if (gestureStart) {
            const start = gestureStart
            endGestures()
            setCamera(start)
          } else {
            handled = false
          }
          break
        default:
          handled = false
      }

      if (handled) {
        event.preventDefault()
      }
    }

    const onKeyUp = (event: KeyboardEvent) => {
      if (event.key === " ") {
        spaceHeld = false
        viewport.removeAttribute("data-space")
      }
    }

    const onFocusOut = (event: FocusEvent) => {
      if (event.target === viewport) {
        spaceHeld = false
        viewport.removeAttribute("data-space")
      }
    }

    // Brings keyboard focus into view when it moves to an example outside
    // the visible area.
    const onFocusIn = (event: FocusEvent) => {
      const target = event.target

      if (
        !(target instanceof Element) ||
        target === viewport ||
        isInTopLayer(target) ||
        pointers.size > 0
      ) {
        return
      }

      const view = viewport.getBoundingClientRect()
      const rect = target.getBoundingClientRect()
      let dx = 0
      let dy = 0

      if (rect.left < view.left + REVEAL_MARGIN) {
        dx = view.left + REVEAL_MARGIN - rect.left
      } else if (rect.right > view.right - REVEAL_MARGIN) {
        dx = Math.max(
          view.right - REVEAL_MARGIN - rect.right,
          view.left + REVEAL_MARGIN - rect.left
        )
      }

      if (rect.top < view.top + REVEAL_MARGIN) {
        dy = view.top + REVEAL_MARGIN - rect.top
      } else if (rect.bottom > view.bottom - REVEAL_MARGIN) {
        dy = Math.max(
          view.bottom - REVEAL_MARGIN - rect.bottom,
          view.top + REVEAL_MARGIN - rect.top
        )
      }

      if (dx !== 0 || dy !== 0) {
        const camera = cameraRef.current
        animateTo({ x: camera.x + dx, y: camera.y + dy, zoom: camera.zoom })
      }
    }

    // The viewport clips its content and never scrolls. If the browser
    // scrolls it anyway, put it back so only the camera moves the canvas.
    const onScroll = () => {
      if (viewport.scrollLeft !== 0 || viewport.scrollTop !== 0) {
        viewport.scrollLeft = 0
        viewport.scrollTop = 0
      }
    }

    const onWindowBlur = () => {
      endGestures()
      spaceHeld = false
      viewport.removeAttribute("data-space")
    }

    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        onWindowBlur()
        saveCamera(cameraRef.current)
      }
    }

    const onPageHide = () => {
      saveCamera(cameraRef.current)
    }

    const resizeObserver = new ResizeObserver(() => {
      setCamera(cameraRef.current, { persist: false })
    })

    viewport.addEventListener("pointerdown", onPointerDown, { capture: true })
    viewport.addEventListener("pointermove", onPointerMove)
    viewport.addEventListener("pointerup", onPointerEnd)
    viewport.addEventListener("pointercancel", onPointerEnd)
    viewport.addEventListener("lostpointercapture", onPointerEnd)
    viewport.addEventListener("wheel", onWheel, { passive: false })
    viewport.addEventListener("gesturestart", onGestureStart)
    viewport.addEventListener("gesturechange", onGestureChange)
    viewport.addEventListener("gestureend", onGestureEnd)
    viewport.addEventListener("keydown", onKeyDown)
    viewport.addEventListener("keyup", onKeyUp)
    viewport.addEventListener("focusin", onFocusIn)
    viewport.addEventListener("focusout", onFocusOut)
    viewport.addEventListener("scroll", onScroll)
    window.addEventListener("blur", onWindowBlur)
    window.addEventListener("pagehide", onPageHide)
    document.addEventListener("visibilitychange", onVisibilityChange)
    resizeObserver.observe(viewport)

    return () => {
      endGestures()
      viewport.removeEventListener("pointerdown", onPointerDown, {
        capture: true,
      })
      viewport.removeEventListener("pointermove", onPointerMove)
      viewport.removeEventListener("pointerup", onPointerEnd)
      viewport.removeEventListener("pointercancel", onPointerEnd)
      viewport.removeEventListener("lostpointercapture", onPointerEnd)
      viewport.removeEventListener("wheel", onWheel)
      viewport.removeEventListener("gesturestart", onGestureStart)
      viewport.removeEventListener("gesturechange", onGestureChange)
      viewport.removeEventListener("gestureend", onGestureEnd)
      viewport.removeEventListener("keydown", onKeyDown)
      viewport.removeEventListener("keyup", onKeyUp)
      viewport.removeEventListener("focusin", onFocusIn)
      viewport.removeEventListener("focusout", onFocusOut)
      viewport.removeEventListener("scroll", onScroll)
      window.removeEventListener("blur", onWindowBlur)
      window.removeEventListener("pagehide", onPageHide)
      document.removeEventListener("visibilitychange", onVisibilityChange)
      resizeObserver.disconnect()
    }
  }, [
    animateTo,
    fitAll,
    reset,
    scheduleSave,
    setCamera,
    stopAnimation,
    viewportRef,
    zoomBy,
  ])

  // Final cleanup: frames, timers, and one last save.
  React.useEffect(() => {
    return () => {
      cancelAnimationFrame(frameRef.current)
      animationRef.current?.stop()
      frameRef.current = 0
      animationRef.current = null

      if (saveTimerRef.current) {
        window.clearTimeout(saveTimerRef.current)
        saveCamera(cameraRef.current)
      }
    }
  }, [])

  return { initialize, fitAll, reset, zoomBy, moveToRect }
}
