import * as React from "react"
import { PageSection, toId } from "@/catalog/pages/page"
import { cn } from "@/lib/utils"

// Parts that frame the examples on a component page. Each `Comparison` is
// one band of the page: a heading, then one preview panel that holds the
// live examples side by side. Each `Slot` is one example with the prop that
// makes it, written under it.

type ComparisonProps = {
  title: string
  // The most slots in one row. Narrow panels show fewer per row, down to
  // one, so no slot gets narrower than `minSlotWidth`.
  columns: number
  minSlotWidth?: number
  children: React.ReactNode
}

const SLOT_GAP = "2.5rem"

function Comparison({
  title,
  columns,
  minSlotWidth = 160,
  children,
}: ComparisonProps) {
  const id = toId(title)

  return (
    <PageSection
      id={id}
      title={
        <a
          href={`#section-${id}`}
          className="rounded-sm outline-offset-2 focus-visible:outline-2"
        >
          {title}
        </a>
      }
    >
      <div className="rounded-lg bg-card p-8 shadow-card max-sm:p-5">
        <ExampleErrorBoundary title={title}>
          <div
            className="grid"
            style={{
              gap: SLOT_GAP,
              // At most `columns` per row; each slot at least minSlotWidth,
              // or the full width when the panel is narrower than that.
              gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, max(${minSlotWidth}px, (100% - ${columns - 1} * ${SLOT_GAP}) / ${columns})), 1fr))`,
            }}
          >
            {children}
          </div>
        </ExampleErrorBoundary>
      </div>
    </PageSection>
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
    <div className="flex min-w-0 flex-col gap-3">
      <div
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
      <p className="text-center font-mono text-xs break-words text-muted-foreground">
        {label}
      </p>
    </div>
  )
}

type ExampleErrorBoundaryProps = { title: string; children: React.ReactNode }
type ExampleErrorBoundaryState = { error: Error | null }

// One failing example must not take down the whole page.
class ExampleErrorBoundary extends React.Component<
  ExampleErrorBoundaryProps,
  ExampleErrorBoundaryState
> {
  state: ExampleErrorBoundaryState = { error: null }

  static getDerivedStateFromError(error: Error): ExampleErrorBoundaryState {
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

export { Comparison, ExampleErrorBoundary, Slot }
