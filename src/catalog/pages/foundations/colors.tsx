import * as React from "react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { variants } from "@/catalog/variants"
import { PageSection } from "@/catalog/pages/page"
import {
  backgroundOf,
  contrastRatio,
  contrastTarget,
  textColorOf,
  toHex,
  toRgba,
  useMeasured,
} from "@/catalog/measure"
import { cn } from "@/lib/utils"

// Text roles, each on every surface it is used on. The surfaces are the
// theme's own classes; the card and the well inside it are the real Card,
// so the dark step-shift for controls inside a card applies here too.

const SENTENCE = "Deployments run on every push to main."

const textRoles = [
  { name: "foreground", className: "text-foreground" },
  { name: "muted-foreground", className: "text-muted-foreground" },
  { name: "destructive", className: "text-destructive" },
] as const

type SurfaceName =
  "background" | "card" | "muted in card" | "popover" | "accent in card"

const surfaces: {
  name: SurfaceName
  render: (child: React.ReactNode) => React.ReactNode
}[] = [
  {
    name: "background",
    render: (child) => <div className="bg-background p-3">{child}</div>,
  },
  {
    name: "card",
    render: (child) => (
      <Card className="rounded-none py-0 shadow-none">
        <div className="p-3">{child}</div>
      </Card>
    ),
  },
  {
    name: "muted in card",
    render: (child) => (
      <Card className="rounded-none p-2 shadow-none">
        <div className="rounded-md bg-muted p-2">{child}</div>
      </Card>
    ),
  },
  {
    name: "popover",
    render: (child) => (
      <div data-slot="popover-content" className="bg-popover p-3">
        {child}
      </div>
    ),
  },
  {
    name: "accent in card",
    render: (child) => (
      <Card className="rounded-none p-2 shadow-none">
        <div className="rounded-md bg-accent p-2">{child}</div>
      </Card>
    ),
  },
]

