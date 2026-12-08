/**
 * The /links page — TRIHUNI's own link-in-bio, in place of Linktree. Every
 * link and line of copy on it lives here; edit this file, not the page.
 */
export const LINKS = {
  title: "Links",
  tagline: "Rumah, apartemen, tanah, dan ruko — dijual dan disewakan di seluruh Indonesia.",

  // Office WhatsApp, from the Trihuni design system's ContactCard and the IG
  // profile setup. Separate from BRAND.contact.whatsapp, which switches on the
  // office fallback on every listing card.
  whatsapp: "6285111365256",
  whatsappCta: "Chat WhatsApp",
  catalogCta: "Lihat Katalog Properti",
  featuredHeading: "Listing terbaru",
  featuredSeeAll: "Lihat semua",
  featuredCount: 3,

  // An empty href hides the icon — fill it once the account exists.
  social: [
    { id: "instagram", label: "Instagram @trihuni.id", href: "https://www.instagram.com/trihuni.id/" },
    { id: "tiktok", label: "TikTok", href: "" },
    { id: "threads", label: "Threads", href: "" },
    { id: "facebook", label: "Facebook", href: "" },
  ],

  // Each source is a static link, prerendered at build: trihuni.id/links/<source>.
  // Put that link in the platform's bio; its clicks carry utm_source=<source>.
  // Add a source here to get a new link — no other change needed.
  sources: ["ig", "tiktok", "threads", "fb"],
  defaultSource: "linkbio",
  utmMedium: "bio",
} as const

export type SocialId = (typeof LINKS.social)[number]["id"]

/** A source as it may appear in a URL: short, lowercase, nothing to escape. */
export function isLinkSource(raw: string): boolean {
  return /^[a-z0-9-]{1,32}$/.test(raw)
}

/**
 * Adds utm_source / utm_medium to a link. Appended as text rather than through
 * URLSearchParams so an existing query (a wa.me `text=`) keeps its encoding.
 */
export function withUtm(href: string, source: string): string {
  const [base, hash] = href.split("#", 2)
  const sep = base.includes("?") ? "&" : "?"
  const tagged = `${base}${sep}utm_source=${encodeURIComponent(source)}&utm_medium=${LINKS.utmMedium}`
  return hash === undefined ? tagged : `${tagged}#${hash}`
}
