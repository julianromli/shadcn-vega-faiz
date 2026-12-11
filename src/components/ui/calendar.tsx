"use client"

import * as React from "react"
import * as CalendarPrimitive from "@ui-sdk/react/calendar"
import { cn } from "cn"

import { buttonVariants, type Button } from "@/components/ui/button"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowLeftIcon, ArrowRightIcon, ArrowDownIcon } from "@hugeicons/core-free-icons"

function Calendar({
  className,
  months = 1,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "ghost",
  weekdayFormat,
  children,
  ...props
}: React.ComponentProps<typeof CalendarPrimitive.Calendar> & {
  captionLayout?: "label" | "dropdown"
  buttonVariant?: React.ComponentProps<typeof Button>["variant"]
}) {
  return (
    <CalendarPrimitive.Calendar
      months={months}
      showOutsideDays={showOutsideDays}
      weekdayFormat={weekdayFormat}
      className={cn(
        "group/calendar w-fit bg-card p-3 [--cell-radius:var(--radius-md)] [--cell-size:--spacing(8)] in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent",
        className
      )}
      {...props}
    >
      {children ?? (
        <div className="relative flex flex-col gap-4 md:flex-row">
          <div className="absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1">
            <CalendarPrimitive.CalendarPrevious
              className={cn(
                buttonVariants({ variant: buttonVariant }),
                "z-10 size-(--cell-size) p-0 select-none data-disabled:opacity-40"
              )}
            >
              <HugeiconsIcon icon={ArrowLeftIcon} strokeWidth={2} className="size-4" />
            </CalendarPrimitive.CalendarPrevious>
            <CalendarPrimitive.CalendarNext
              className={cn(
                buttonVariants({ variant: buttonVariant }),
                "z-10 size-(--cell-size) p-0 select-none data-disabled:opacity-40"
              )}
            >
              <HugeiconsIcon icon={ArrowRightIcon} strokeWidth={2} className="size-4" />
            </CalendarPrimitive.CalendarNext>
          </div>
          {Array.from({ length: months }, (_, offset) => (
            <CalendarMonth
              key={offset}
              offset={offset}
              months={months}
              captionLayout={captionLayout}
              shortWeekdays={weekdayFormat === undefined}
            />
          ))}
        </div>
      )}
    </CalendarPrimitive.Calendar>
  )
}

function CalendarMonth({
  offset,
  months,
  captionLayout,
  shortWeekdays,
}: {
  offset: number
  months: number
  captionLayout: "label" | "dropdown"
  shortWeekdays: boolean
}) {
  return (
    <CalendarPrimitive.CalendarGrid
      offset={offset}
      className="w-full border-collapse"
    >
      {(grid) => (
        <>
          <caption className="mb-4">
            <div className="flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)">
              {captionLayout === "dropdown" && offset === 0 ? (
                <span className="flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-medium">
                  <CalendarDropdown kind="month" />
                  <CalendarDropdown kind="year" />
                </span>
              ) : offset === 0 ? (
                <CalendarPrimitive.CalendarHeading
                  className={cn(
                    "text-sm font-medium select-none",
                    months > 1 && "sr-only"
                  )}
                />
              ) : null}
              {months > 1 && captionLayout === "label" && (
                <span
                  aria-hidden="true"
                  className="text-sm font-medium select-none"
                >
                  {grid.label}
                </span>
              )}
            </div>
          </caption>
          <CalendarPrimitive.CalendarWeekdays className="[&>tr]:flex">
            {(index) => (
              <CalendarPrimitive.CalendarWeekday
                index={index}
                className="flex-1 rounded-(--cell-radius) text-[0.8rem] font-normal text-muted-foreground select-none"
              >
                {shortWeekdays ? (state) => state.label.slice(0, 2) : undefined}
              </CalendarPrimitive.CalendarWeekday>
            )}
          </CalendarPrimitive.CalendarWeekdays>
          <CalendarPrimitive.CalendarWeeks className="[&>tr]:mt-2 [&>tr]:flex [&>tr]:w-full [&>tr>td]:flex-1">
            {(cell) => <CalendarDay value={cell.date} />}
          </CalendarPrimitive.CalendarWeeks>
        </>
      )}
    </CalendarPrimitive.CalendarGrid>
  )
}

