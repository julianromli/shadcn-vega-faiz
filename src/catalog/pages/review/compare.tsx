import * as React from "react"

import { Badge } from "@/components/ui/badge"
import { ExampleErrorBoundary } from "@/catalog/frame"
import { PageSection } from "@/catalog/pages/page"
import { cn } from "@/lib/utils"

// A before/after comparison for a review page. Every panel renders the real
// components. A proposal is applied as CSS scoped to its own panel (`&`
// stands for the panel), so nothing outside the panel, and nothing in the
// system's source, changes.

export type Variant = {
  label: string
  note?: string
  // Scoped CSS. `&` is replaced by the panel's own selector.
  css?: string
  children: React.ReactNode
}

type CompareProps = {
  id: string
  title: string
  kind: "fix" | "decision" | "applied"
  where: string
  rule: string
  variants: Variant[]
}

export function Compare({
  id,
  title,
  kind,
  where,
  rule,
  variants,
}: CompareProps) {
  return (
    <PageSection id={id} title={title}>
      <div className="-mt-2 flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {kind === "fix" && <Badge variant="secondary">Fix</Badge>}
          {kind === "decision" && <Badge variant="warning">Your call</Badge>}
          {kind === "applied" && <Badge variant="success">Applied</Badge>}
          <span className="font-mono text-xs text-muted-foreground">
            {where}
          </span>
        </div>
        <p className="max-w-[65ch] text-sm text-pretty text-muted-foreground">
          {rule}
        </p>
      </div>
      <div
        className={cn(
          "grid grid-cols-1 gap-4",
          variants.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3"
        )}
      >
        {variants.map((variant, index) => (
          <Panel key={variant.label} id={`${id}-${index}`} {...variant} />
        ))}
      </div>
    </PageSection>
  )
}

function Panel({ id, label, note, css, children }: Variant & { id: string }) {
  const scope = `cmp-${id}`

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <div className="flex flex-col gap-0.5">
        <span className="text-sm">{label}</span>
        {note && (
          <span className="text-xs text-pretty text-muted-foreground">
            {note}
          </span>
        )}
      </div>
      {css && <style>{css.replaceAll("&", `.${scope}`)}</style>}
      <div
        className={cn(
          scope,
          "flex min-h-32 flex-1 flex-col justify-center gap-5 overflow-hidden rounded-lg bg-card p-6 shadow-card"
        )}
      >
        <ExampleErrorBoundary title={label}>{children}</ExampleErrorBoundary>
      </div>
    </div>
  )
}
