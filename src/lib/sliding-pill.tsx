"use client"

import * as React from "react"
import { motion, useReducedMotion } from "motion/react"
import { cn } from "cn"

import { pillSpring, reducedPillTween } from "@/lib/motion"

type Rect = { x: number; y: number; width: number; height: number }

// Measures the selected item inside a list, in layout pixels (offsetLeft,
// offsetWidth). These ignore CSS transforms on ancestors, so the pill lands
// correctly inside a scaled ancestor (like a catalog thumbnail), where screen
// measurements would not.
// It measures again when the selection attribute or any size changes.
function useSelectionRect(
  listRef: React.RefObject<HTMLElement | null>,
  selector: string,
  attributes: string[]
) {
  const [rect, setRect] = React.useState<Rect | null>(null)

  React.useLayoutEffect(() => {
    const list = listRef.current
    if (!list) return

    const measure = () => {
      const item = list.querySelector<HTMLElement>(selector)
      if (!item) {
        setRect(null)
        return
      }
      const next = {
        x: item.offsetLeft,
        y: item.offsetTop,
        width: item.offsetWidth,
        height: item.offsetHeight,
      }
      setRect((prev) =>
        prev &&
        prev.x === next.x &&
        prev.y === next.y &&
        prev.width === next.width &&
        prev.height === next.height
          ? prev
          : next
      )
    }

    measure()

    const mutations = new MutationObserver(measure)
    mutations.observe(list, {
      subtree: true,
      attributes: true,
      attributeFilter: attributes,
    })
    const sizes = new ResizeObserver(measure)
    sizes.observe(list)
    for (const child of Array.from(list.children)) sizes.observe(child)

    return () => {
      mutations.disconnect()
      sizes.disconnect()
    }
    // attributes is a constant list at each call site.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listRef, selector])

  return rect
}

type SlidingPillProps = {
  rect: Rect | null
  // "fill": covers the item (segmented pill). "underline-x" and
  // "underline-y": a 2px bar under or beside the item (line tabs).
  shape?: "fill" | "underline-x" | "underline-y"
  className?: string
}

// The one shared selection marker of a segmented control. It springs between
// items ({ bounce: 0.12, duration: 0.4 }), snaps on first placement, and
// marks the choice only: hover never moves it. Reduced motion: a 150ms tween.
function SlidingPill({ rect, shape = "fill", className }: SlidingPillProps) {
  const reduceMotion = useReducedMotion()

  if (!rect) return null

  const target =
    shape === "underline-x"
      ? { x: rect.x, y: rect.y + rect.height + 3, width: rect.width, height: 2 }
      : shape === "underline-y"
        ? { x: rect.x + rect.width + 2, y: rect.y, width: 2, height: rect.height }
        : rect

  return (
    <motion.span
      aria-hidden
      data-slot="sliding-pill"
      initial={false}
      animate={target}
      transition={reduceMotion ? reducedPillTween : pillSpring}
      className={cn(
        "pointer-events-none absolute top-0 left-0 -z-10",
        className
      )}
    />
  )
}

export { SlidingPill, useSelectionRect, type Rect }
