import * as React from "react"
import { cn } from "cn"

// A well, like Input: no border, focus deepens the fill, keyboard focus adds
// the 2px ring. 16px text on a touch screen so iOS does not zoom in.
function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-16 w-full rounded-md border-0 bg-input px-3 py-2 text-sm transition-[color,background-color,box-shadow] duration-150 ease-out outline-none placeholder:text-muted-foreground focus:bg-[color-mix(in_oklab,var(--input)_94%,var(--foreground))] focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-60 aria-invalid:ring-1 aria-invalid:ring-destructive pointer-coarse:text-base",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
