// The foundation pages: the tokens the components are built from, and one
// product screen built only from the system. Each one is a page at
// /foundations/<slug>.

import type * as React from "react"

import { ColorsPage } from "@/catalog/pages/foundations/colors"
import { ExampleScreenPage } from "@/catalog/pages/foundations/example-screen"
import { MotionPage } from "@/catalog/pages/foundations/motion"
import { ShapePage } from "@/catalog/pages/foundations/shape"
import { TypographyPage } from "@/catalog/pages/foundations/typography"

type FoundationEntry = {
  title: string
  description: string
  Page: React.ComponentType
}

const entries = {
  colors: {
    title: "Colors",
    description:
      "Each colour role on each surface it sits on, with its measured contrast.",
    Page: ColorsPage,
  },
  typography: {
    title: "Typography",
    description: "Every text style, in the typeface and size it renders in.",
    Page: TypographyPage,
  },
  shape: {
    title: "Shape & Shadows",
    description:
      "Corner radii, how they nest, and the shadow for each surface.",
    Page: ShapePage,
  },
  motion: {
    title: "Motion",
    description: "Each duration, easing and spring, named after what uses it.",
    Page: MotionPage,
  },
  "example-screen": {
    title: "Example screen",
    description:
      "A project settings page built only from the system's components.",
    Page: ExampleScreenPage,
  },
} as const satisfies Record<string, FoundationEntry>

export type FoundationSlug = keyof typeof entries

export type Foundation = FoundationEntry & { slug: FoundationSlug }

export const foundations: readonly Foundation[] = (
  Object.keys(entries) as FoundationSlug[]
).map((slug) => ({ slug, ...entries[slug] }))

export function isFoundationSlug(value: string): value is FoundationSlug {
  return Object.hasOwn(entries, value)
}

export function getFoundation(slug: FoundationSlug): Foundation {
  return { slug, ...entries[slug] }
}
