"use client"

import * as React from "react"
import * as SelectPrimitive from "@ui-sdk/react/select"
import { cn } from "cn"
import { HugeiconsIcon } from "@hugeicons/react"
import { UnfoldMoreIcon, Tick02Icon } from "@hugeicons/core-free-icons"

const Select = SelectPrimitive.Select

function SelectGroup({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.SelectGroup>) {
  return (
    <SelectPrimitive.SelectGroup
      className={cn("flex scroll-my-1 flex-col gap-0.5", className)}
      {...props}
    />
  )
}

function SelectValue({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.SelectValue>) {
  return (
    <SelectPrimitive.SelectValue
      className={cn("flex flex-1 text-left", className)}
      {...props}
    />
  )
}

function SelectTrigger({
  className,
  size = "default",
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof SelectPrimitive.SelectTrigger>,
  "children"
> & {
  children?: React.ReactNode
  size?: "sm" | "default"
}) {
  return (
    <SelectPrimitive.SelectTrigger
      data-size={size}
      className={cn(
        "flex w-fit items-center justify-between gap-1.5 rounded-md border-0 bg-input py-2 pr-2 pl-3 text-sm whitespace-nowrap transition-[color,background-color,box-shadow] duration-150 ease-out outline-none focus:bg-[color-mix(in_oklab,var(--input)_94%,var(--foreground))] focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-60 aria-invalid:ring-1 aria-invalid:ring-destructive data-open:bg-[color-mix(in_oklab,var(--input)_94%,var(--foreground))] data-placeholder:text-muted-foreground data-[size=default]:h-9 data-[size=sm]:h-8 pointer-coarse:h-11 pointer-coarse:text-base *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {children}
      <HugeiconsIcon icon={UnfoldMoreIcon} strokeWidth={2} className="pointer-events-none size-4 text-muted-foreground" />
    </SelectPrimitive.SelectTrigger>
  )
}

function SelectContent({
  className,
  side = "bottom",
  sideOffset = 4,
  align = "center",
  alignOffset = 0,
  alignItemWithTrigger = true,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.SelectContent>) {
  return (
    <SelectPrimitive.SelectContent
      side={side}
      sideOffset={sideOffset}
      align={align}
      alignOffset={alignOffset}
      alignItemWithTrigger={alignItemWithTrigger}
      data-align-trigger={alignItemWithTrigger}
      className={cn("relative flex max-h-(--available-height) w-(--anchor-width) min-w-36 origin-(--transform-origin) scroll-py-1 flex-col gap-0.5 overflow-x-hidden overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-menu transition-[opacity,scale] duration-150 ease-out data-starting-style:scale-[0.97] data-starting-style:opacity-0 data-ending-style:scale-[0.97] data-ending-style:opacity-0 data-ending-style:duration-120 motion-reduce:transition-[opacity] motion-reduce:data-starting-style:scale-100 motion-reduce:data-ending-style:scale-100 data-[align-trigger=true]:transition-none motion-reduce:data-[align-trigger=true]:transition-none", className )}
      {...props}
    />
  )
}

function SelectLabel({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.SelectGroupLabel>) {
  return (
    <SelectPrimitive.SelectGroupLabel
      className={cn("px-2 py-1.5 text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

function SelectItem({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof SelectPrimitive.SelectItem>, "children"> & {
  children?: React.ReactNode
}) {
  return (
    <SelectPrimitive.SelectItem
      className={cn(
        "relative flex min-h-9 w-full shrink-0 cursor-default items-center gap-2 rounded-sm px-2 py-2 text-sm outline-hidden transition-colors duration-150 ease-out select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-highlighted:bg-accent data-highlighted:text-accent-foreground not-in-[[aria-multiselectable=true]]:data-selected:bg-foreground/10 not-in-[[aria-multiselectable=true]]:data-selected:text-foreground in-[[aria-multiselectable=true]]:pr-8 data-disabled:pointer-events-none data-disabled:opacity-60 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
        className
      )}
      {...props}
    >
      <SelectPrimitive.SelectItemText className="flex flex-1 shrink-0 gap-2 whitespace-nowrap">
        {/* SelectItemText renders text only. Pass anything else as a function so it renders as written. */}
        {typeof children === "string" ? children : () => children}
      </SelectPrimitive.SelectItemText>
      {/* The tick shows only in a multiple select. A single choice shows its chosen item by its fill. */}
      <SelectPrimitive.SelectItemIndicator className="pointer-events-none absolute right-2 hidden size-4 items-center justify-center in-[[aria-multiselectable=true]]:flex">
        <HugeiconsIcon icon={Tick02Icon} strokeWidth={2} className="pointer-events-none" />
      </SelectPrimitive.SelectItemIndicator>
    </SelectPrimitive.SelectItem>
  )
}

function SelectSeparator({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.SelectSeparator>) {
  return (
    <SelectPrimitive.SelectSeparator
      className={cn("pointer-events-none -mx-1 my-0.5 h-[0.5px] shrink-0 bg-border", className)}
      {...props}
    />
  )
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
}
