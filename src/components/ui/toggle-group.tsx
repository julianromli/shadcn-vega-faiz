import * as React from "react"
import {
  ToggleGroup as ToggleGroupPrimitive,
  Toggle as TogglePrimitive,
} from "@ui-sdk/react/toggle"
import { type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { toggleVariants } from "@/components/ui/toggle"
import { SlidingPill, useSelectionRect } from "@/lib/sliding-pill"

const ToggleGroupContext = React.createContext<
  VariantProps<typeof toggleVariants> & {
    spacing?: number
    orientation?: "horizontal" | "vertical"
  }
>({
  size: "default",
  variant: "default",
  spacing: 2,
  orientation: "horizontal",
})

function ToggleGroup({
  className,
  variant,
  size,
  spacing = 2,
  orientation = "horizontal",
  children,
  ...props
}: Omit<React.ComponentProps<typeof ToggleGroupPrimitive>, "children"> & {
  children?: React.ReactNode
} & VariantProps<typeof toggleVariants> & {
    spacing?: number
    orientation?: "horizontal" | "vertical"
  }) {
  // A single-choice segmented group has one pill that slides to the pressed
  // option. With `multiple`, each pressed option keeps its own fill.
  const sliding = spacing === 0 && !props.multiple
  const groupRef = React.useRef<HTMLDivElement>(null)
  const rect = useSelectionRect(groupRef, '[aria-pressed="true"]', [
    "aria-pressed",
  ])

  return (
    <ToggleGroupPrimitive
      ref={groupRef}
      data-variant={variant}
      data-size={size}
      data-spacing={spacing}
      data-sliding={sliding || undefined}
      orientation={orientation}
      style={{ "--gap": spacing } as React.CSSProperties}
      className={cn(
        "group/toggle-group relative isolate flex w-fit flex-row items-center gap-[--spacing(var(--gap))] rounded-md data-[spacing=0]:rounded-lg data-[spacing=0]:bg-muted data-[spacing=0]:p-[3px] data-vertical:flex-col data-vertical:items-stretch",
        className
      )}
      {...props}
    >
      <ToggleGroupContext.Provider
        value={{ variant, size, spacing, orientation }}
      >
        {children}
      </ToggleGroupContext.Provider>
      {sliding ? (
        <SlidingPill
          rect={rect}
          className="rounded-md bg-secondary shadow-button"
        />
      ) : null}
    </ToggleGroupPrimitive>
  )
}

function ToggleGroupItem({
  className,
  children,
  variant = "default",
  size = "default",
  ...props
}: React.ComponentProps<typeof TogglePrimitive> &
  VariantProps<typeof toggleVariants>) {
  const context = React.useContext(ToggleGroupContext)

  return (
    <TogglePrimitive
      data-variant={context.variant || variant}
      data-size={context.size || size}
      data-spacing={context.spacing}
      className={cn(
        // spacing=0 is the segmented toggle: options sit in a muted well and
        // the chosen one is the raised white pill, whatever the variant.
        "shrink-0 focus:z-10 focus-visible:z-10 group-data-[spacing=0]/toggle-group:px-2 group-data-[spacing=0]/toggle-group:has-data-[icon=inline-end]:pr-1.5 group-data-[spacing=0]/toggle-group:has-data-[icon=inline-start]:pl-1.5 group-data-[spacing=0]/toggle-group:data-[size=default]:h-[30px] group-data-[spacing=0]/toggle-group:data-[size=default]:min-w-[30px] group-data-[spacing=0]/toggle-group:data-[size=sm]:h-[26px] group-data-[spacing=0]/toggle-group:data-[size=sm]:min-w-[26px] group-data-[spacing=0]/toggle-group:data-[size=lg]:h-[34px] group-data-[spacing=0]/toggle-group:data-[size=lg]:min-w-[34px] group-data-[spacing=0]/toggle-group:not-aria-pressed:bg-transparent group-data-[spacing=0]/toggle-group:not-aria-pressed:text-muted-foreground group-data-[spacing=0]/toggle-group:not-aria-pressed:shadow-none group-data-[spacing=0]/toggle-group:not-aria-pressed:hover:bg-accent group-data-[spacing=0]/toggle-group:not-aria-pressed:hover:text-foreground group-data-[spacing=0]/toggle-group:aria-pressed:bg-secondary group-data-[spacing=0]/toggle-group:aria-pressed:text-foreground group-data-[spacing=0]/toggle-group:aria-pressed:shadow-button group-data-sliding/toggle-group:aria-pressed:bg-transparent! group-data-sliding/toggle-group:aria-pressed:shadow-none!",
        toggleVariants({
          variant: context.variant || variant,
          size: context.size || size,
        }),
        className
      )}
      {...props}
    >
      {children}
    </TogglePrimitive>
  )
}

export { ToggleGroup, ToggleGroupItem }
