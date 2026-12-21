import * as React from "react"

import { PageSection } from "@/catalog/pages/page"
import { useMeasured } from "@/catalog/measure"
import { cn } from "@/lib/utils"

// One row per text style the components use. The numbers beside each
// sample are read from the rendered sample, and the typeface check asks
// the browser whether the first family in the stack actually loaded.

const styles = [
  {
    name: "text-5xl/[1.08] tracking-[-0.03em]",
    use: "Page title (text-4xl/[1.15] on phones)",
    className: "text-5xl/[1.08] tracking-[-0.03em]",
    sample: "Project settings",
  },
  {
    name: "text-2xl tracking-[-0.01em]",
    use: "Section heading",
    className: "text-2xl tracking-[-0.01em]",
    sample: "Environment variables",
  },
  {
    name: "text-base",
    use: "Card and dialog titles",
    className: "text-base",
    sample: "Delete this project?",
  },
  {
    name: "text-sm",
    use: "Body, controls, menus",
    className: "text-sm",
    sample: "Deployments run on every push to main.",
  },
  {
    name: "text-xs",
    use: "Badges, captions, field messages",
    className: "text-xs",
    sample: "Last deployed 4 minutes ago",
  },
  {
    name: "font-mono text-xs",
    use: "Code, keys, values",
    className: "font-mono text-xs",
    sample: "NEXT_PUBLIC_API_URL",
  },
] as const

const wrapping = [
  {
    name: "text-base, wrapped",
    className: "text-base text-balance",
    sample:
      "Move this project to another team without losing its deployments, domains or environment variables",
  },
  {
    name: "text-sm, wrapped",
    className: "text-sm text-pretty",
    sample:
      "Preview deployments are created for every branch you push. Each one gets its own URL, so reviewers can open the change before it reaches production. Production deployments run only from main, and roll back with one click if a check fails.",
  },
] as const

type Reading = {
  family: string
  loaded: boolean
  size: string
  lineHeight: string
  weight: string
  tracking: string
}

function readType(element: HTMLElement): Reading {
  const style = getComputedStyle(element)
  const family = style.fontFamily
    .split(",")[0]
    .trim()
    .replace(/^["']|["']$/g, "")
  return {
    family,
    loaded: document.fonts.check(
      `${style.fontWeight} ${style.fontSize} "${family}"`
    ),
    size: style.fontSize,
    lineHeight: style.lineHeight,
    weight: style.fontWeight,
    tracking: style.letterSpacing,
  }
}

export function TypographyPage() {
  return (
    <>
      <PageSection
        title="Styles"
        description="Body and controls are 13/20 and captions 11/16, all in one weight. Hierarchy comes from size and contrast, not from bold."
      >
        <div className="flex flex-col rounded-lg bg-card shadow-card">
          {styles.map((style) => (
            <TypeRow key={style.name} {...style} />
          ))}
        </div>
      </PageSection>
      <PageSection
        title="Wrapping"
        description="Line height only shows across several lines."
      >
        <div className="flex flex-col rounded-lg bg-card shadow-card">
          {wrapping.map((style) => (
            <TypeRow key={style.name} {...style} use="Wrapped" />
          ))}
        </div>
      </PageSection>
      <PageSection
        title="Numbers"
        description="Numbers in a column use tabular figures, so digits line up."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {(["proportional-nums", "tabular-nums"] as const).map((figures) => (
            <div key={figures} className="rounded-lg bg-card p-4 shadow-card">
              <p className="mb-3 font-mono text-xs text-muted-foreground">
                {figures}
              </p>
              <ul className={cn("flex flex-col items-end text-sm", figures)}>
                {["1,118 ms", "984 ms", "41,203 ms", "7,777 ms"].map(
                  (value) => (
                    <li key={value}>{value}</li>
                  )
                )}
              </ul>
            </div>
          ))}
        </div>
      </PageSection>
    </>
  )
}

function TypeRow({
  name,
  use,
  className,
  sample,
}: {
  name: string
  use: string
  className: string
  sample: string
}) {
  const [ref, reading] = useMeasured(readType)

  return (
    <div className="grid grid-cols-1 gap-3 border-b-[0.5px] p-5 last:border-b-0 md:grid-cols-[1fr_14rem] md:gap-8">
      <p
        ref={ref as React.RefObject<HTMLParagraphElement>}
        className={cn("max-w-prose", className)}
      >
        {sample}
      </p>
      <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 font-mono text-xs text-muted-foreground">
        <dt>class</dt>
        <dd className="text-foreground">{name}</dd>
        <dt>use</dt>
        <dd>{use}</dd>
        {reading && (
          <>
            <dt>font</dt>
            <dd className={cn(!reading.loaded && "text-destructive")}>
              {reading.family}
              {!reading.loaded && " (not loaded)"}
            </dd>
            <dt>size</dt>
            <dd>
              {reading.size} / {reading.lineHeight}
            </dd>
            <dt>weight</dt>
            <dd>{reading.weight}</dd>
            {reading.tracking !== "normal" && (
              <>
                <dt>tracking</dt>
                <dd>{reading.tracking}</dd>
              </>
            )}
          </>
        )}
      </dl>
    </div>
  )
}
