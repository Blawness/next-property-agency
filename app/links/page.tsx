import LinksPage from "@/components/links/LinksPage"
import { LINKS } from "@/lib/links"

// Prerendered; the listings refresh once a minute, like the homepage.
export const revalidate = 60

export default function Page() {
  return <LinksPage source={LINKS.defaultSource} />
}
