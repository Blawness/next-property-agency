import type { Metadata } from "next"
import { BRAND, brandTitle } from "@/lib/brand"
import { LINKS } from "@/lib/links"
import { SITE_URL } from "@/lib/constants"

const title = brandTitle(LINKS.title)

// Every /links/<source> page is the same page, so all of them point canonical
// at /links and search engines index one. The image is app/links/opengraph-image.tsx;
// named here too because the file convention alone reaches /links but not /links/<source>.
const image = { url: "/links/opengraph-image", width: 1200, height: 630, alt: `${BRAND.name} — ${LINKS.tagline}` }
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description: LINKS.tagline,
  alternates: { canonical: "/links" },
  openGraph: { title, description: LINKS.tagline, url: "/links", siteName: BRAND.name, locale: "id_ID", type: "website", images: [image] },
  twitter: { card: "summary_large_image", title, description: LINKS.tagline, images: [image] },
}

export default function LinksLayout({ children }: { children: React.ReactNode }) {
  return children
}
