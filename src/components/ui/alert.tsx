import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const alertVariants = cva(
  "group/alert relative grid w-full gap-0.5 rounded-lg px-4 py-3 text-left text-sm has-data-[slot=alert-action]:relative has-data-[slot=alert-action]:pr-18 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-2.5 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-card text-card-foreground shadow-card",
        destructive:
          "bg-red-50 text-red-700 ring-[0.5px] ring-red-200 dark:bg-red-950/60 dark:text-red-300 dark:ring-red-900 *:data-[slot=alert-description]:text-current/80 *:[svg]:text-current",
        success:
          "bg-green-50 text-green-700 ring-[0.5px] ring-green-200 dark:bg-green-950/60 dark:text-green-300 dark:ring-green-900 *:data-[slot=alert-description]:text-current/80 *:[svg]:text-current",
        warning:
          "bg-amber-50 text-amber-800 ring-[0.5px] ring-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-900 *:data-[slot=alert-description]:text-current/80 *:[svg]:text-current",
        info:
          "bg-blue-50 text-blue-700 ring-[0.5px] ring-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:ring-blue-900 *:data-[slot=alert-description]:text-current/80 *:[svg]:text-current",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Alert({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "font-medium group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-current",
        className
      )}
      {...props}
    />
  )
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "text-sm text-balance text-muted-foreground md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
        className
      )}
      {...props}
    />
  )
}

function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-action"
      className={cn("absolute top-2.5 right-3", className)}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction }
