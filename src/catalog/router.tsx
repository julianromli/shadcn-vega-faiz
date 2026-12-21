import {
  createRootRoute,
  createRoute,
  createRouter,
  lazyRouteComponent,
  notFound,
} from "@tanstack/react-router"

import { isFoundationSlug } from "@/catalog/foundations"
import { ComponentPage } from "@/catalog/pages/component-page"
import { FoundationPage } from "@/catalog/pages/foundation-page"
import { NotFoundPage } from "@/catalog/pages/not-found"
import { OverviewPage } from "@/catalog/pages/overview"
import { isComponentSlug } from "@/catalog/registry"
import { CatalogShell } from "@/catalog/shell"

const rootRoute = createRootRoute({
  component: CatalogShell,
  notFoundComponent: NotFoundPage,
})

const overviewRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: OverviewPage,
})

export const foundationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/foundations/$slug",
  beforeLoad: ({ params }) => {
    if (!isFoundationSlug(params.slug)) throw notFound()
  },
  component: FoundationPage,
})

export const componentRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/components/$slug",
  beforeLoad: ({ params }) => {
    if (!isComponentSlug(params.slug)) throw notFound()
  },
  component: ComponentPage,
})

// A review page: before/after comparisons for proposed system changes. It
// loads its own preview fonts, so it is split out of the main bundle.
const typographyReviewRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/review/typography",
  component: lazyRouteComponent(
    () => import("@/catalog/pages/review/typography-review"),
    "TypographyReviewPage"
  ),
})

const routeTree = rootRoute.addChildren([
  overviewRoute,
  typographyReviewRoute,
  foundationRoute,
  componentRoute,
])

export const router = createRouter({
  routeTree,
  scrollRestoration: true,
  defaultNotFoundComponent: NotFoundPage,
})

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router
  }
}
