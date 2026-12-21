import { useParams } from "@tanstack/react-router"

import { getFoundation, isFoundationSlug } from "@/catalog/foundations"
import { Page } from "@/catalog/pages/page"

export function FoundationPage() {
  const { slug } = useParams({ from: "/foundations/$slug" })
  // The route's beforeLoad already sent unknown slugs to the 404 page.
  if (!isFoundationSlug(slug)) return null

  const { title, description, Page: Content } = getFoundation(slug)

  return (
    <Page key={slug} title={title} description={description}>
      <Content />
    </Page>
  )
}
