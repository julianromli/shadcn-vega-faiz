import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  CenterFocusIcon,
  FitToScreenIcon,
  MinusSignIcon,
  Moon02Icon,
  PlusSignIcon,
  Sun03Icon,
} from "@hugeicons/core-free-icons"

import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import type { Rect } from "@/components/canvas/camera"
import { CanvasGroupFrame } from "@/components/canvas/group"
import {
  boundsOf,
  placeGroups,
  planColumns,
  spanWidth,
  type ColumnPlan,
  type GroupSpan,
} from "@/components/canvas/layout"
import { useCanvasCamera } from "@/components/canvas/use-canvas-camera"

export type CanvasGroupDef = {
  id: string
  title: string
  span: GroupSpan
  Content: React.ComponentType
}

const GROUP_HASH_PREFIX = "#group-"
const STATUS_DURATION = 4000

type ComponentCanvasProps = {
  groups: readonly CanvasGroupDef[]
}

function ComponentCanvas({ groups }: ComponentCanvasProps) {
  const viewportRef = React.useRef<HTMLDivElement>(null)
  const worldRef = React.useRef<HTMLDivElement>(null)
  const zoomLabelRef = React.useRef<HTMLSpanElement>(null)
  const contentBoundsRef = React.useRef<Rect | null>(null)

  // Measured group heights, by group id. Each group's width comes from its
  // span, so only its height needs measuring.
  const heightsRef = React.useRef(new Map<string, number>())
  // The column plan is chosen once and then kept, so groups never jump to
  // another column. Later height changes only move groups down or up.
  const startsRef = React.useRef<ColumnPlan | null>(null)
  const [heights, setHeights] = React.useState<ReadonlyMap<string, number>>(
    () => new Map()
  )
  const [starts, setStarts] = React.useState<ColumnPlan | null>(null)

  const camera = useCanvasCamera({
    viewportRef,
    worldRef,
    zoomLabelRef,
    contentBoundsRef,
  })

  const groupsRef = React.useRef(groups)
  const observerRef = React.useRef<ResizeObserver | null>(null)
  const elementsRef = React.useRef(new Map<Element, string>())

  React.useLayoutEffect(() => {
    groupsRef.current = groups
  }, [groups])

  // One observer for every group. Height changes are applied once per
  // animation frame.
  React.useEffect(() => {
    let frame = 0
    const elements = elementsRef.current

    const flush = () => {
      frame = 0
      const all = groupsRef.current
      setHeights(new Map(heightsRef.current))

      if (
        !startsRef.current &&
        all.every((group) => heightsRef.current.has(group.id))
      ) {
        const viewport = viewportRef.current
        startsRef.current = planColumns(
          all.map((group) => group.span),
          all.map((group) => heightsRef.current.get(group.id)!),
          viewport ? viewport.clientWidth / viewport.clientHeight : 1.6
        )
        setStarts(startsRef.current)
      }
    }

    const observer = new ResizeObserver((entries) => {
      let changed = false

      for (const entry of entries) {
        const id = elements.get(entry.target)
        const height =
          entry.borderBoxSize?.[0]?.blockSize ?? entry.contentRect.height

        // An element with no height has not rendered yet. It does not
        // reflect its real size, so it is left out until it has one.
        if (!id || height <= 0) {
          continue
        }

        if (heightsRef.current.get(id) !== height) {
          heightsRef.current.set(id, height)
          changed = true
        }
      }

      if (changed && !frame) {
        frame = requestAnimationFrame(flush)
      }
    })

    observerRef.current = observer

    for (const element of elements.keys()) {
      observer.observe(element)
    }

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      observerRef.current = null
    }
  }, [])

  const observeGroup = React.useCallback((id: string, element: HTMLElement) => {
    elementsRef.current.set(element, id)
    observerRef.current?.observe(element)

    return () => {
      elementsRef.current.delete(element)
      observerRef.current?.unobserve(element)
    }
  }, [])

  const rects = React.useMemo(() => {
    if (!starts) {
      return null
    }

    return placeGroups(
      groups.map((group) => group.span),
      starts,
      groups.map((group) => heights.get(group.id) ?? 0)
    )
  }, [groups, heights, starts])

  const rectById = React.useMemo(() => {
    const map = new Map<string, Rect>()
    rects?.forEach((rect, index) => map.set(groups[index].id, rect))
    return map
  }, [groups, rects])

  React.useLayoutEffect(() => {
    contentBoundsRef.current = rects ? boundsOf(rects) : null
  }, [rects])

  // Fits the view once the first layout has settled: fonts loaded and two
  // frames without changes.
  const ready = rects !== null
  const initializedRef = React.useRef(false)
  const { initialize } = camera

  React.useEffect(() => {
    if (!ready || initializedRef.current) {
      return
    }

    let cancelled = false
    let frame = 0

    document.fonts.ready.then(() => {
      if (cancelled) {
        return
      }

      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          if (!cancelled) {
            initializedRef.current = true
            initialize()
          }
        })
      })
    })

    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
    }
  }, [initialize, ready])

  // Link handling for the examples, popups included, because popups render
  // in place inside the canvas. A link to a group moves the camera there.
  // Every other link is blocked so nothing leaves the canvas.
  const [status, setStatus] = React.useState("")

  React.useEffect(() => {
    if (!status) {
      return
    }

    const timer = window.setTimeout(() => setStatus(""), STATUS_DURATION)
    return () => window.clearTimeout(timer)
  }, [status])

  const handleLinkActivation = React.useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      const target = event.target

      if (!(target instanceof Element)) {
        return
      }

      const link = target.closest("a[href]")

      if (!(link instanceof HTMLAnchorElement)) {
        return
      }

      event.preventDefault()
      const href = link.getAttribute("href") ?? ""

      if (href.startsWith(GROUP_HASH_PREFIX)) {
        const rect = rectById.get(href.slice(GROUP_HASH_PREFIX.length))

        if (rect) {
          camera.moveToRect(rect)
          return
        }
      }

      if (href !== "#") {
        setStatus(`The canvas blocked a link to ${href}.`)
      }
    },
    [camera, rectById]
  )

  return (
    <div
      className="fixed inset-0 overflow-clip bg-background text-foreground"
      onClick={handleLinkActivation}
      onAuxClick={handleLinkActivation}
    >
      <CanvasControls
        zoomLabelRef={zoomLabelRef}
        status={status}
        onZoomIn={() => camera.zoomBy(1.25)}
        onZoomOut={() => camera.zoomBy(1 / 1.25)}
        onFit={() => camera.fitAll()}
        onReset={camera.reset}
      />
      <div
        ref={viewportRef}
        tabIndex={0}
        role="region"
        aria-label="Component canvas"
        aria-roledescription="canvas"
        aria-keyshortcuts="ArrowUp ArrowDown ArrowLeft ArrowRight + - 0 1 Space"
        aria-description="Arrow keys move the view, plus and minus zoom, 1 fits all groups, 0 resets the view. Hold Space and drag to pan."
        className="absolute inset-0 overflow-clip outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset data-panning:cursor-grabbing data-space:cursor-grab"
      >
        <div
          data-canvas-background
          aria-hidden="true"
          className="absolute inset-0 cursor-grab touch-none in-data-panning:cursor-grabbing"
        />
        {/* Anchored popups (menus, selects, popovers, tooltips) open in
            the browser's top layer, so the world's scale does not reach
            them. Scale each one by the canvas zoom from its anchor point,
            so it matches the trigger at any zoom. Only anchored popups
            carry both data-side and data-align; dialogs and sheets are
            page-level and stay at 100%. Components animate with the
            separate `scale` property, so this transform adds to it.
            The SDK measures --anchor-width on screen, where the trigger
            is already scaled, so menus and listboxes divide it by the
            zoom to stay as wide as their trigger.
            affectUI pickers (date, time, color) place their panel in the
            top layer too. Their open keyframes animate `transform`, so they
            scale with the separate `scale` property from the corner they
            attach to. The time list takes its inline width from the
            trigger's screen width (already scaled), so inside the canvas
            its content sets the width instead. The panels are found by
            [popover] inside each picker's root class, because `_` means a
            space in Tailwind's arbitrary variants. affectUI injects its CSS
            outside the cascade layers, so a rule that must override one of
            its properties is marked important (!). */}
        <div
          ref={worldRef}
          className="pointer-events-none absolute top-0 left-0 origin-top-left [&_[popover][data-side][data-align]:not([class*=ui-])]:[transform:scale(var(--canvas-zoom,1))] [&_[popover][data-side][data-align]:not([class*=ui-])]:origin-(--transform-origin) [&_[popover][data-side][data-align]:is([role=menu],[role=listbox])]:min-w-[calc(var(--anchor-width)/var(--canvas-zoom,1))] [&_:is(.ui-dpkc,.ui-tpkc,.ui-clpc)_[popover]]:[scale:var(--canvas-zoom,1)] [&_.ui-tpkc_[popover]]:origin-top-left! [&_.ui-tpkc_[popover][data-up]]:origin-bottom-left! [&_.ui-tpkc_[popover]]:w-max! [&_.ui-tpkc_[popover]]:min-w-32"
        >
          {groups.map((group) => {
            const rect = rectById.get(group.id)

            return (
              <GroupSection
                key={group.id}
                group={group}
                left={rect?.x ?? null}
                top={rect?.y ?? null}
                observe={observeGroup}
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}

type GroupSectionProps = {
  group: CanvasGroupDef
  // Null until the first layout. The group renders hidden until then, at
  // its real width, so it can be measured.
  left: number | null
  top: number | null
  observe: (id: string, element: HTMLElement) => () => void
}

// Memoized, so camera status changes and other groups moving do not
// re-render the examples inside.
const GroupSection = React.memo(function GroupSection({
  group,
  left,
  top,
  observe,
}: GroupSectionProps) {
  const { id } = group
  const ref = React.useCallback(
    (element: HTMLElement | null) =>
      element ? observe(id, element) : undefined,
    [id, observe]
  )
  const placed = left !== null && top !== null

  return (
    <section
      id={`group-${id}`}
      ref={ref}
      data-canvas-surface
      className="pointer-events-auto absolute"
      style={{
        left: left ?? 0,
        top: top ?? 0,
        width: spanWidth(group.span),
        visibility: placed ? undefined : "hidden",
      }}
    >
      <CanvasGroupFrame id={id} title={group.title}>
        <group.Content />
      </CanvasGroupFrame>
    </section>
  )
})

type CanvasControlsProps = {
  zoomLabelRef: React.RefObject<HTMLSpanElement | null>
  status: string
  onZoomIn: () => void
  onZoomOut: () => void
  onFit: () => void
  onReset: () => void
}

// Screen-space controls. They come first in the tab order and stay in place
// whatever the camera does, so the view can always be brought back.
function CanvasControls({
  zoomLabelRef,
  status,
  onZoomIn,
  onZoomOut,
  onFit,
  onReset,
}: CanvasControlsProps) {
  const { setTheme } = useTheme()
  const [isDark, setIsDark] = React.useState(() =>
    document.documentElement.classList.contains("dark")
  )

  // Follows the theme class that ThemeProvider sets, including changes from
  // its own "d" shortcut and from the system setting.
  React.useEffect(() => {
    const root = document.documentElement
    const observer = new MutationObserver(() => {
      setIsDark(root.classList.contains("dark"))
    })
    observer.observe(root, { attributes: true, attributeFilter: ["class"] })
    return () => observer.disconnect()
  }, [])

  return (
    <div className="pointer-events-none absolute right-4 bottom-4 z-10 flex flex-col items-end gap-2">
      <p
        role="status"
        className="max-w-80 rounded-lg bg-popover px-3 py-2 text-xs text-popover-foreground shadow-menu empty:hidden"
      >
        {status}
      </p>
      <div
        role="toolbar"
        aria-label="Canvas view"
        className="pointer-events-auto flex items-center gap-1 rounded-lg bg-popover p-1 text-popover-foreground shadow-menu"
      >
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Zoom out"
          title="Zoom out (-)"
          onClick={onZoomOut}
        >
          <HugeiconsIcon icon={MinusSignIcon} strokeWidth={2} />
        </Button>
        <span
          ref={zoomLabelRef}
          aria-label="Zoom level"
          className="w-12 text-center text-xs text-muted-foreground tabular-nums"
        >
          100%
        </span>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Zoom in"
          title="Zoom in (+)"
          onClick={onZoomIn}
        >
          <HugeiconsIcon icon={PlusSignIcon} strokeWidth={2} />
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Fit all groups"
          title="Fit all groups (1)"
          onClick={onFit}
        >
          <HugeiconsIcon icon={FitToScreenIcon} strokeWidth={2} />
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Reset view"
          title="Reset view (0)"
          onClick={onReset}
        >
          <HugeiconsIcon icon={CenterFocusIcon} strokeWidth={2} />
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={isDark ? "Use light theme" : "Use dark theme"}
          title={isDark ? "Use light theme" : "Use dark theme"}
          onClick={() => setTheme(isDark ? "light" : "dark")}
        >
          <HugeiconsIcon
            icon={isDark ? Sun03Icon : Moon02Icon}
            strokeWidth={2}
          />
        </Button>
      </div>
    </div>
  )
}

export { ComponentCanvas }
