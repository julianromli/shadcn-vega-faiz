"use client"

import type * as React from "react"
import { Toaster as Sonner, type ToasterProps } from "sonner"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  Alert02Icon,
  CheckmarkCircle02Icon,
  InformationCircleIcon,
  Loading03Icon,
  MultiplicationSignCircleIcon,
} from "@hugeicons/core-free-icons"

import { useTheme } from "@/components/theme-provider"

// Tactile toast on Sonner. The surface is the overlay recipe: popover fill,
// no border, the crisp menu shadow, radius 8. Hue carries meaning only, so a
// status shows in its icon. Sonner's own motion stays: it uses transitions,
// so a second toast retargets instead of jumping. Bottom centre, 6s hold.
//
// Sonner injects its CSS outside Tailwind's layers, so surface classes that
// must win over it use the `!` (important) suffix.
function Toaster({ ...props }: ToasterProps) {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      position="bottom-center"
      duration={6000}
      className="toaster group"
      icons={{
        success: (
          <HugeiconsIcon
            icon={CheckmarkCircle02Icon}
            strokeWidth={2}
            className="size-4 text-green-600 dark:text-green-400"
          />
        ),
        info: (
          <HugeiconsIcon
            icon={InformationCircleIcon}
            strokeWidth={2}
            className="size-4 text-blue-600 dark:text-blue-400"
          />
        ),
        warning: (
          <HugeiconsIcon
            icon={Alert02Icon}
            strokeWidth={2}
            className="size-4 text-amber-600 dark:text-amber-400"
          />
        ),
        error: (
          <HugeiconsIcon
            icon={MultiplicationSignCircleIcon}
            strokeWidth={2}
            className="size-4 text-destructive"
          />
        ),
        loading: (
          <HugeiconsIcon
            icon={Loading03Icon}
            strokeWidth={2}
            className="size-4 animate-spin text-muted-foreground motion-reduce:animate-none"
          />
        ),
      }}
      style={
        {
          fontFamily: "var(--font-sans)",
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "transparent",
          "--border-radius": "var(--radius)",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast:
            "gap-1.5! px-3.5! py-3! text-sm! leading-5! tracking-normal shadow-menu! focus-visible:outline-2! focus-visible:outline-offset-2! focus-visible:outline-ring!",
          title: "font-medium! text-popover-foreground!",
          description: "text-muted-foreground!",
          actionButton:
            "h-7! rounded-md! bg-primary! px-2.5! text-xs! text-primary-foreground! shadow-primary!",
          cancelButton:
            "h-7! rounded-md! bg-secondary! px-2.5! text-xs! text-secondary-foreground! shadow-button!",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
