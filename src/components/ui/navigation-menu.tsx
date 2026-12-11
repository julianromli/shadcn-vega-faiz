"use client"

import * as React from "react"
import * as NavigationMenuPrimitive from "@ui-sdk/react/navigation-menu"
import { cva } from "class-variance-authority"
import { cn } from "cn"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon } from "@hugeicons/core-free-icons"

function NavigationMenu({
  align = "start",
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof NavigationMenuPrimitive.NavigationMenu>,
  "children"
> & {
  children?: React.ReactNode
} & Pick<
    React.ComponentProps<typeof NavigationMenuPrimitive.NavigationMenuViewport>,
    "align"
  >) {
  return (
    <NavigationMenuPrimitive.NavigationMenu
      className={cn(
        "group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
        className
      )}
      {...props}
    >
      {children}
      <NavigationMenuPositioner align={align} />
    </NavigationMenuPrimitive.NavigationMenu>
  )
}

function NavigationMenuList({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.NavigationMenuList>) {
  return (
    <NavigationMenuPrimitive.NavigationMenuList
      className={cn(
        "group flex flex-1 list-none items-center justify-center gap-0",
        className
      )}
      {...props}
    />
  )
}

function NavigationMenuItem({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.NavigationMenuItem>) {
  return (
    <NavigationMenuPrimitive.NavigationMenuItem
      className={cn("relative", className)}
      {...props}
    />
  )
}

const navigationMenuTriggerStyle = cva(
  "group/navigation-menu-trigger inline-flex h-9 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium tracking-[-0.01em] transition-colors duration-150 ease-out outline-none hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-60 data-popup-open:bg-accent data-open:bg-accent"
)

function NavigationMenuTrigger({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof NavigationMenuPrimitive.NavigationMenuTrigger>,
  "children"
> & {
  children?: React.ReactNode
}) {
  return (
    <NavigationMenuPrimitive.NavigationMenuTrigger
      className={cn(navigationMenuTriggerStyle(), "group", className)}
      {...props}
    >
      {children}{" "}
      <HugeiconsIcon icon={ArrowDown01Icon} strokeWidth={2} className="relative top-px ml-1 size-3 transition-[rotate] duration-150 ease-out motion-reduce:transition-none group-data-popup-open/navigation-menu-trigger:rotate-180 group-data-open/navigation-menu-trigger:rotate-180" aria-hidden="true" />
    </NavigationMenuPrimitive.NavigationMenuTrigger>
  )
}

function NavigationMenuContent({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.NavigationMenuContent>) {
  return (
    <NavigationMenuPrimitive.NavigationMenuContent
      className={cn(
        "h-full w-auto p-2 pr-2.5 transition-[opacity,translate] duration-200 ease-out group-data-[viewport=false]/navigation-menu:rounded-lg group-data-[viewport=false]/navigation-menu:bg-popover group-data-[viewport=false]/navigation-menu:text-popover-foreground group-data-[viewport=false]/navigation-menu:shadow-menu data-ending-style:duration-150 data-[motion]:data-starting-style:opacity-0 data-[motion]:data-ending-style:opacity-0 data-[motion=from-end]:data-starting-style:translate-x-4 data-[motion=from-start]:data-starting-style:-translate-x-4 data-[motion=to-end]:data-ending-style:translate-x-4 data-[motion=to-start]:data-ending-style:-translate-x-4 motion-reduce:transition-none **:data-[slot=navigation-menu-link]:focus:ring-0 **:data-[slot=navigation-menu-link]:focus:outline-none",
        className
      )}
      {...props}
    />
  )
}

// UI SDK renders every content into one viewport, which moves to the open
// trigger and takes the content's size.
function NavigationMenuPositioner({
  className,
  side = "bottom",
  sideOffset = 8,
  align = "start",
  alignOffset = 0,
  ...props
}: React.ComponentProps<
  typeof NavigationMenuPrimitive.NavigationMenuViewport
>) {
  return (
    <NavigationMenuPrimitive.NavigationMenuViewport
      side={side}
      sideOffset={sideOffset}
      align={align}
      alignOffset={alignOffset}
      className={cn(
        "relative h-(--viewport-height) w-(--viewport-width) max-w-(--available-width) origin-(--transform-origin) overflow-hidden rounded-lg bg-popover text-popover-foreground shadow-menu transition-[opacity,scale,width,height] duration-150 ease-out outline-none data-starting-style:scale-[0.97] data-starting-style:opacity-0 data-ending-style:scale-[0.97] data-ending-style:opacity-0 data-ending-style:duration-120 motion-reduce:transition-[opacity] motion-reduce:data-starting-style:scale-100 motion-reduce:data-ending-style:scale-100",
        className
      )}
      {...props}
    />
  )
}

function NavigationMenuLink({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.NavigationMenuLink>) {
  return (
    <NavigationMenuPrimitive.NavigationMenuLink
      className={cn(
        "flex items-center gap-1.5 rounded-md p-2 text-sm transition-colors duration-150 ease-out outline-none hover:bg-accent focus-visible:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring in-data-[slot=navigation-menu-content]:rounded-sm data-[active=true]:bg-foreground/10 data-[active=true]:text-foreground data-[active=true]:hover:bg-foreground/10 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function NavigationMenuIndicator({
  className,
  ...props
}: React.ComponentProps<
  typeof NavigationMenuPrimitive.NavigationMenuIndicator
>) {
  return (
    <NavigationMenuPrimitive.NavigationMenuIndicator
      className={cn(
        "top-full z-1 flex h-1.5 items-end justify-center overflow-hidden opacity-0 transition-opacity duration-150 ease-out data-visible:opacity-100 motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      <div className="relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm bg-border shadow-md" />
    </NavigationMenuPrimitive.NavigationMenuIndicator>
  )
}

export {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
  NavigationMenuPositioner,
}
