"use client"

import * as React from "react"
import * as TabsPrimitive from "@ui-sdk/react/tabs"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { SlidingPill, useSelectionRect } from "@/lib/sliding-pill"

function Tabs({
  className,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Tabs>) {
  return (
    <TabsPrimitive.Tabs
      orientation={orientation}
      className={cn(
        "group/tabs flex gap-2 data-horizontal:flex-col",
        className
      )}
      {...props}
    />
  )
}

const tabsListVariants = cva(
  "group/tabs-list inline-flex w-fit items-center justify-center rounded-lg p-[3px] text-muted-foreground group-data-horizontal/tabs:h-9 group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col data-[variant=line]:rounded-none",
  {
    variants: {
      variant: {
        default: "bg-muted",
        line: "gap-1 bg-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

const TAB_ATTRIBUTES = ["data-selected", "aria-orientation"]

function TabsList({
  className,
  variant = "default",
  children,
  ...props
}: Omit<React.ComponentProps<typeof TabsPrimitive.TabsList>, "children"> & {
  children?: React.ReactNode
} & VariantProps<typeof tabsListVariants>) {
  const listRef = React.useRef<HTMLDivElement>(null)
  const rect = useSelectionRect(listRef, "[data-selected]", TAB_ATTRIBUTES)
  const [vertical, setVertical] = React.useState(false)

  React.useLayoutEffect(() => {
    setVertical(
      listRef.current?.getAttribute("aria-orientation") === "vertical"
    )
  }, [rect])

  return (
    <TabsPrimitive.TabsList
      ref={listRef}
      data-variant={variant}
      className={cn(
        "relative isolate",
        tabsListVariants({ variant }),
        className
      )}
      {...props}
    >
      {children}
      {variant === "line" ? (
        <SlidingPill
          rect={rect}
          shape={vertical ? "underline-y" : "underline-x"}
          className="bg-foreground"
        />
      ) : (
        <SlidingPill
          rect={rect}
          className="rounded-md bg-secondary shadow-button"
        />
      )}
    </TabsPrimitive.TabsList>
  )
}

function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.TabsTab>) {
  return (
    <TabsPrimitive.TabsTab
      className={cn(
        "relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md px-2 py-1 text-sm font-medium tracking-[-0.01em] whitespace-nowrap text-muted-foreground transition-[color,scale,opacity] duration-150 ease-out outline-none group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start hover:text-foreground focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring motion-safe:active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-disabled:pointer-events-none aria-disabled:opacity-60 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        // The chosen tab's raised pill (or underline) is one SlidingPill in
        // the list, so it slides between tabs. The tab only changes ink.
        "data-[selected]:text-foreground",
        className
      )}
      {...props}
    />
  )
}

function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.TabsPanel>) {
  return (
    <TabsPrimitive.TabsPanel
      className={cn("flex-1 text-sm outline-none", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
