import * as React from "react"
import { cn } from "@/lib/utils"

// Parts that frame the examples on the canvas. Elements marked
// `data-canvas-surface` are empty canvas space: a drag that starts on them
// pans the camera. Elements marked `data-canvas-preview` hold live
// components and keep every native gesture.

type CanvasGroupFrameProps = {
  id: string
  title: string
  children: React.ReactNode
}

function CanvasGroupFrame({ id, title, children }: CanvasGroupFrameProps) {
  const titleId = `group-${id}-title`

  return (
    <>
      <h2
        id={titleId}
        data-canvas-surface
        className="mb-2 text-sm font-medium text-muted-foreground"
      >
        {title}
      </h2>
      <div
        data-canvas-surface
        role="group"
        aria-labelledby={titleId}
        className="flex flex-col gap-14 rounded-2xl border border-dashed border-muted-foreground/25 p-12"
      >
        <GroupErrorBoundary title={title}>{children}</GroupErrorBoundary>
      </div>
    </>
  )
}

type ComparisonProps = {
  title: string
  // The number of equal-width slots in each row.
  columns: number
  children: React.ReactNode
}

function Comparison({ title, columns, children }: ComparisonProps) {
  return (
    <div data-canvas-surface className="flex flex-col gap-5">
      <h3
        data-canvas-surface
        className="text-xs font-medium text-muted-foreground"
      >
        {title}
      </h3>
      <div
        data-canvas-surface
        className="grid gap-x-12 gap-y-12"
        style={{
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        }}
      >
        {children}
      </div>
    </div>
  )
}

type SlotProps = {
  label: string
  // `center` centers the example. `stretch` gives it the full slot width.
  layout?: "center" | "stretch"
  className?: string
  children: React.ReactNode
}

function Slot({ label, layout = "center", className, children }: SlotProps) {
  return (
    <div data-canvas-surface className="flex min-w-0 flex-col gap-3">
      <div
        data-canvas-preview
        className={cn(
          "flex min-h-16 min-w-0 flex-1 flex-col",
          layout === "center"
            ? "items-center justify-center"
            : "items-stretch justify-center",
          className
        )}
      >
        {children}
      </div>
      <p
        data-canvas-surface
        className="text-center font-mono text-xs text-muted-foreground"
      >
        {label}
      </p>
    </div>
  )
}

type GroupErrorBoundaryProps = { title: string; children: React.ReactNode }
type GroupErrorBoundaryState = { error: Error | null }

// One failing example must not take down the whole canvas.
class GroupErrorBoundary extends React.Component<
  GroupErrorBoundaryProps,
  GroupErrorBoundaryState
> {
  state: GroupErrorBoundaryState = { error: null }

  static getDerivedStateFromError(error: Error): GroupErrorBoundaryState {
    return { error }
  }

  render() {
    if (this.state.error) {
      return (
        <p role="alert" className="text-sm text-destructive">
          The {this.props.title} examples failed to render:{" "}
          {this.state.error.message}
        </p>
      )
    }

    return this.props.children
  }
}

export { CanvasGroupFrame, Comparison, Slot }
