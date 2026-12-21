// Local sample data for the catalog examples. Nothing here comes from the network.

function svgDataUri(svg: string) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

// A local image for avatars and media slots.
export const AVATAR_IMAGE = svgDataUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6366f1"/><stop offset="1" stop-color="#ec4899"/></linearGradient></defs><rect width="64" height="64" fill="url(#g)"/><circle cx="32" cy="26" r="11" fill="#fff" fill-opacity=".85"/><path d="M12 60c3-12 11-18 20-18s17 6 20 18" fill="#fff" fill-opacity=".85"/></svg>`
)

export const LANDSCAPE_IMAGE = svgDataUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#93c5fd"/><stop offset="1" stop-color="#e0e7ff"/></linearGradient></defs><rect width="160" height="90" fill="url(#s)"/><circle cx="122" cy="24" r="10" fill="#fde68a"/><path d="M0 90 45 40l30 30 20-18 65 38Z" fill="#475569"/></svg>`
)

export const people = [
  { name: "Ada Lovelace", initials: "AL", email: "ada@example.com" },
  { name: "Grace Hopper", initials: "GH", email: "grace@example.com" },
  { name: "Alan Turing", initials: "AT", email: "alan@example.com" },
  { name: "Katherine Johnson", initials: "KJ", email: "katherine@example.com" },
]

export const invoices = [
  { id: "INV-001", status: "Paid", method: "Credit card", amount: 250 },
  { id: "INV-002", status: "Pending", method: "Bank transfer", amount: 150 },
  { id: "INV-003", status: "Unpaid", method: "Credit card", amount: 350 },
  { id: "INV-004", status: "Paid", method: "PayPal", amount: 450 },
]

export const visitors = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
]

export const tags = Array.from(
  { length: 30 },
  (_, index) => `v1.${30 - index}.0`
)
