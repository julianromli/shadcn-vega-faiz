import type * as React from "react"

import { cn } from "@/lib/utils"

// Every catalog page is a stack of full-width bands divided by hairlines,
// after Geist: the title band first, then one band per section.

const bandPadding = "px-5 py-10 sm:px-10 md:py-14 lg:px-16"

type PageProps = {
  title: string
  description: string
  children: React.ReactNode
}

export function Page({ title, description, children }: PageProps) {
  return (
    <div className="flex flex-col">
      <header className={cn("border-b-[0.5px]", bandPadding, "md:py-16")}>
        <h1 className="text-4xl/[1.15] tracking-[-0.02em] text-balance md:text-5xl/[1.08] md:tracking-[-0.03em]">
          {title}
        </h1>
        <p className="mt-4 max-w-[60ch] text-lg text-pretty text-muted-foreground">
          {description}
        </p>
      </header>
      {children}
    </div>
  )
}

// "Style · variant" → "style-variant", for the section's anchor.
export function toId(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

// One band. Without a title it is a plain padded band.
export function PageSection({
  id,
  title,
  description,
  className,
  children,
}: {
  id?: string
  title?: React.ReactNode
  description?: string
  className?: string
  children: React.ReactNode
}) {
  const slug = id ?? (typeof title === "string" ? toId(title) : undefined)
  const headingId = slug ? `section-${slug}` : undefined

  return (
    <section
      aria-labelledby={title ? headingId : undefined}
      className={cn(
        "flex flex-col gap-6 border-b-[0.5px]",
        bandPadding,
        className
      )}
    >
      {(title || description) && (
        <div className="flex flex-col gap-2">
          {title && (
            <h2
              id={headingId}
              className="scroll-mt-20 text-2xl tracking-[-0.01em] text-balance"
            >
              {title}
            </h2>
          )}
          {description && (
            <p className="max-w-[65ch] text-base text-pretty text-muted-foreground">
              {description}
            </p>
          )}
        </div>
      )}
      {children}
    </section>
  )
}
