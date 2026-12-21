import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { TextField } from "@/components/ui/text-field"
import { PageSection } from "@/catalog/pages/page"
import { useMeasured } from "@/catalog/measure"
import { cn } from "@/lib/utils"

const radii = [
  { name: "rounded-sm", className: "rounded-sm" },
  { name: "rounded-md", use: "Controls", className: "rounded-md" },
  { name: "rounded-lg", use: "Cards, overlays", className: "rounded-lg" },
  { name: "rounded-xl", className: "rounded-xl" },
  { name: "rounded-full", use: "Badges, avatars", className: "rounded-full" },
] as const

const shadows = [
  {
    name: "shadow-button",
    use: "Outline and secondary buttons",
    surface: "bg-secondary",
  },
  { name: "shadow-primary", use: "The primary button", surface: "bg-primary" },
  { name: "shadow-badge", use: "Badges", surface: "bg-card" },
  { name: "shadow-table", use: "Tables", surface: "bg-card" },
  { name: "shadow-card", use: "Cards", surface: "bg-card" },
  {
    name: "shadow-menu",
    use: "Menus, popovers, selects",
    surface: "bg-popover",
  },
  { name: "shadow-modal", use: "Dialogs, sheets", surface: "bg-popover" },
] as const

const shadowClass = {
  "shadow-button": "shadow-button",
  "shadow-primary": "shadow-primary",
  "shadow-badge": "shadow-badge",
  "shadow-table": "shadow-table",
  "shadow-card": "shadow-card",
  "shadow-menu": "shadow-menu",
  "shadow-modal": "shadow-modal",
} as const

export function ShapePage() {
  return (
    <>
      <PageSection
        title="Radii"
        description="The same box at each radius. The value under each one is read from the box."
      >
        <div className="grid grid-cols-2 gap-6 rounded-lg bg-card p-6 shadow-card sm:grid-cols-5">
          {radii.map((radius) => (
            <RadiusBox key={radius.name} {...radius} />
          ))}
        </div>
      </PageSection>

      <PageSection
        title="Nesting"
        description="A field and a button inside a card, as a form sits in the product. Where the padding is smaller than the outer radius, the inner radius should be the outer one minus the padding."
      >
        <NestingReading />
      </PageSection>

      <PageSection
        title="Shadows"
        description="Each shadow on the surface it is used on, from the lowest to the highest. In dark mode every edge becomes one solid 0.5px outline."
      >
        <div className="grid grid-cols-2 gap-8 rounded-lg bg-background p-8 sm:grid-cols-4 lg:grid-cols-7">
          {shadows.map((shadow) => (
            <div key={shadow.name} className="flex flex-col gap-3">
              <div
                className={cn(
                  "h-16 rounded-lg",
                  shadow.surface,
                  shadowClass[shadow.name]
                )}
              />
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-xs">{shadow.name}</span>
                <span className="text-xs text-muted-foreground">
                  {shadow.use}
                </span>
              </div>
            </div>
          ))}
        </div>
      </PageSection>
    </>
  )
}

function RadiusBox({
  name,
  className,
  ...rest
}: {
  name: string
  className: string
  use?: string
}) {
  const [ref, value] = useMeasured((element) => {
    const radius = getComputedStyle(element).borderTopLeftRadius
    // rounded-full is an infinite radius; the browser reports a huge number.
    return parseFloat(radius) > 9999 ? "infinite (pill)" : radius
  })

  return (
    <div className="flex flex-col gap-3">
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className={cn("aspect-square w-full bg-muted", className)}
      />
      <div className="flex flex-col gap-0.5 font-mono text-xs">
        <span>{name}</span>
        <span className="text-muted-foreground">{value}</span>
        {"use" in rest && rest.use && (
          <span className="font-sans text-muted-foreground">{rest.use}</span>
        )}
      </div>
    </div>
  )
}

type NestingValues = {
  card: string
  cardPadding: string
  field: string
  fieldHeight: string
  button: string
  buttonHeight: string
}

function NestingReading() {
  const [ref, value] = useMeasured<NestingValues | null>((wrapper) => {
    const card = wrapper.querySelector<HTMLElement>("[data-slot=card]")
    const content = wrapper.querySelector<HTMLElement>(
      "[data-slot=card-content]"
    )
    // The field's visible box is TextField's own wrapper around the input.
    const fieldBox = wrapper.querySelector<HTMLElement>(".ui-tfc__box")
    const button = wrapper.querySelector<HTMLElement>("[data-row] > button")
    if (!card || !content || !fieldBox || !button) return null
    const box = (element: HTMLElement) => getComputedStyle(element)
    return {
      card: box(card).borderTopLeftRadius,
      cardPadding: box(content).paddingLeft,
      field: box(fieldBox).borderTopLeftRadius,
      fieldHeight: `${fieldBox.getBoundingClientRect().height}px`,
      button: box(button).borderTopLeftRadius,
      buttonHeight: `${button.getBoundingClientRect().height}px`,
    }
  })

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_16rem]">
      <div ref={ref as React.RefObject<HTMLDivElement>}>
        <Card>
          <CardHeader>
            <CardTitle>Project name</CardTitle>
            <CardDescription>Used in URLs and the dashboard.</CardDescription>
          </CardHeader>
          <CardContent>
            <div data-row className="flex items-end gap-2">
              <TextField
                className="flex-1"
                aria-label="Project name"
                defaultValue="acme-storefront"
              />
              <Button>Save</Button>
            </div>
          </CardContent>
        </Card>
      </div>
      {value && (
        <dl className="grid h-fit grid-cols-[auto_1fr] gap-x-3 gap-y-1 rounded-lg bg-card p-4 font-mono text-xs shadow-card">
          <dt className="text-muted-foreground">card radius</dt>
          <dd>{value.card}</dd>
          <dt className="text-muted-foreground">card padding</dt>
          <dd>{value.cardPadding}</dd>
          <dt className="text-muted-foreground">field radius</dt>
          <dd>{value.field}</dd>
          <dt className="text-muted-foreground">field height</dt>
          <dd>{value.fieldHeight}</dd>
          <dt className="text-muted-foreground">button radius</dt>
          <dd>{value.button}</dd>
          <dt className="text-muted-foreground">button height</dt>
          <dd>{value.buttonHeight}</dd>
        </dl>
      )}
    </div>
  )
}
