"use client"

import * as React from "react"
import { Switch as SwitchPrimitive, SwitchThumb } from "@ui-sdk/react/switch"
import { motion, useReducedMotion } from "motion/react"
import { cn } from "cn"

import { instant, knobSpring } from "@/lib/motion"

// How far the knob travels: track width − 2px padding − knob size.
const KNOB_TRAVEL = { default: 14, sm: 10 } as const

// Tactile switch. Off: a quiet alpha track. On: the primary fill. The knob
// is a raised control (card fill + button edge). It springs between the
// ends ({ bounce: 0.2, duration: 0.45 }) and the track colour fades over
// 150ms. The first render doesn't animate. Reduced motion: both change at
// once. p-px keeps the knob geometry the old 1px border gave.
function Switch({
  className,
  size = "default",
  ...props
}: React.ComponentProps<typeof SwitchPrimitive> & {
  size?: "sm" | "default"
}) {
  const reduceMotion = useReducedMotion()
  const travel = KNOB_TRAVEL[size]

  return (
    <SwitchPrimitive
      data-size={size}
      className={cn(
        "peer group/switch relative inline-flex shrink-0 items-center rounded-full p-px transition-[background-color,box-shadow,opacity] duration-150 ease-out outline-none group-has-[:focus-visible]/field-label:outline-none after:absolute after:-inset-x-3 after:-inset-y-2 pointer-coarse:after:-inset-y-4 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none aria-invalid:ring-1 aria-invalid:ring-destructive data-[size=default]:h-[18.4px] data-[size=default]:w-[32px] data-[size=sm]:h-[14px] data-[size=sm]:w-[24px] data-checked:bg-primary data-unchecked:bg-foreground/15 data-disabled:cursor-not-allowed data-disabled:opacity-60",
        className
      )}
      {...props}
    >
      <SwitchThumb
        className="pointer-events-none block rounded-full bg-card shadow-button ring-0 transition-[background-color] duration-150 ease-out motion-reduce:transition-none group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 dark:data-checked:bg-primary-foreground dark:data-unchecked:bg-foreground"
        render={(thumbProps, state) => (
          <motion.span
            {...(thumbProps as React.ComponentProps<typeof motion.span>)}
            initial={false}
            animate={{ x: state.checked ? travel : 0 }}
            transition={reduceMotion ? instant : knobSpring}
          />
        )}
      />
    </SwitchPrimitive>
  )
}

export { Switch }
