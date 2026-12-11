// Group layout for the component canvas. Groups sit in a grid of equal
// columns. A group spans one or more columns, and its height comes from
// measuring the rendered group. Groups cannot be dragged.

import type { Rect } from "@/components/canvas/camera"

// The canvas tries each column count in this range once, after the first
// measurement, and keeps the one whose bounds best match the viewport shape.
const MIN_COLUMNS = 6
const MAX_COLUMNS = 24
export const COLUMN_WIDTH = 480
export const COLUMN_GAP = 128
export const ROW_GAP = 128

export type GroupSpan = 1 | 2 | 3 | 4

export function spanWidth(span: GroupSpan) {
  return span * COLUMN_WIDTH + (span - 1) * COLUMN_GAP
}

function columnX(column: number) {
  return column * (COLUMN_WIDTH + COLUMN_GAP)
}

function stackTop(bottoms: number[], start: number, span: number) {
  let top = 0

  for (let column = start; column < start + span; column++) {
    top = Math.max(top, bottoms[column])
  }

  return top
}

// Chooses the first column of each group, in order, so that each group goes
// where it can sit highest. This runs once, after the first measurement, so
// groups never jump to another column later.
function assignColumns(
  spans: GroupSpan[],
  heights: number[],
  columnCount: number
) {
  const bottoms = new Array<number>(columnCount).fill(0)

  return spans.map((span, index) => {
    let bestStart = 0
    let bestTop = Number.POSITIVE_INFINITY

    for (let start = 0; start + span <= columnCount; start++) {
      const top = stackTop(bottoms, start, span)

      if (top < bestTop) {
        bestTop = top
        bestStart = start
      }
    }

    for (let column = bestStart; column < bestStart + span; column++) {
      bottoms[column] = bestTop + heights[index] + ROW_GAP
    }

    return bestStart
  })
}

// Places each group below the groups before it in its columns. When a group
// grows, only the groups below it move down, so groups never overlap.
export type ColumnPlan = { columnCount: number; starts: number[] }

// Chooses the column count and each group's first column. `targetAspect` is
// width divided by height, usually the viewport's.
export function planColumns(
  spans: GroupSpan[],
  heights: number[],
  targetAspect: number
): ColumnPlan {
  const target =
    Number.isFinite(targetAspect) && targetAspect > 0 ? targetAspect : 1.6
  const widest = Math.max(1, ...spans)
  let best: ColumnPlan | null = null
  let bestScore = Number.POSITIVE_INFINITY

  for (
    let columnCount = Math.max(MIN_COLUMNS, widest);
    columnCount <= MAX_COLUMNS;
    columnCount++
  ) {
    const starts = assignColumns(spans, heights, columnCount)
    const bounds = boundsOf(
      placeGroups(spans, { columnCount, starts }, heights)
    )

    if (!bounds || bounds.height <= 0) {
      continue
    }

    const score = Math.abs(Math.log(bounds.width / bounds.height / target))

    if (score < bestScore) {
      bestScore = score
      best = { columnCount, starts }
    }
  }

  return best ?? { columnCount: widest, starts: spans.map(() => 0) }
}

export function placeGroups(
  spans: GroupSpan[],
  { columnCount, starts }: ColumnPlan,
  heights: number[]
): Rect[] {
  const bottoms = new Array<number>(columnCount).fill(0)

  return spans.map((span, index) => {
    const start = starts[index]
    const top = stackTop(bottoms, start, span)

    for (let column = start; column < start + span; column++) {
      bottoms[column] = top + heights[index] + ROW_GAP
    }

    return {
      x: columnX(start),
      y: top,
      width: spanWidth(span),
      height: heights[index],
    }
  })
}

export function boundsOf(rects: Rect[]): Rect | null {
  if (rects.length === 0) {
    return null
  }

  let left = Number.POSITIVE_INFINITY
  let top = Number.POSITIVE_INFINITY
  let right = Number.NEGATIVE_INFINITY
  let bottom = Number.NEGATIVE_INFINITY

  for (const rect of rects) {
    left = Math.min(left, rect.x)
    top = Math.min(top, rect.y)
    right = Math.max(right, rect.x + rect.width)
    bottom = Math.max(bottom, rect.y + rect.height)
  }

  return { x: left, y: top, width: right - left, height: bottom - top }
}
