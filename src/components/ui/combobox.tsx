"use client"

import * as React from "react"
import * as ComboboxPrimitive from "@ui-sdk/react/combobox"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
} from "@/components/ui/input-group"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon, Cancel01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

const Combobox = ComboboxPrimitive.Combobox

function ComboboxValue({
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof ComboboxPrimitive.ComboboxValue>,
  "children"
> & {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  children?: React.ReactNode | ((value: any) => React.ReactNode)
}) {
  return (
    <ComboboxPrimitive.ComboboxValue {...props}>
      {typeof children === "function"
        ? (state) => children(state.value)
        : children}
    </ComboboxPrimitive.ComboboxValue>
  )
}

function ComboboxTrigger({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof ComboboxPrimitive.ComboboxTrigger>,
  "children"
> & {
  children?: React.ReactNode
}) {
  return (
    <ComboboxPrimitive.ComboboxTrigger
      className={cn("group/combobox-trigger [&_svg:not([class*='size-'])]:size-4", className)}
      {...props}
    >
      {children}
      <HugeiconsIcon icon={ArrowDown01Icon} strokeWidth={2} className="pointer-events-none size-4 text-muted-foreground transition-[rotate] duration-150 ease-out group-data-open/combobox-trigger:rotate-180 motion-reduce:transition-none" />
    </ComboboxPrimitive.ComboboxTrigger>
  )
}

function ComboboxClear({
  className,
  ...props
}: React.ComponentProps<typeof ComboboxPrimitive.ComboboxClear>) {
  return (
    <ComboboxPrimitive.ComboboxClear
      render={<InputGroupButton variant="ghost" size="icon-xs" />}
      className={cn(className)}
      {...props}
    >
      <HugeiconsIcon icon={Cancel01Icon} strokeWidth={2} className="pointer-events-none" />
    </ComboboxPrimitive.ComboboxClear>
  )
}

function ComboboxInput({
  className,
  children,
  disabled = false,
  showTrigger = true,
  showClear = false,
  ...props
}: React.ComponentProps<typeof ComboboxPrimitive.ComboboxInput> & {
  children?: React.ReactNode
  showTrigger?: boolean
  showClear?: boolean
}) {
  return (
    <InputGroup className={cn("w-auto", className)}>
      <ComboboxPrimitive.ComboboxInput
        disabled={disabled}
        render={
          <input
            data-slot="input-group-control"
            className="h-9 w-full min-w-0 flex-1 rounded-none border-0 bg-transparent px-3 py-1 text-sm shadow-none ring-0 transition-[color] duration-150 ease-out outline-none file:h-7 file:text-sm file:font-medium placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-60 pointer-coarse:h-11 pointer-coarse:text-base"
          />
        }
        {...props}
      />
      <InputGroupAddon align="inline-end">
        {showTrigger && (
          <ComboboxPrimitive.ComboboxTrigger
            render={<InputGroupButton size="icon-xs" variant="ghost" />}
            className="group/combobox-trigger group-has-data-[slot=combobox-clear]/input-group:hidden data-pressed:bg-transparent [&_svg:not([class*='size-'])]:size-4"
            disabled={disabled}
          >
            <HugeiconsIcon icon={ArrowDown01Icon} strokeWidth={2} className="pointer-events-none size-4 text-muted-foreground transition-[rotate] duration-150 ease-out group-data-open/combobox-trigger:rotate-180 motion-reduce:transition-none" />
          </ComboboxPrimitive.ComboboxTrigger>
        )}
        {showClear && <ComboboxClear disabled={disabled} />}
      </InputGroupAddon>
      {children}
    </InputGroup>
  )
}

function ComboboxContent({
  className,
  side = "bottom",
  sideOffset = 6,
  align = "start",
  alignOffset = 0,
  anchor,
  ...props
}: Omit<
  React.ComponentProps<typeof ComboboxPrimitive.ComboboxContent>,
  "anchor"
> & {
  anchor?:
    | React.ComponentProps<typeof ComboboxPrimitive.ComboboxContent>["anchor"]
    | React.RefObject<HTMLElement | null>
}) {
  return (
    <ComboboxPrimitive.ComboboxContent
      side={side}
      sideOffset={sideOffset}
      align={align}
      alignOffset={alignOffset}
      anchor={
        typeof anchor === "object" && anchor !== null && "current" in anchor
          ? anchor.current
          : anchor
      }
      data-chips={!!anchor}
      className={cn("group/combobox-content relative max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) min-w-[calc(var(--anchor-width)+--spacing(7))] origin-(--transform-origin) overflow-hidden rounded-lg bg-popover text-popover-foreground shadow-menu transition-[opacity,scale] duration-150 ease-out data-starting-style:scale-[0.97] data-starting-style:opacity-0 data-ending-style:scale-[0.97] data-ending-style:opacity-0 data-ending-style:duration-120 motion-reduce:transition-[opacity] motion-reduce:data-starting-style:scale-100 motion-reduce:data-ending-style:scale-100 data-[chips=true]:min-w-(--anchor-width) *:data-[slot=input-group]:m-1 *:data-[slot=input-group]:mb-0 *:data-[slot=input-group]:h-8 *:data-[slot=input-group]:min-h-8 *:data-[slot=input-group]:rounded-sm", className )}
      {...props}
    />
  )
}

function ComboboxList({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof ComboboxPrimitive.ComboboxList>,
  "children"
> & {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  children?: React.ReactNode | ((item: any, index: number) => React.ReactNode)
}) {
  return (
    <ComboboxPrimitive.ComboboxList
      className={cn(
        "no-scrollbar flex max-h-[min(calc(--spacing(72)---spacing(9)),calc(var(--available-height)---spacing(9)))] scroll-py-1 flex-col gap-0.5 overflow-y-auto overscroll-contain p-1 [--available-height:inherit] data-empty:p-0",
        className
      )}
      {...props}
    >
      {typeof children === "function"
        ? (state) => state.items.map((item, index) => children(item, index))
        : children}
    </ComboboxPrimitive.ComboboxList>
  )
}

function ComboboxItem({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof ComboboxPrimitive.ComboboxItem>,
  "children"
> & {
  children?: React.ReactNode
}) {
  return (
    <ComboboxPrimitive.ComboboxItem
      className={cn(
        "relative flex min-h-9 w-full shrink-0 cursor-default items-center gap-2 rounded-sm px-2 py-2 text-sm outline-hidden transition-colors duration-150 ease-out select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground not-data-[variant=destructive]:data-highlighted:**:text-accent-foreground not-in-[[aria-multiselectable=true]]:data-selected:bg-foreground/10 not-in-[[aria-multiselectable=true]]:data-selected:text-foreground in-[[aria-multiselectable=true]]:pr-8 data-disabled:pointer-events-none data-disabled:opacity-60 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {children}
      {/* The tick shows only in a multiple combobox. A single choice shows its chosen item by its fill. */}
      <ComboboxPrimitive.ComboboxItemIndicator className="pointer-events-none absolute right-2 hidden size-4 items-center justify-center in-[[aria-multiselectable=true]]:flex">
        <HugeiconsIcon icon={Tick02Icon} strokeWidth={2} className="pointer-events-none" />
      </ComboboxPrimitive.ComboboxItemIndicator>
    </ComboboxPrimitive.ComboboxItem>
  )
}

function ComboboxGroup({
  className,
  ...props
}: React.ComponentProps<typeof ComboboxPrimitive.ComboboxGroup>) {
  return (
    <ComboboxPrimitive.ComboboxGroup
      className={cn("flex flex-col gap-0.5", className)}
      {...props}
    />
  )
}

function ComboboxLabel({
  className,
  ...props
}: React.ComponentProps<typeof ComboboxPrimitive.ComboboxGroupLabel>) {
  return (
    <ComboboxPrimitive.ComboboxGroupLabel
      className={cn("px-2 py-1.5 text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

function ComboboxEmpty({
  className,
  ...props
}: React.ComponentProps<typeof ComboboxPrimitive.ComboboxEmpty>) {
  return (
    <ComboboxPrimitive.ComboboxEmpty
      className={cn(
        "hidden w-full justify-center py-2 text-center text-sm text-muted-foreground group-data-empty/combobox-content:flex",
        className
      )}
      {...props}
    />
  )
}

function ComboboxSeparator({
  className,
  ...props
}: React.ComponentProps<typeof ComboboxPrimitive.ComboboxSeparator>) {
  return (
    <ComboboxPrimitive.ComboboxSeparator
      className={cn("-mx-1 my-0.5 h-[0.5px] shrink-0 bg-border", className)}
      {...props}
    />
  )
}

function ComboboxChips({
  className,
  ...props
}: React.ComponentProps<typeof ComboboxPrimitive.ComboboxChips>) {
  return (
    <ComboboxPrimitive.ComboboxChips
      className={cn(
        "flex min-h-9 flex-wrap items-center gap-1.5 rounded-md border-0 bg-input px-3 py-1.5 text-sm transition-[color,background-color,box-shadow] duration-150 ease-out focus-within:bg-[color-mix(in_oklab,var(--input)_94%,var(--foreground))] has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-ring has-aria-invalid:ring-1 has-aria-invalid:ring-destructive has-data-[slot=combobox-chip]:px-1.5 pointer-coarse:min-h-11 pointer-coarse:text-base",
        className
      )}
      {...props}
    />
  )
}

function ComboboxChip({
  className,
  children,
  showRemove = true,
  ...props
}: Omit<
  React.ComponentProps<typeof ComboboxPrimitive.ComboboxChip>,
  "children"
> & {
  children?: React.ReactNode
} & {
  showRemove?: boolean
}) {
  return (
    <ComboboxPrimitive.ComboboxChip
      className={cn(
        "flex h-[calc(--spacing(5.5))] w-fit items-center justify-center gap-1 rounded-sm bg-secondary px-1.5 text-xs font-medium whitespace-nowrap text-foreground shadow-button has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-60 has-data-[slot=button]:pr-0 has-data-[slot=combobox-chip-remove]:pr-0",
        className
      )}
      {...props}
    >
      {children}
      {showRemove && (
        <ComboboxPrimitive.ComboboxChipRemove
          render={<Button variant="ghost" size="icon-xs" />}
          className="-ml-1 opacity-50 hover:opacity-100"
          aria-label="Remove"
        >
          <HugeiconsIcon icon={Cancel01Icon} strokeWidth={2} className="pointer-events-none" />
        </ComboboxPrimitive.ComboboxChipRemove>
      )}
    </ComboboxPrimitive.ComboboxChip>
  )
}

function ComboboxChipsInput({
  className,
  ...props
}: React.ComponentProps<typeof ComboboxPrimitive.ComboboxInput>) {
  return (
    <ComboboxPrimitive.ComboboxInput
      className={cn("min-w-16 flex-1 outline-none", className)}
      {...props}
    />
  )
}

function useComboboxAnchor() {
  return React.useRef<HTMLDivElement | null>(null)
}

export {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxGroup,
  ComboboxLabel,
  ComboboxEmpty,
  ComboboxSeparator,
  ComboboxChips,
  ComboboxChip,
  ComboboxChipsInput,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor,
}