export function ColorsPage() {
  return (
    <>
      <PageSection
        title="Text on surfaces"
        description="Each text role on each surface it can sit on. The ratio is measured from the rendered text; anything under 4.5:1 is marked."
      >
        <div className="overflow-x-auto rounded-lg bg-card shadow-card">
          <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b-[0.5px]">
                <th scope="col" className="p-3 text-muted-foreground">
                  Role
                </th>
                {surfaces.map((surface) => (
                  <th
                    key={surface.name}
                    scope="col"
                    className="p-3 font-mono text-xs text-muted-foreground"
                  >
                    {surface.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {textRoles.map((role) => (
                <tr
                  key={role.name}
                  className="border-b-[0.5px] last:border-b-0"
                >
                  <th scope="row" className="p-3 align-top font-mono text-xs">
                    {role.name}
                  </th>
                  {surfaces.map((surface) => (
                    <td key={surface.name} className="p-0 align-top">
                      {surface.render(
                        <ContrastSample className={role.className}>
                          {SENTENCE}
                        </ContrastSample>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <th scope="row" className="p-3 align-top font-mono text-xs">
                  primary-foreground
                </th>
                <td colSpan={surfaces.length} className="p-0">
                  <div className="bg-primary p-3">
                    <ContrastSample className="text-primary-foreground">
                      {SENTENCE} On primary.
                    </ContrastSample>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </PageSection>

      <PageSection
        title="Surfaces, nested"
        description="The page ground, a raised card on it, and a well inside the card, as they nest in the product. Each value is read from the rendered surface."
      >
        <SurfaceReading
          className="rounded-lg bg-background p-6 shadow-card"
          name="background"
        >
          <Card className="px-6">
            <SurfaceReading name="card" />
            <SurfaceReading
              className="rounded-md bg-muted p-4"
              name="muted (well)"
            >
              <SurfaceReading
                className="rounded-md bg-accent p-3"
                name="accent (hover on a well)"
              />
            </SurfaceReading>
          </Card>
        </SurfaceReading>
      </PageSection>

      <PageSection
        title="Borders"
        description="The border token as a hairline on each surface."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {(["bg-background", "bg-card", "bg-muted"] as const).map(
            (surface) => (
              <div
                key={surface}
                className={cn("rounded-lg p-4 shadow-card", surface)}
              >
                <div className="border-b-[0.5px] pb-3 text-sm">Production</div>
                <div className="border-b pt-3 pb-3 text-sm">Preview</div>
                <p className="pt-3 font-mono text-xs text-muted-foreground">
                  {surface.replace("bg-", "")}: 0.5px, then 1px
                </p>
              </div>
            )
          )}
        </div>
      </PageSection>

      <PageSection
        title="Accent and status"
        description="Colour carries meaning only. These are the components that use it, measured as rendered."
      >
        <div className="flex flex-col gap-6 rounded-lg bg-card p-6 shadow-card">
          <div className="flex flex-wrap gap-x-6 gap-y-4">
            {variants.badge.variant.map((variant) => (
              <MeasuredComponent key={variant} label={`Badge ${variant}`}>
                <Badge variant={variant}>Ready</Badge>
              </MeasuredComponent>
            ))}
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-4">
            <MeasuredComponent label="Button default">
              <Button>Deploy</Button>
            </MeasuredComponent>
            <MeasuredComponent label="Button destructive">
              <Button variant="destructive">Delete project</Button>
            </MeasuredComponent>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {variants.alert.variant.map((variant) => (
              <MeasuredComponent
                key={variant}
                label={`Alert ${variant}`}
                target="[data-slot=alert-title]"
              >
                <Alert variant={variant}>
                  <AlertTitle>Build finished with warnings</AlertTitle>
                  <AlertDescription>
                    Two images are larger than 1 MB.
                  </AlertDescription>
                </Alert>
              </MeasuredComponent>
            ))}
          </div>
        </div>
      </PageSection>

      <PageSection
        title="Scales"
        description="The chart scale, the only colour scale with tokens. The 12-step grey that the roles point at exists only as values in index.css."
      >
        <div className="flex overflow-hidden rounded-lg shadow-card">
          {(
            [
              "bg-chart-1",
              "bg-chart-2",
              "bg-chart-3",
              "bg-chart-4",
              "bg-chart-5",
            ] as const
          ).map((step) => (
            <ScaleStep
              key={step}
              className={step}
              name={step.replace("bg-", "")}
            />
          ))}
        </div>
      </PageSection>
    </>
  )
}

function Ratio({
  ratio,
  target,
  className,
}: {
  ratio: number
  target: number
  className?: string
}) {
  const pass = ratio >= target
  return (
    <span
      className={cn("flex items-center gap-1.5 font-mono text-xs", className)}
    >
      <span className="tabular-nums">{ratio.toFixed(2)}:1</span>
      {!pass && (
        <Badge variant="destructive" aria-label={`Below ${target}:1`}>
          &lt; {target}
        </Badge>
      )}
    </span>
  )
}

function readContrast(element: HTMLElement) {
  return {
    ratio: contrastRatio(textColorOf(element), backgroundOf(element)),
    target: contrastTarget(element),
  }
}

function ContrastSample({
  className,
  children,
}: {
  className: string
  children: React.ReactNode
}) {
  const [ref, value] = useMeasured(readContrast)

  return (
    <div className="flex flex-col gap-2">
      <p
        ref={ref as React.RefObject<HTMLParagraphElement>}
        className={cn("text-sm", className)}
      >
        {children}
      </p>
      {/* In the sample's own colour, so it reads on any surface. */}
      {value && <Ratio {...value} className={className} />}
    </div>
  )
}

function MeasuredComponent({
  label,
  target,
  children,
}: {
  label: string
  // A selector for the element whose text to measure; the first child by
  // default.
  target?: string
  children: React.ReactNode
}) {
  const [ref, value] = useMeasured((wrapper) => {
    const element =
      (target ? wrapper.querySelector(target) : wrapper.firstElementChild) ??
      wrapper
    return readContrast(element as HTMLElement)
  })

  return (
    <div className="flex flex-col gap-2">
      <div ref={ref as React.RefObject<HTMLDivElement>}>{children}</div>
      <div className="flex items-center gap-2">
        <span className="font-mono text-xs text-muted-foreground">{label}</span>
        {value && <Ratio {...value} />}
      </div>
    </div>
  )
}

function SurfaceReading({
  name,
  className,
  children,
}: {
  name: string
  className?: string
  children?: React.ReactNode
}) {
  const [ref, value] = useMeasured((element) => toHex(backgroundOf(element)))

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={cn("flex flex-col gap-3", className)}
    >
      <p className="font-mono text-xs text-muted-foreground">
        {name}
        {value && <span className="text-foreground"> {value}</span>}
      </p>
      {children}
    </div>
  )
}

function ScaleStep({ name, className }: { name: string; className: string }) {
  const [ref, value] = useMeasured((element) =>
    toHex(toRgba(getComputedStyle(element).backgroundColor))
  )

  return (
    <div className="flex flex-1 flex-col">
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className={cn("h-16", className)}
      />
      <div className="flex flex-col gap-0.5 bg-card p-2 font-mono text-xs">
        <span>{name}</span>
        <span className="text-muted-foreground">{value}</span>
      </div>
    </div>
  )
}
