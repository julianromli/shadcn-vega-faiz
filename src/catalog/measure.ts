import * as React from "react"

// Reads values from rendered elements, so the foundation pages never type a
// value next to a token: a hex, a ratio or a size shown on a page is
// measured from the element that uses it.

export type Rgba = [number, number, number, number]

let context: CanvasRenderingContext2D | null = null

// Any CSS colour (hex, rgb(), oklch(), color-mix()…) to sRGB bytes, through
// a 1×1 canvas, which accepts every format the browser does.
export function toRgba(color: string): Rgba {
  if (!context) {
    const canvas = document.createElement("canvas")
    canvas.width = 1
    canvas.height = 1
    context = canvas.getContext("2d", { willReadFrequently: true })
  }
  if (!context) return [0, 0, 0, 0]
  context.clearRect(0, 0, 1, 1)
  context.fillStyle = "rgb(0 0 0 / 0)"
  context.fillStyle = color
  context.fillRect(0, 0, 1, 1)
  const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data
  return [r, g, b, a / 255]
}

function over(top: Rgba, bottom: Rgba): Rgba {
  const a = top[3] + bottom[3] * (1 - top[3])
  if (a === 0) return [0, 0, 0, 0]
  const mix = (i: number) =>
    (top[i] * top[3] + bottom[i] * bottom[3] * (1 - top[3])) / a
  return [mix(0), mix(1), mix(2), a]
}

// The colour behind an element: its own background and every translucent
// one above it, composited down to the first opaque ancestor.
export function backgroundOf(element: Element): Rgba {
  const layers: Rgba[] = []
  let node: Element | null = element
  while (node) {
    const color = toRgba(getComputedStyle(node).backgroundColor)
    if (color[3] > 0) layers.push(color)
    if (color[3] >= 1) break
    node = node.parentElement
  }
  let result: Rgba = [255, 255, 255, 1]
  for (let i = layers.length - 1; i >= 0; i--) result = over(layers[i], result)
  return result
}

export function textColorOf(element: Element): Rgba {
  return over(toRgba(getComputedStyle(element).color), backgroundOf(element))
}

function luminance([r, g, b]: Rgba) {
  const channel = (value: number) => {
    const c = value / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
}

export function contrastRatio(a: Rgba, b: Rgba) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

export function toHex([r, g, b, a]: Rgba) {
  const hex = [r, g, b]
    .map((value) => Math.round(value).toString(16).padStart(2, "0"))
    .join("")
  return a < 1 ? `#${hex} / ${Math.round(a * 100)}%` : `#${hex}`
}

// Large text gets the lower bar: from 24px, or 18.66px bold.
export function contrastTarget(element: Element) {
  const style = getComputedStyle(element)
  const size = parseFloat(style.fontSize)
  const bold = parseInt(style.fontWeight, 10) >= 700
  return size >= 24 || (bold && size >= 18.66) ? 3 : 4.5
}

// Changes whenever the theme class on <html> changes, so measurements run
// again in the new theme.
export function useIsDark() {
  return React.useSyncExternalStore(
    (onChange) => {
      const observer = new MutationObserver(onChange)
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
      })
      return () => observer.disconnect()
    },
    () => document.documentElement.classList.contains("dark")
  )
}

// Runs `read` on the element after every render in which the theme may
// have changed, and once fonts have loaded.
export function useMeasured<T>(
  read: (element: HTMLElement) => T
): [React.RefObject<HTMLElement | null>, T | null] {
  const ref = React.useRef<HTMLElement | null>(null)
  const isDark = useIsDark()
  const [value, setValue] = React.useState<T | null>(null)
  const readRef = React.useRef(read)
  React.useLayoutEffect(() => {
    readRef.current = read
  })

  React.useLayoutEffect(() => {
    let cancelled = false
    const run = () => {
      if (!cancelled && ref.current) setValue(readRef.current(ref.current))
    }
    // Wait a frame: theme switches pause transitions for two frames.
    const frame = requestAnimationFrame(() => requestAnimationFrame(run))
    void document.fonts.ready.then(run)
    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
    }
  }, [isDark])

  return [ref, value]
}