function CalendarDropdown({ kind }: { kind: "month" | "year" }) {
  const Select =
    kind === "month"
      ? CalendarPrimitive.CalendarMonthSelect
      : CalendarPrimitive.CalendarYearSelect

  return (
    <Select
      aria-label={kind === "month" ? "Month" : "Year"}
      className="absolute inset-0 bg-popover opacity-0"
      render={(props, state) => (
        <span className="relative rounded-(--cell-radius) bg-input transition-[background-color,box-shadow] duration-150 ease-out has-focus:bg-[color-mix(in_oklab,var(--input)_94%,var(--foreground))] has-focus-visible:ring-2 has-focus-visible:ring-ring">
          <select {...props} />
          <span
            aria-hidden="true"
            className="flex h-8 items-center gap-1 rounded-(--cell-radius) pr-1 pl-2 text-sm font-medium select-none [&>svg]:size-3.5 [&>svg]:text-muted-foreground"
          >
            {state.options.find((option) => option.value === state.value)
              ?.label ?? state.value}
            <HugeiconsIcon icon={ArrowDownIcon} strokeWidth={2} className="size-4" />
          </span>
        </span>
      )}
    />
  )
}

function CalendarDay({
  className,
  children,
  ...props
}: React.ComponentProps<typeof CalendarPrimitive.CalendarDay>) {
  return (
    <CalendarPrimitive.CalendarDay
      className={cn(
        "group/day relative aspect-square h-full w-full rounded-(--cell-radius) p-0 text-center outline-none select-none",
        "[&:first-child[data-selected]>span]:rounded-l-(--cell-radius) [&:last-child[data-selected]>span]:rounded-r-(--cell-radius)",
        "data-today:rounded-(--cell-radius) data-today:bg-muted data-today:text-foreground data-today:data-[selected]:rounded-none data-today:data-[selected]:bg-transparent",
        // The range band is a translucent fill, so the ends draw only the half
        // that reaches into the range; nothing overlaps and darkens.
        "data-range-start:isolate data-range-start:z-0 data-range-start:after:absolute data-range-start:after:inset-y-0 data-range-start:after:right-0 data-range-start:after:left-1/2 data-range-start:after:bg-foreground/10",
        "data-range-middle:rounded-none",
        "data-range-end:isolate data-range-end:z-0 data-range-end:after:absolute data-range-end:after:inset-y-0 data-range-end:after:right-1/2 data-range-end:after:left-0 data-range-end:after:bg-foreground/10",
        "data-range-start:data-range-end:after:hidden last:data-range-start:after:hidden first:data-range-end:after:hidden",
        "data-outside:text-muted-foreground",
        "data-unavailable:line-through data-disabled:text-muted-foreground data-disabled:opacity-60",
        className
      )}
      {...props}
    >
      {(state) => {
        const isRange = state.rangeStart || state.rangeEnd || state.inRange
        const isMiddle = state.inRange && !state.rangeStart && !state.rangeEnd

        return (
          <span
            data-selected-single={state.selected && !isRange}
            data-range-start={state.rangeStart}
            data-range-end={state.rangeEnd}
            data-range-middle={isMiddle}
            className={cn(
              buttonVariants({ variant: "ghost", size: "icon" }),
              "relative isolate z-10 flex aspect-square size-auto w-full min-w-(--cell-size) flex-col gap-1 border-0 leading-none font-normal group-focus-visible/day:relative group-focus-visible/day:z-10 group-focus-visible/day:outline-2 group-focus-visible/day:outline-offset-2 group-focus-visible/day:outline-ring data-[range-end=true]:rounded-(--cell-radius) data-[range-end=true]:rounded-r-(--cell-radius) data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-end=true]:shadow-primary data-[range-middle=true]:rounded-none data-[range-middle=true]:bg-foreground/10 data-[range-middle=true]:text-foreground data-[range-start=true]:rounded-(--cell-radius) data-[range-start=true]:rounded-l-(--cell-radius) data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[range-start=true]:shadow-primary data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground data-[selected-single=true]:shadow-primary dark:hover:text-foreground [&>span]:text-xs [&>span]:opacity-70"
            )}
          >
            {typeof children === "function"
              ? children(state)
              : (children ?? state.label)}
          </span>
        )
      }}
    </CalendarPrimitive.CalendarDay>
  )
}

export { Calendar, CalendarDay }
