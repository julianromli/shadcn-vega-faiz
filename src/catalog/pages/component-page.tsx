import { useParams } from "@tanstack/react-router"

import { Page } from "@/catalog/pages/page"
import { getComponent, isComponentSlug } from "@/catalog/registry"

export function ComponentPage() {
  const { slug } = useParams({ from: "/components/$slug" })
  // The route's beforeLoad already sent unknown slugs to the 404 page.
  if (!isComponentSlug(slug)) return null

  const { title, description, Examples } = getComponent(slug)

  return (
    <Page key={slug} title={title} description={description}>
      <Examples />
    </Page>
  )
}
