import { notFound } from "next/navigation"
import LinksPage from "@/components/links/LinksPage"
import { LINKS, isLinkSource } from "@/lib/links"

export const revalidate = 60

// The sources in lib/links.ts are built ahead; any other well-formed source is
// rendered on its first visit and cached the same way.
export function generateStaticParams() {
  return LINKS.sources.map((src) => ({ src }))
}

export default async function Page({ params }: { params: Promise<{ src: string }> }) {
  const { src } = await params
  if (!isLinkSource(src)) notFound()
  return <LinksPage source={src} />
}
