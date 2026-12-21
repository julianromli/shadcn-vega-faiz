import { Link } from "@tanstack/react-router"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { covers } from "@/catalog/covers"
import { ExampleErrorBoundary } from "@/catalog/frame"
import { foundations } from "@/catalog/foundations"
import { Page, PageSection } from "@/catalog/pages/page"
import { categories, components, type ComponentEntry } from "@/catalog/registry"

export function OverviewPage() {
  return (
    <Page
      title="Vega Design System"
      description={`${components.length} components in a tactile style: a soft grey ground, white raised surfaces, one black primary action. Every preview is the real component.`}
    >
      <PageSection title="Foundations">
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,15rem),1fr))] gap-4">
          {foundations.map((page) => (
            <li key={page.slug} className="flex">
              <Card size="sm" className={cardClass}>
                <CardHeader>
                  <CardTitle>
                    <Link
                      to="/foundations/$slug"
                      params={{ slug: page.slug }}
                      className={stretchedLink}
                    >
                      {page.title}
                    </Link>
                  </CardTitle>
                  <CardDescription>{page.description}</CardDescription>
                </CardHeader>
              </Card>
            </li>
          ))}
        </ul>
      </PageSection>
      {categories.map((category) => (
        <PageSection key={category} title={category}>
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,17.5rem),1fr))] gap-4">
            {components
              .filter((entry) => entry.category === category)
              .map((entry) => (
                <li key={entry.slug} className="flex">
                  <ComponentCard entry={entry} />
                </li>
              ))}
          </ul>
        </PageSection>
      ))}
    </Page>
  )
}

function ComponentCard({ entry }: { entry: ComponentEntry }) {
  const Cover = covers[entry.slug]

  return (
    <Card size="sm" className={cardClass}>
      {/* The thumbnail is the real component, shown but not usable: the
          link in the title covers the whole card. */}
      <CardContent>
        <div
          inert
          aria-hidden
          className="pointer-events-none flex h-38 items-center justify-center overflow-hidden rounded-md bg-background select-none"
        >
          <ExampleErrorBoundary title={entry.title}>
            <Cover />
          </ExampleErrorBoundary>
        </div>
      </CardContent>
      <CardHeader>
        <CardTitle>
          <Link
            to="/components/$slug"
            params={{ slug: entry.slug }}
            className={stretchedLink}
          >
            {entry.title}
          </Link>
        </CardTitle>
        <CardDescription>{entry.description}</CardDescription>
      </CardHeader>
    </Card>
  )
}

// The card is not a link itself (thumbnails hold links of their own, and
// links can't nest). The title's link stretches over the card instead.
const cardClass =
  "relative flex-1 transition-shadow duration-150 ease-out has-[a:hover]:shadow-menu has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-ring"
const stretchedLink =
  "outline-none after:absolute after:inset-0 after:content-['']"
