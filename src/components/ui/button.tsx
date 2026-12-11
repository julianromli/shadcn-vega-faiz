import * as React from "react"
import { Button as ButtonPrimitive } from "@ui-sdk/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

// Tactile button. One primary (black) per surface. Secondary and outline are
// the same white raised button: its edge is the shadow, not a border.
// Destructive is a white button with red text; the final confirm inside a
// dialog uses a solid red fill at the call site.
const buttonVariants = cva(
  "group/button relative hit-area inline-flex shrink-0 items-center justify-center rounded-md border border-transparent text-sm font-medium tracking-[-0.01em] whitespace-nowrap transition-[color,background-color,box-shadow,scale,opacity] duration-150 ease-out outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-safe:active:not-aria-[haspopup]:scale-[0.97] disabled:pointer-events-none disabled:opacity-60 aria-invalid:ring-1 aria-invalid:ring-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-primary hover:bg-[color-mix(in_oklab,var(--primary)_93%,var(--primary-foreground))]",
        outline:
          "bg-secondary text-secondary-foreground shadow-button hover:bg-[color-mix(in_oklab,var(--secondary)_96%,var(--foreground))] aria-expanded:bg-[color-mix(in_oklab,var(--secondary)_96%,var(--foreground))]",
        secondary:
          "bg-secondary text-secondary-foreground shadow-button hover:bg-[color-mix(in_oklab,var(--secondary)_96%,var(--foreground))] aria-expanded:bg-[color-mix(in_oklab,var(--secondary)_96%,var(--foreground))]",
        ghost:
          "text-foreground hover:bg-accent aria-expanded:bg-accent",
        destructive:
          "bg-secondary text-destructive shadow-button hover:bg-[color-mix(in_oklab,var(--secondary)_96%,var(--foreground))] focus-visible:outline-destructive",
        link: "text-primary underline-offset-4 hover:underline motion-safe:active:not-aria-[haspopup]:scale-100",
      },
      size: {
        default:
          "h-9 gap-1.5 px-3 has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5",
        xs: "h-6 gap-1 px-2 text-xs has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 motion-safe:active:not-aria-[haspopup]:scale-[0.94] [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1 px-3 has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5",
        lg: "h-10 gap-1.5 px-3.5 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3",
        icon: "size-9",
        "icon-xs":
          "size-6 motion-safe:active:not-aria-[haspopup]:scale-[0.92] [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-8 motion-safe:active:not-aria-[haspopup]:scale-[0.95]",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: React.ComponentProps<typeof ButtonPrimitive> &
  VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
