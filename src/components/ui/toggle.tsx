import * as React from "react"
import { Toggle as TogglePrimitive } from "@ui-sdk/react/toggle"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

// Tactile toggle. Off is quiet text; on is the raised white option (the
// button's fill and shadow edge). The outline variant is a raised button
// when off and sinks to the chosen fill when on.
const toggleVariants = cva(
  "group/toggle relative hit-area inline-flex items-center justify-center gap-1 rounded-md text-sm font-medium tracking-[-0.01em] whitespace-nowrap transition-[color,background-color,box-shadow,scale,opacity] duration-150 ease-out outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring motion-safe:active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60 aria-invalid:ring-1 aria-invalid:ring-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-transparent text-muted-foreground not-aria-pressed:hover:bg-accent hover:text-foreground aria-pressed:bg-secondary aria-pressed:text-foreground aria-pressed:shadow-button",
        outline:
          "bg-secondary text-foreground shadow-button not-aria-pressed:hover:bg-[color-mix(in_oklab,var(--secondary)_96%,var(--foreground))] aria-pressed:bg-foreground/10 aria-pressed:shadow-none",
      },
      size: {
        default:
          "h-9 min-w-9 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        sm: "h-8 min-w-8 px-2.5 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5",
        lg: "h-10 min-w-10 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Toggle({
  className,
  variant = "default",
  size = "default",
  ...props
}: React.ComponentProps<typeof TogglePrimitive> &
  VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive
      className={cn(toggleVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Toggle, toggleVariants }
